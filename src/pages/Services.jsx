import React from "react";

export default function Services() {
  return (
    <div className="space-y-12">

      {/* HEADER */}
      <section className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
        <h1 className="text-3xl font-bold text-gray-800">Services</h1>
        <p className="mt-2 text-gray-700 text-sm leading-relaxed">
          I offer a range of AI, software development, and automation services.  
          My goal is to build intelligent, efficient, and reliable solutions that
          solve real-world problems.
        </p>
      </section>

      {/* SERVICE CARDS */}
      <section className="grid md:grid-cols-2 gap-6">

        {/* SERVICE 1 */}
        <div className="bg-white p-6 rounded-2xl shadow border border-gray-200 hover:shadow-lg transition">
          <h2 className="text-xl font-semibold text-gray-800">
            AI & Machine Learning Development
          </h2>
          <p className="mt-2 text-sm text-gray-700">
            Designing and implementing ML and DL models for classification,
            prediction, computer vision, and NLP tasks.
          </p>

          <ul className="mt-3 space-y-1 text-sm text-gray-700 list-disc list-inside">
            <li>Model training & evaluation</li>
            <li>TensorFlow / Keras based solutions</li>
            <li>Image recognition & AI detection tools</li>
            <li>Data preprocessing & analysis</li>
          </ul>
        </div>

        {/* SERVICE 2 */}
        <div className="bg-white p-6 rounded-2xl shadow border border-gray-200 hover:shadow-lg transition">
          <h2 className="text-xl font-semibold text-gray-800">
            Full-Stack Web Development
          </h2>
          <p className="mt-2 text-sm text-gray-700">
            Building clean, modern, and responsive web applications using the MERN stack.
          </p>

          <ul className="mt-3 space-y-1 text-sm text-gray-700 list-disc list-inside">
            <li>React front-end development</li>
            <li>Node.js & API backend</li>
            <li>MongoDB database designs</li>
            <li>User-friendly UI & modern animations</li>
          </ul>
        </div>

        {/* SERVICE 3 */}
        <div className="bg-white p-6 rounded-2xl shadow border border-gray-200 hover:shadow-lg transition">
          <h2 className="text-xl font-semibold text-gray-800">
            IoT & Hardware Systems
          </h2>
          <p className="mt-2 text-sm text-gray-700">
            Creating intelligent hardware systems using microcontrollers, sensors,
            and cloud automation.
          </p>

          <ul className="mt-3 space-y-1 text-sm text-gray-700 list-disc list-inside">
            <li>ESP32 / Arduino integrations</li>
            <li>RFID automation solutions</li>
            <li>Google Sheets / cloud logging</li>
            <li>Real-time monitoring systems</li>
          </ul>
        </div>

        {/* SERVICE 4 */}
        <div className="bg-white p-6 rounded-2xl shadow border border-gray-200 hover:shadow-lg transition">
          <h2 className="text-xl font-semibold text-gray-800">
            Automation & Productivity Tools
          </h2>
          <p className="mt-2 text-sm text-gray-700">
            Creating scripts, bots, and automated workflows to save time and 
            simplify tasks.
          </p>

          <ul className="mt-3 space-y-1 text-sm text-gray-700 list-disc list-inside">
            <li>NLP-powered chatbots</li>
            <li>Task automation scripts</li>
            <li>Internal tools for teams</li>
            <li>Python-based automation pipelines</li>
          </ul>
        </div>

      </section>

      {/* WHY CHOOSE ME */}
      <section className="bg-indigo-50 p-8 rounded-2xl shadow border border-indigo-200">
        <h2 className="text-xl font-bold text-gray-900">Why Work With Me?</h2>

        <ul className="mt-4 space-y-2 text-sm text-gray-700 list-disc list-inside">
          <li>Strong fundamentals in AI, ML, and computer science</li>
          <li>Ability to turn ideas into functional working prototypes</li>
          <li>Modern front-end design sense with clean coding style</li>
          <li>Solid IoT experience and hardware integration skills</li>
          <li>Committed to continuous learning and rapid improvement</li>
        </ul>
      </section>

      {/* TOOLS */}
      <section className="bg-white p-6 rounded-2xl shadow border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800">Tools & Technologies I Use</h2>

        <div className="flex flex-wrap gap-3 mt-4">
          {[
            "Python",
            "JavaScript",
            "TensorFlow",
            "React",
            "Node.js",
            "MongoDB",
            "Streamlit",
            "ESP32",
            "Git",
            "VS Code",
          ].map((tool) => (
            <span
              key={tool}
              className="px-4 py-1 bg-gray-200 rounded-full text-gray-800 text-sm shadow-sm"
            >
              {tool}
            </span>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="text-center">
        <h3 className="text-xl font-bold text-gray-900">Interested in working together?</h3>
        <p className="mt-1 text-sm text-gray-700">
          I'm open to freelance work, internships, collaborations, and building innovative systems.
        </p>

        <a
          href="/contact"
          className="inline-block mt-4 px-6 py-2 rounded-lg bg-indigo-600 text-white shadow hover:bg-indigo-700 transition"
        >
          Contact Me →
        </a>
      </section>

    </div>
  );
}

