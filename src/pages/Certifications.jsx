import React from "react";

const certifications = [
  {
    title: "Learn Generative AI",
    issuer: "EduBridge Learning",
    date: "Apr 2025",
    details:
      "Completed hands-on training in Generative AI covering prompt engineering, LLM fundamentals, transformer architecture, and practical AI workflows.",
    skills: [
      "Prompt Engineering",
      "LLMs",
      "Transformer Models",
      "Generative AI Applications",
    ],
  },
  {
    title: "MongoDB – The Complete Guide",
    issuer: "Udemy",
    date: "May 2025",
    details:
      "Covered full MongoDB developer path including CRUD operations, schema design, indexing, aggregation pipelines, and real-world DB modeling.",
    skills: [
      "MongoDB",
      "Aggregation Pipeline",
      "Database Design",
      "NoSQL Data Modeling",
    ],
  },
  {
    title: "Oracle Certified Foundations Associate",
    issuer: "Oracle",
    date: "Oct 2025",
    details:
      "Gained foundational understanding of cloud computing, databases, virtualization, networking, and Oracle Cloud fundamentals.",
    skills: ["Cloud Basics", "Virtualization", "OCI", "Networking Concepts"],
  },
];

export default function Certifications() {
  return (
    <div className="space-y-12">

      {/* HEADER */}
      <section className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
        <h1 className="text-3xl font-bold text-gray-800">Certifications</h1>
        <p className="mt-2 text-gray-700 text-sm leading-relaxed">
          Certifications that validate my knowledge, skills, and continuous learning
          across AI, software development, and cloud technologies.
        </p>
      </section>

      {/* CERTIFICATE CARDS */}
      <section className="grid md:grid-cols-2 gap-6">
        {certifications.map((c, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-2xl shadow border border-gray-200 hover:shadow-lg transition"
          >
            <h2 className="text-xl font-bold text-gray-800">{c.title}</h2>
            <p className="text-sm text-gray-600">
              {c.issuer} • {c.date}
            </p>

            <p className="mt-3 text-sm text-gray-700 leading-relaxed">
              {c.details}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {c.skills.map((skill, i) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-gray-200 rounded-full text-xs text-gray-800 shadow-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* FUTURE CERTIFICATIONS */}
      <section className="bg-indigo-50 p-8 rounded-2xl shadow border border-indigo-200">
        <h2 className="text-xl font-bold text-gray-900">Upcoming Certifications</h2>

        <p class="mt-3 text-sm text-gray-700">
          I'm actively working toward completing the following specialized certifications:
        </p>

        <div className="flex flex-wrap gap-3 mt-4">
          {[
            "TensorFlow Developer Certificate",
            "AWS Cloud Practitioner",
            "Google Cloud Associate",
            "Advanced NLP Specialization",
            "Generative AI Specialization",
          ].map((item) => (
            <span
              key={item}
              className="px-4 py-1 bg-white rounded-full text-sm text-gray-800 shadow border"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

    </div>
  );
}
