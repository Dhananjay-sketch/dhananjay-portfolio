import React from "react";
import { Link } from "react-router-dom";
import TechnicalSkills from "../components/TechnicalSkills";

const RESUME_URL = "/resume.pdf";

export default function Home() {
  return (
    <div className="space-y-16">

      {/* HERO SECTION */}
      <section className="grid gap-10 md:grid-cols-2 items-center">
        <div>
          <h1 className="text-5xl font-extrabold text-gray-800 leading-tight">
            Hi, I'm <span className="text-indigo-600">Dhananjay</span> —
            <br />
            a Growing AI Generalist
          </h1>

          <p className="mt-4 text-gray-700 leading-relaxed">
            I build intelligent systems using Machine Learning, Deep Learning,
            NLP, IoT, and modern web technologies.  
            Passionate about solving real-world problems through automation
            and applied AI.
          </p>

          {/* CTA Buttons */}
          <div className="mt-6 flex flex-wrap gap-4">
            <a
              href={RESUME_URL}
              download
              className="px-5 py-3 rounded-xl bg-indigo-600 text-white font-semibold shadow-md hover:bg-indigo-700 transition"
            >
              Download Resume
            </a>

            <Link
              to="/projects"
              className="px-5 py-3 rounded-xl bg-gray-200 text-gray-800 font-semibold shadow hover:bg-gray-300 transition"
            >
              View Projects
            </Link>
          </div>

          {/* QUICK STATS */}
          <div className="mt-8 flex gap-6 text-center">
            <div>
              <p className="text-3xl font-bold text-indigo-600">10+</p>
              <p className="text-gray-600 text-sm">AI/ML Projects</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-indigo-600">500+</p>
              <p className="text-gray-600 text-sm">Hours of Learning</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-indigo-600">3</p>
              <p className="text-gray-600 text-sm">Internships / Roles</p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE CARD */}
        <div className="p-6 rounded-2xl bg-white shadow-xl border border-gray-200">
          <h3 className="font-semibold text-xl text-gray-800">About Me</h3>
          <p className="mt-4 text-gray-700 text-justify leading-relaxed">
            I'm a passionate AI Generalist exploring multiple AI domains —
            from computer vision and NLP to deep learning and automation.
            I enjoy building scalable tools, experimenting with advanced
            technologies, and crafting intelligent solutions.
          </p>

          <ul className="mt-4 text-sm text-gray-700 space-y-1 list-disc list-inside">
            <li>AI + Full-Stack Enthusiast</li>
            <li>Strong problem-solving mindset</li>
            <li>Well-versed in modern frameworks & tools</li>
            <li>Interested in applied AI & automation</li>
          </ul>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
        <h2 className="text-2xl font-bold text-gray-800">My Core Skills</h2>

        <p className="mt-2 text-gray-600 text-sm">
          Technologies and tools I work with regularly:
        </p>

        <div className="flex flex-wrap gap-3 mt-4">
          {[
            "Java",
            "C++",
            "Python",
            "JavaScript",
            "TypeScript",
            "MongoDB",
            "React",
            "Node.js",
            "Git",
            "TensorFlow",
            "OpenCV",
            "ESP32",
          ].map((skill) => (
            <span
              key={skill}
              className="px-4 py-1 rounded-full bg-gray-200 text-gray-800 font-medium shadow-sm hover:shadow-md transition"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* TECHNICAL SKILLS PROGRESS BARS */}
      <TechnicalSkills />

      {/* FEATURED PROJECTS */}
      <section>
        <h2 className="text-2xl font-bold text-gray-800">
          Featured Projects
        </h2>
        <p className="text-sm text-gray-600">Some of my best work:</p>

        <div className="mt-5 grid gap-6 md:grid-cols-2">
          <div className="p-6 bg-white rounded-xl shadow border border-gray-200 hover:shadow-lg transition">
            <h3 className="font-bold text-gray-800">Image Truth</h3>
            <p className="text-sm text-gray-600">Deep Learning</p>
            <p className="mt-2 text-gray-700 text-sm leading-relaxed">
              A CNN-based model to detect AI-generated vs real images.
              Includes preprocessing, training pipeline and Streamlit UI.
            </p>
          </div>

          <div className="p-6 bg-white rounded-xl shadow border border-gray-200 hover:shadow-lg transition">
            <h3 className="font-bold text-gray-800">RFID Attendance System</h3>
            <p className="text-sm text-gray-600">IoT + Automation</p>
            <p className="mt-2 text-gray-700 text-sm leading-relaxed">
              Built using ESP32 + RFID with real-time attendance logging
              into Google Sheets via API.
            </p>
          </div>
        </div>

        <Link
          to="/projects"
          className="inline-block mt-6 px-6 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition shadow"
        >
          View All Projects →
        </Link>
      </section>
    </div>
  );
}
