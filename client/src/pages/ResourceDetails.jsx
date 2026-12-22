
import React from "react";
import { useParams, Link, Navigate } from "react-router-dom";

const resources = [
  {
    id: 1,
    icon: "🛡️",
    title: "Women Safety Awareness",
    description: "Learn about personal safety, awareness, and protection.",
    details: [
      "Understand basic personal safety practices.",
      "Learn how to identify unsafe situations.",
      "Know how to contact emergency support.",
      "Understand online safety and cyber awareness."
    ]
  },
  {
    id: 2,
    icon: "⚖️",
    title: "Legal Support",
    description: "Know your legal rights and access legal support.",
    details: [
      "Learn about women's legal rights.",
      "Understand protection against harassment and abuse.",
      "Learn how to seek legal assistance.",
      "Find information about women support organizations."
    ]
  },
  {
    id: 3,
    icon: "💗",
    title: "Health and Wellness",
    description: "Explore health, wellness, and mental well-being resources.",
    details: [
      "Understand the importance of physical health.",
      "Learn about mental health and emotional well-being.",
      "Explore healthy lifestyle habits.",
      "Know when and where to seek professional support."
    ]
  },
  {
    id: 4,
    icon: "🎓",
    title: "Education Support",
    description: "Discover educational opportunities and career guidance.",
    details: [
      "Explore educational opportunities.",
      "Learn about scholarships and government schemes.",
      "Discover skill development programs.",
      "Explore career guidance and employment opportunities."
    ]
  }
];

function ResourceDetails() {
  const { id } = useParams();

  const resource = resources.find(
    (item) => item.id === Number(id)
  );

  if (!resource) {
    return <Navigate to="/resources" replace />;
  }

  return (
    <div className="resource-details-page">
      <div className="resource-details-card">

        <div className="resource-details-icon">
          {resource.icon}
        </div>

        <span className="resources-label">
          WOMEN SUPPORT PORTAL
        </span>

        <h1>{resource.title}</h1>

        <p className="resource-details-description">
          {resource.description}
        </p>

        <div className="resource-information">
          <h2>What You Can Learn</h2>

          <ul>
            {resource.details.map((detail, index) => (
              <li key={index}>
                {detail}
              </li>
            ))}
          </ul>
        </div>

        <Link to="/resources" className="btn">
          ← Back to Resources
        </Link>

      </div>
    </div>
  );
}

export default ResourceDetails;
