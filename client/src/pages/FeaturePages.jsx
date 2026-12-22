
import React, { useState } from "react";

// 1. Emergency SOS
export function SOSPage() {
  const [confirmed, setConfirmed] = useState(false);

  return (
    <div className="feature-page">
      <h1>🚨 Emergency SOS</h1>
      <p>If you are in immediate danger, contact emergency services.</p>

      <div className="feature-panel">
        <h2>Emergency Contacts - India</h2>
        <p>National Emergency Number: <strong>112</strong></p>
        <p>Women Helpline: <strong>181</strong> (availability may vary by state)</p>

        <label>
          <input
            type="checkbox"
            checked={confirmed}
            onChange={(e) => setConfirmed(e.target.checked)}
          />
          {" "}I understand that this button will open my phone's calling app.
        </label>

        <br /><br />

        <a
          href={confirmed ? "tel:112" : undefined}
          className="feature-button"
          onClick={(e) => {
            if (!confirmed) e.preventDefault();
          }}
        >
          Call Emergency Services
        </a>
      </div>
    </div>
  );
}

// 2. AI Support Chatbot (starter FAQ version)
export function ChatbotPage() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello! I can help you find information about safety, women's rights and support services."
    }
  ]);

  function sendMessage(e) {
    e.preventDefault();
    if (!question.trim()) return;

    const text = question.toLowerCase();
    let answer = "I can help with safety, legal rights, health and support information. Please try asking about one of these topics.";

    if (text.includes("safety") || text.includes("danger")) {
      answer = "If you are in immediate danger in India, call 112. Move to a safer public place if possible.";
    } else if (text.includes("legal") || text.includes("rights")) {
      answer = "You can seek legal assistance through the District Legal Services Authority or the National Legal Services Authority.";
    } else if (text.includes("health")) {
      answer = "For health concerns, contact a qualified healthcare professional or a nearby government health centre.";
    } else if (text.includes("helpline") || text.includes("emergency")) {
      answer = "In India, 112 is the national emergency number. Women Helpline 181 may also be available in your state.";
    } else if (text.includes("complaint")) {
      answer = "You can use the Anonymous Complaints page in this portal to prepare a complaint.";
    }

    setMessages((previous) => [
      ...previous,
      { sender: "user", text: question },
      { sender: "bot", text: answer }
    ]);

    setQuestion("");
  }

  return (
    <div className="feature-page">
      <h1>🤖 Women Support Chatbot</h1>
      <p>Ask questions about safety, rights and support services.</p>

      <div className="chat-panel">
        <div className="chat-messages">
          {messages.map((message, index) => (
            <div className={`chat-message ${message.sender}`} key={index}>
              <strong>{message.sender === "bot" ? "Support Bot" : "You"}:</strong>
              <p>{message.text}</p>
            </div>
          ))}
        </div>

        <form onSubmit={sendMessage} className="chat-form">
          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Type your question..."
          />
          <button type="submit">Send</button>
        </form>
      </div>
      <small>This is an FAQ-based starter chatbot, not a live AI or emergency service.</small>
    </div>
  );
}

// 3. Anonymous Complaints
export function ComplaintsPage() {
  const [submitted, setSubmitted] = useState(false);
  const [category, setCategory] = useState("Safety");
  const [description, setDescription] = useState("");

  function submitComplaint(e) {
    e.preventDefault();
    if (!description.trim()) return;
    setSubmitted(true);
    setDescription("");
  }

  return (
    <div className="feature-page">
      <h1>🔒 Anonymous Complaint</h1>
      <p>Prepare a complaint without entering your name or email.</p>

      <form className="feature-panel" onSubmit={submitComplaint}>
        <label>Complaint Category</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>Safety</option>
          <option>Harassment</option>
          <option>Education</option>
          <option>Workplace</option>
          <option>Other</option>
        </select>

        <label>Describe your concern</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Write your complaint here..."
          required
          rows="6"
        />

        <button type="submit" className="feature-button">
          Prepare Complaint
        </button>

        {submitted && (
          <p className="success-message">
            Your complaint text was prepared in this demo. It has NOT been sent or saved to the server.
          </p>
        )}
      </form>
      <small>
        Avoid including identifying details if you want to remain anonymous.
        A secure backend is needed to store and process complaints.
      </small>
    </div>
  );
}

