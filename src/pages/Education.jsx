import React from "react";

export default function Education() {
  return (
    <div className="space-y-12">

      {/* HEADER */}
      <section className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
        <h1 className="text-3xl font-bold text-gray-800">Education</h1>
        <p className="mt-2 text-gray-700 text-sm leading-relaxed">
          My academic foundation in Computer Science has helped me build strong logic,
          analytical thinking, and hands-on technical abilities across software and AI domains.
        </p>
      </section>

      {/* EDUCATION CARD */}
      <section className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
        <h2 className="text-2xl font-bold text-gray-800">
          East Point College of Engineering and Technology (EPCET)
        </h2>

        <p className="mt-1 text-sm text-gray-600">
          Bachelor of Technology in Computer Science & Engineering  
        </p>
        <p className="text-sm text-gray-600">2023 – Present • Bengaluru, India</p>

        <p className="mt-4 text-gray-700 text-sm leading-relaxed">
          Pursuing a strong technical curriculum that covers software development,
          algorithms, AI, networking, operating systems, and modern engineering concepts.
          My academic journey has been enriched with hands-on projects, mini-projects,
          lab experiments, coding practice, and extensive coursework.
        </p>

        {/* COURSES */}
        <div className="mt-6">
          <h3 className="font-semibold text-gray-800 text-lg">Key Coursework</h3>
          <ul className="mt-2 space-y-1 list-disc list-inside text-sm text-gray-700">
            <li>Data Structures & Algorithms</li>
            <li>Operating Systems</li>
            <li>Database Management Systems</li>
            <li>Artificial Intelligence & Machine Learning</li>
            <li>Computer Networks</li>
            <li>Object-Oriented Programming (Java/C++)</li>
          </ul>
        </div>

        {/* SKILLS DEVELOPED */}
        <div className="mt-6">
          <h3 className="font-semibold text-gray-800 text-lg">Skills Developed</h3>
          <div className="flex flex-wrap gap-2 mt-2">
            {[
              "Problem Solving",
              "Software Development",
              "AI/ML Fundamentals",
              "Team Collaboration",
              "Embedded Systems",
              "Project Execution",
            ].map((skill) => (
              <span
                key={skill}
                className="px-4 py-1 bg-gray-200 text-gray-800 rounded-full text-sm shadow-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* ACHIEVEMENTS */}
        <div className="mt-6">
          <h3 className="font-semibold text-gray-800 text-lg">Notable Achievements</h3>
          <ul className="mt-2 space-y-1 list-disc list-inside text-sm text-gray-700">
            <li>Built multiple AI & IoT projects during academics</li>
            <li>Represented project work in college-level showcase events</li>
            <li>Completed technical internships while studying</li>
            <li>Consistently practicing and improving applied AI skills</li>
          </ul>
        </div>
      </section>

      {/* FUTURE PLANS */}
      <section className="bg-indigo-50 p-8 rounded-2xl shadow border border-indigo-200">
        <h2 className="text-xl font-bold text-gray-900">Future Learning Goals</h2>
        <p className="mt-3 text-sm text-gray-700">
          I’m actively advancing into more specialized areas such as:
        </p>

        <div className="flex flex-wrap gap-3 mt-4">
          {[
            "Advanced Deep Learning",
            "Generative AI Models",
            "Edge AI & IoT Systems",
            "Distributed Systems",
            "Cloud Computing",
            "Neural Architecture Optimization",
          ].map((topic) => (
            <span
              key={topic}
              className="px-4 py-1 bg-white rounded-full text-sm text-gray-800 shadow border"
            >
              {topic}
            </span>
          ))}
        </div>
      </section>

    </div>
  );
}
