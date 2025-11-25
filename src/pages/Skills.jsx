import React from "react";
import TechnicalSkills from "../components/TechnicalSkills";

export default function Skills() {
  return (
    <div className="space-y-12">

      {/* TOP SECTION */}
      <section className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
        <h1 className="text-3xl font-bold text-gray-800">Skills & Expertise</h1>
        <p className="mt-3 text-gray-700 text-sm leading-relaxed">
          Here are the technical skills, tools, and technologies I work with regularly.
          Over time, I’ve built a strong foundation across full-stack development,
          AI/ML technology stacks, IoT integrations, and software design.
        </p>
      </section>

      {/* CATEGORIES OF SKILLS */}
      <section className="grid md:grid-cols-3 gap-6">

        {/* Programming Languages */}
        <div className="bg-white p-6 rounded-2xl shadow border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800">Programming Languages</h2>
          <ul className="mt-3 space-y-2 text-gray-700 text-sm list-disc list-inside">
            <li>Python</li>
            <li>Java</li>
            <li>C++</li>
            <li>JavaScript / TypeScript</li>
          </ul>
        </div>

        {/* AI & ML Stack */}
        <div className="bg-white p-6 rounded-2xl shadow border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800">AI & Machine Learning</h2>
          <ul className="mt-3 space-y-2 text-gray-700 text-sm list-disc list-inside">
            <li>TensorFlow & Keras</li>
            <li>OpenCV</li>
            <li>NLP Techniques</li>
            <li>Neural Networks, CNNs</li>
            <li>Deep Learning Fundamentals</li>
          </ul>
        </div>

        {/* Full Stack Development */}
        <div className="bg-white p-6 rounded-2xl shadow border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800">Full-Stack Development</h2>
          <ul className="mt-3 space-y-2 text-gray-700 text-sm list-disc list-inside">
            <li>React.js</li>
            <li>Node.js</li>
            <li>MongoDB</li>
            <li>REST APIs</li>
          </ul>
        </div>

      </section>

      {/* IOT & HARDWARE */}
      <section className="bg-white p-6 rounded-2xl shadow border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800">IoT & Embedded Systems</h2>
        <p className="mt-2 text-gray-700 text-sm">
          Experience working with hardware prototypes and automation systems.
        </p>

        <div className="flex flex-wrap gap-3 mt-4">
          {["ESP32", "RFID Systems", "Arduino", "Sensors & Modules", "Microcontrollers", "Automation Systems"].map(
            (item) => (
              <span
                key={item}
                className="px-4 py-1 bg-gray-200 rounded-full text-sm text-gray-800 shadow-sm"
              >
                {item}
              </span>
            )
          )}
        </div>
      </section>

      {/* TOOLS & SOFTWARE */}
      <section className="bg-white p-6 rounded-2xl shadow border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800">Tools & Software</h2>

        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <ul className="space-y-2 text-gray-700 text-sm list-disc list-inside">
            <li>Git & GitHub</li>
            <li>VS Code</li>
            <li>Postman</li>
            <li>Streamlit</li>
          </ul>

          <ul className="space-y-2 text-gray-700 text-sm list-disc list-inside">
            <li>Jupyter Notebook</li>
            <li>Figma (Basic)</li>
            <li>Vercel / Netlify Deployment</li>
            <li>Google Cloud Tools</li>
          </ul>
        </div>
      </section>

      {/* Technical Skills Progress Bars */}
      <section className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
        <h2 className="text-xl font-bold text-gray-800">Technical Skill Levels</h2>
        <p className="text-sm text-gray-700 mt-2">
          Based on hands-on practice, project experience, and personal confidence.
        </p>

        <div className="mt-6">
          <TechnicalSkills />
        </div>
      </section>

    </div>
  );
}
