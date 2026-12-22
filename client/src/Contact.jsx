
import React, { useEffect, useRef, useState } from "react";

// Reusable voice recorder for Contact and Feedback
function AudioRecorder({ onAudioChange, title }) {
  const [recording, setRecording] = useState(false);
  const [audioURL, setAudioURL] = useState("");
  const [error, setError] = useState("");

  const recorderRef = useRef(null);
  const streamRef = useRef(null);
  const chunksRef = useRef([]);

  const stopMicrophone = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  };

  const startRecording = async () => {
    setError("");

    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      setError("Audio recording is not supported in this browser.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true
      });

      streamRef.current = stream;
      chunksRef.current = [];

      const recorder = new MediaRecorder(stream);
      recorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const audioBlob = new Blob(chunksRef.current, {
          type: recorder.mimeType || "audio/webm"
        });

        const url = URL.createObjectURL(audioBlob);

        setAudioURL((oldURL) => {
          if (oldURL) URL.revokeObjectURL(oldURL);
          return url;
        });

        onAudioChange(audioBlob);
        stopMicrophone();
        setRecording(false);
      };

      recorder.start();
      setRecording(true);
    } catch (err) {
      stopMicrophone();

      if (err.name === "NotAllowedError") {
        setError("Please allow microphone access in your browser.");
      } else {
        setError("Unable to start recording. Please try again.");
      }
    }
  };

  const stopRecording = () => {
    if (
      recorderRef.current &&
      recorderRef.current.state !== "inactive"
    ) {
      recorderRef.current.stop();
    }
  };

  const removeRecording = () => {
    if (audioURL) {
      URL.revokeObjectURL(audioURL);
    }

    setAudioURL("");
    setError("");
    onAudioChange(null);
  };

  useEffect(() => {
    return () => {
      if (
        recorderRef.current &&
        recorderRef.current.state !== "inactive"
      ) {
        recorderRef.current.onstop = null;
        recorderRef.current.stop();
      }

      stopMicrophone();

      if (audioURL) {
        URL.revokeObjectURL(audioURL);
      }
    };
  }, [audioURL]);

  return (
    <div className="audio-recorder">
      <h3>{title}</h3>

      {!recording && (
        <button
          type="button"
          className="audio-button"
          onClick={startRecording}
        >
          <span>🎙️</span> Start Recording
        </button>
      )}

      {recording && (
        <button
          type="button"
          className="audio-button stop-button"
          onClick={stopRecording}
        >
          <span>⏹</span> Stop Recording
        </button>
      )}

      {recording && (
        <p className="recording-text">
          ● Recording... Speak into your microphone.
        </p>
      )}

      {audioURL && !recording && (
        <div className="audio-preview">
          <p>Listen to your recording:</p>

          <audio controls src={audioURL}>
            Your browser does not support audio playback.
          </audio>

          <button
            type="button"
            className="remove-audio-button"
            onClick={removeRecording}
          >
            🗑 Remove Recording
          </button>
        </div>
      )}

      {error && <p className="audio-error">{error}</p>}
    </div>
  );
}

function Contact() {
  const [contact, setContact] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");

  const [contactAudio, setContactAudio] = useState(null);
  const [feedbackAudio, setFeedbackAudio] = useState(null);

  const [contactStatus, setContactStatus] = useState("");
  const [feedbackStatus, setFeedbackStatus] = useState("");

  const handleContactChange = (e) => {
    setContact({
      ...contact,
      [e.target.name]: e.target.value
    });
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();

    setContactStatus(
      "Thank you! Your contact form has been validated. " +
      "Your message and recording are ready, but are not yet sent to the server."
    );
  };

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();

    if (rating === 0) {
      setFeedbackStatus("Please select a star rating.");
      return;
    }

    setFeedbackStatus(
      "Thank you for your valuable feedback! " +
      "Your feedback and recording are ready, but are not yet saved to the server."
    );
  };

  return (
    <div className="contact-container">
      <div className="contact-content">

        <h1>We're Here to Listen</h1>

        <p className="contact-subtitle">
          Your voice matters. Your concerns matter.
          We are committed to creating a safer and more
          supportive environment for every woman.
        </p>

        <div className="contact-info">
          <h2>How Can We Support You?</h2>

          <p>
            Have questions about women's safety, legal rights,
            health awareness, education, or support services?
            Contact us. We value your concerns and are here to guide you.
          </p>

          <h3>You are not alone. We are here to help.</h3>
        </div>

        {/* CONTACT FORM */}
        <form
          onSubmit={handleContactSubmit}
          className="contact-form"
        >
          <h2>Contact Us</h2>

          <p>Send us your questions or concerns.</p>

          <label>Your Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={contact.name}
            onChange={handleContactChange}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email address"
            value={contact.email}
            onChange={handleContactChange}
            required
          />

          <label>Your Message</label>
          <textarea
            name="message"
            placeholder="Tell us how we can help you..."
            value={contact.message}
            onChange={handleContactChange}
            rows="5"
            required
          />

          <AudioRecorder
            title="Or Record Your Voice Message"
            onAudioChange={setContactAudio}
          />

          {contactAudio && (
            <p className="audio-attached">
              ✓ Voice recording attached
            </p>
          )}

          <button type="submit">Send Message</button>

          {contactStatus && (
            <p className="contact-status">{contactStatus}</p>
          )}
        </form>

        {/* FEEDBACK FORM */}
        <form
          onSubmit={handleFeedbackSubmit}
          className="feedback-form"
        >
          <h2>Share Your Feedback</h2>

          <p>
            Help us improve our portal. Your suggestions
            and experiences are valuable to us.
          </p>

          <label>How would you rate our website?</label>

          <div className="rating-stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                className={
                  rating >= star ? "star selected" : "star"
                }
                onClick={() => setRating(star)}
                aria-label={`Rate ${star} out of 5`}
                aria-pressed={rating === star}
              >
                ★
              </button>
            ))}
          </div>

          <p className="rating-label">
            {rating === 0
              ? "Select your rating"
              : `${rating} out of 5 stars`}
          </p>

          <label>Your Suggestions or Comments</label>

          <textarea
            placeholder="Share your experience or suggestions..."
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            rows="5"
            required
          />

          <AudioRecorder
            title="Or Record Your Voice Feedback"
            onAudioChange={setFeedbackAudio}
          />

          {feedbackAudio && (
            <p className="audio-attached">
              ✓ Voice recording attached
            </p>
          )}

          <button type="submit">Submit Feedback</button>

          {feedbackStatus && (
            <p className="contact-status">{feedbackStatus}</p>
          )}
        </form>

        <p className="contact-emergency">
          <strong>
            Need immediate emergency assistance in India?
          </strong>
          <br />
          Call 112 for emergency support.
        </p>

      </div>
    </div>
  );
}

export default Contact;
