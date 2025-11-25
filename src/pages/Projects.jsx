import React from "react";

const projects = [
  {
    title: "Image Truth",
    timeframe: "College Mini-Project",
    stack: ["Deep Learning", "TensorFlow", "Python", "Streamlit", "Computer Vision"],
    summary:
      "A deep learning model that detects whether an image is AI-generated or real. Built using a custom CNN architecture with image preprocessing, augmentation, and probability scoring. Deployed using Streamlit with a clean UI for real-time predictions.",
    features: [
      "Custom CNN trained on mixed datasets",
      "AI-generated vs Real classification",
      "Confidence probability scoring",
      "Streamlit-based user interface",
      "Real-time image processing"
    ]
  },
  {
    title: "RFID Attendance System",
    timeframe: "Park Monk — May 2025",
    stack: ["IoT", "ESP32", "RFID", "Google Sheets API", "Automation"],
    summary:
      "An IoT-powered attendance tracking system using ESP32 and RFID tags. Each scan logs 'IN' and 'OUT' with live timestamps directly into Google Sheets via API integration, enabling a paperless and automated workflow.",
    features: [
      "Real-time cloud logging",
      "ESP32 + RFID module integration",
      "Automated attendance sheets",
      "Time-stamped entry/exit logs",
      "LED display feedback system"
    ]
  },
  {
    title: "Internal Chatbot",
    timeframe: "August 2025",
    stack: ["NLP", "Python", "Automation", "Text Classification"],
    summary:
      "A lightweight internal chatbot designed to answer recurring employee queries and automate repetitive communication tasks. Built with rule-based NLP and a FAQ-driven architecture.",
    features: [
      "Handles common employee queries",
      "Context-aware responses",
      "Automation of repetitive HR tasks",
      "Easily expandable knowledge base",
      "Lightweight and fast processing"
    ]
  },
  {
    title: "Employee Management System",
    timeframe: "College Project",
    stack: ["Python", "SQL", "Database Systems"],
    summary:
      "A simple and efficient employee management system capable of storing, updating, and retrieving employee records such as personal details, salary information, and department assignments.",
    features: [
      "Add / edit / delete employee data",
      "Stores salary and department info",
      "Search and filter functions",
      "SQL database integration",
      "Simple CLI interface"
    ]
  }
];

export default function Projects() {
  return (
    <section className="space-y-10">

      {/* PAGE HEADER */}
      <div className="bg-white p-8 rounded-2xl shadow border border-gray-200">
        <h1 className="text-3xl font-bold text-gray-800">Projects</h1>
        <p className="mt-3 text-gray-700 text-sm">
          A collection of AI, IoT, automation, and software projects I’ve built throughout my learning journey.
        </p>
      </div>

      {/* PROJECT LIST */}
      {projects.map((p) => (
        <div
          key={p.title}
          className="bg-white p-8 rounded-2xl shadow border border-gray-200"
        >
          <h2 className="text-2xl font-semibold text-gray-800">{p.title}</h2>
          <p className="text-sm text-gray-500">{p.timeframe}</p>

          {/* Summary */}
          <p className="mt-4 text-gray-700 leading-relaxed text-justify">
            {p.summary}
          </p>

          {/* Tech Stack */}
          <div className="mt-4 flex flex-wrap gap-2">
            {p.stack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full bg-gray-200 text-gray-800 text-xs font-medium"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Features */}
          <div className="mt-6">
            <h3 className="font-semibold text-gray-800">Key Features</h3>
            <ul className="list-disc list-inside mt-2 text-sm text-gray-700 space-y-1">
              {p.features.map((f, index) => (
                <li key={index}>{f}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </section>
  );
}
