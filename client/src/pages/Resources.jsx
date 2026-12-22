
import React from "react";
import { Link } from "react-router-dom";

const resources = [
  {
    id: 1,
    icon: "🛡️",
    title: "Women Safety Awareness",
    description:
      "Learn about women safety, awareness, and preventive measures.",
  },
  {
    id: 2,
    icon: "⚖️",
    title: "Legal Support",
    description:
      "Understand women's legal rights and available support.",
  },
  {
    id: 3,
    icon: "💗",
    title: "Health and Wellness",
    description:
      "Explore health, wellness, and mental well-being information.",
  },
  {
    id: 4,
    icon: "🎓",
    title: "Education Support",
    description:
      "Discover educational opportunities and learning resources.",
  },
];

const additionalFeatures = [
  {
    icon: "🚨",
    title: "Emergency SOS",
    description:
      "Quickly access emergency guidance and important safety contacts.",
    path: "/sos",
    button: "Get Emergency Help",
  },
  {
    icon: "🤖",
    title: "AI Support Chatbot",
    description:
      "Interact with a support chatbot to get information and guidance.",
    path: "/chatbot",
    button: "Chat Now",
  },
  {
    icon: "🔒",
    title: "Anonymous Complaints",
    description:
      "Submit complaints confidentially without displaying your identity publicly.",
    path: "/complaints",
    button: "Submit Complaint",
  },
  {
    icon: "📝",
    title: "Awareness Quiz",
    description:
      "Test your knowledge about women's safety, rights, and awareness.",
    path: "/quiz",
    button: "Start Quiz",
  },
  {
    icon: "📍",
    title: "Nearby Help Centers",
    description:
      "Find nearby support organizations and women's assistance centers.",
    path: "/help-centers",
    button: "Find Help Centers",
  },
  {
    icon: "🌐",
    title: "Multi-language Support",
    description:
      "Access portal information in different languages.",
    path: "/language",
    button: "Choose Language",
  },
];

function Resources() {
  return (
    <div className="resources-page">

      <div className="resources-heading">
        <span className="resources-label">SUPPORT • SAFETY • AWARENESS</span>
        <h1>Women Support Resources</h1>
        <p>
          Explore useful information, support services, and tools
          designed to empower and support women.
        </p>
      </div>

      <section className="resource-section">
        <h2>Essential Resources</h2>
        <p className="section-description">
          Learn about important information and opportunities.
        </p>

        <div className="resources-container">
          {resources.map((resource) => (
            <div className="resource-card" key={resource.id}>
              <div className="resource-icon">{resource.icon}</div>

              <h2>{resource.title}</h2>

              <p>{resource.description}</p>

              <Link
                to={`/resources/${resource.id}`}
                className="btn"
              >
                Learn More →
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="additional-section">
        <div className="additional-heading">
          <span className="resources-label">MORE SUPPORT SERVICES</span>
          <h2>Additional Features</h2>
          <p>
            Explore our additional services created to provide
            better safety, awareness, and assistance.
          </p>
        </div>

        <div className="additional-features-grid">
          {additionalFeatures.map((feature) => (
            <div className="additional-feature-card" key={feature.title}>
              <div className="feature-icon">{feature.icon}</div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

              <Link to={feature.path} className="feature-btn">
                {feature.button} →
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="resources-bottom">
        <h2>Your Safety and Empowerment Matter</h2>
        <p>
          Explore our resources and discover the support available
          to help you make informed decisions.
        </p>

        <Link to="/contact" className="bottom-btn">
          Contact Us
        </Link>
      </section>

    </div>
  );
}

export default Resources;
