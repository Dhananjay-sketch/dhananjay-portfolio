import React from "react";

export default function Experience() {
  return (
    <div className="space-y-12">

      {/* HEADER */}
      <section className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
        <h1 className="text-3xl font-bold text-gray-800">Experience</h1>
        <p className="mt-2 text-gray-700 leading-relaxed text-sm">
          A glimpse into my professional and academic experience where I’ve applied
          AI, ML, IoT, and software engineering to solve real problems.
        </p>
      </section>

      {/* TIMELINE */}
      <section className="space-y-8">

        {/* EXPERIENCE BOX 1 */}
        <div className="bg-white p-6 rounded-2xl shadow border border-gray-200">
          <h2 className="text-xl font-bold text-gray-800">
            Information Technology Team Lead — Park Monk
          </h2>
          <p className="text-sm text-gray-600">May 2025 – Aug 2025 • Bengaluru (Hybrid)</p>

          <p className="mt-3 text-sm text-gray-700 leading-relaxed">
            Led IT initiatives, built automation tools, and contributed to IoT and AI projects
            that improved internal operations and team productivity.
          </p>

          <ul className="mt-4 text-sm text-gray-700 space-y-2 list-disc list-inside">
            <li>Developed RFID-based attendance system with real-time cloud logging</li>
            <li>Built an internal NLP-powered chatbot to automate HR and employee queries</li>
            <li>Maintained web content and supported digital strategy initiatives</li>
            <li>Analyzed data trends to provide actionable operational insights</li>
            <li>Collaborated with engineering teams to ensure software quality and consistency</li>
          </ul>

          {/* TECH USED */}
          <div className="mt-4 flex flex-wrap gap-2">
            {["ESP32", "RFID", "Google API", "Python", "NLP", "Automation"].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 bg-gray-200 rounded-full text-xs text-gray-800 shadow-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* EXPERIENCE BOX 2 */}
        <div className="bg-white p-6 rounded-2xl shadow border border-gray-200">
          <h2 className="text-xl font-bold text-gray-800">
            AI & Software Projects — Self Driven / Academic
          </h2>
          <p className="text-sm text-gray-600">2023 – Present</p>

          <p className="mt-3 text-sm text-gray-700 leading-relaxed">
            Alongside my academics, I consistently work on building real-world projects
            that strengthen my engineering fundamentals and problem-solving abilities.
          </p>

          <ul className="mt-4 text-sm text-gray-700 space-y-2 list-disc list-inside">
            <li>Developed multiple ML/DL models for classification & image analysis</li>
            <li>Built full-stack applications using React, Node.js, and MongoDB</li>
            <li>Created automation tools and dashboards to simplify workflows</li>
            <li>Explored IoT systems including sensors, microcontrollers & wireless modules</li>
            <li>Actively learning and implementing advanced AI research ideas</li>
          </ul>

          <div className="mt-4 flex flex-wrap gap-2">
            {["Python", "React", "TensorFlow", "MongoDB", "Node.js", "ESP32"].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 bg-gray-200 rounded-full text-xs text-gray-800 shadow-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FUTURE GOALS */}
      <section className="bg-indigo-50 p-8 rounded-2xl shadow border border-indigo-200">
        <h2 className="text-xl font-bold text-gray-900">What I'm Working Toward</        h2>
        <p className="mt-3 text-sm text-gray-700">
          I aim to work on more advanced AI systems, contribute to research-based
          projects, and expand into real-time automation systems integrated with
          smart hardware. My goal is to become a well-rounded AI professional who
          can build complete, scalable solutions.
        </p>
      </section>

    </div>
  );
}