// 4. Awareness Quiz
export function QuizPage() {
  const questions = [
    {
      question: "What is India's national emergency number?",
      options: ["100", "112", "101", "1098"],
      answer: "112"
    },
    {
      question: "Which is an example of online safety?",
      options: [
        "Sharing passwords",
        "Clicking every unknown link",
        "Using strong passwords",
        "Sharing OTPs"
      ],
      answer: "Using strong passwords"
    },
    {
      question: "Where can a person seek legal assistance?",
      options: [
        "Legal Services Authority",
        "Shopping centre",
        "Cinema hall",
        "Travel agency"
      ],
      answer: "Legal Services Authority"
    }
  ];

  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);

  const score = questions.filter(
    (q, index) => answers[index] === q.answer
  ).length;

  return (
    <div className="feature-page">
      <h1>📝 Women's Awareness Quiz</h1>
      <p>Answer these questions to test your awareness.</p>

      <div className="feature-panel">
        {questions.map((q, index) => (
          <div className="quiz-question" key={index}>
            <h3>{index + 1}. {q.question}</h3>

            {q.options.map((option) => (
              <label className="quiz-option" key={option}>
                <input
                  type="radio"
                  name={`question-${index}`}
                  value={option}
                  checked={answers[index] === option}
                  onChange={() => {
                    setAnswers((prev) => ({
                      ...prev,
                      [index]: option
                    }));
                    setShowResult(false);
                  }}
                />
                {" "}{option}
              </label>
            ))}
          </div>
        ))}

        <button
          className="feature-button"
          onClick={() => setShowResult(true)}
          disabled={Object.keys(answers).length !== questions.length}
        >
          Submit Quiz
        </button>

        {showResult && (
          <h3 className="success-message">
            Your score: {score} / {questions.length}
          </h3>
        )}
      </div>
    </div>
  );
}

// 5. Nearby Help Centers
export function HelpCentersPage() {
  const [location, setLocation] = useState("");

  function findNearby() {
    if (!navigator.geolocation) {
      setLocation("Location is not supported by this browser.");
      return;
    }

    setLocation("Getting your location...");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const url = `https://www.google.com/maps/search/women+help+centres/@${latitude},${longitude},14z`;
        window.open(url, "_blank", "noopener,noreferrer");
        setLocation("Nearby help centres opened in Google Maps.");
      },
      () => {
        setLocation("Location permission was denied. You can search manually on Google Maps.");
      }
    );
  }

  return (
    <div className="feature-page">
      <h1>📍 Nearby Help Centers</h1>
      <p>Find women's support organizations and assistance centres.</p>

      <div className="feature-panel">
        <button className="feature-button" onClick={findNearby}>
          Find Help Centers Near Me
        </button>

        <p>{location}</p>

        <a
          href="https://www.google.com/maps/search/women+help+centres+India"
          target="_blank"
          rel="noreferrer"
        >
          Search help centres manually
        </a>
      </div>
    </div>
  );
}

// 6. Multi-language Support
export function LanguagePage() {
  const [language, setLanguage] = useState("English");

  const translations = {
    English: {
      heading: "Women Support Portal",
      message: "Safety, awareness and empowerment for every woman.",
      button: "Explore Resources"
    },
    Tamil: {
      heading: "பெண்கள் ஆதரவு தளம்",
      message: "ஒவ்வொரு பெண்ணுக்கும் பாதுகாப்பு, விழிப்புணர்வு மற்றும் முன்னேற்றம்.",
      button: "வளங்களைப் பார்க்க"
    },
    Hindi: {
      heading: "महिला सहायता पोर्टल",
      message: "हर महिला के लिए सुरक्षा, जागरूकता और सशक्तिकरण।",
      button: "संसाधन देखें"
    }
  };

  const content = translations[language];

  return (
    <div className="feature-page">
      <h1>🌐 Language Support</h1>

      <div className="feature-panel">
        <label>Select Your Language</label>

        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option>English</option>
          <option>Tamil</option>
          <option>Hindi</option>
        </select>

        <div className="language-preview">
          <h2>{content.heading}</h2>
          <p>{content.message}</p>
          <button className="feature-button">{content.button}</button>
        </div>
      </div>
      <small>This starter language selector translates this preview only.</small>
    </div>
  );
}
