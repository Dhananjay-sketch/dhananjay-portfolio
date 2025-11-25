import React from "react";

export default function Blog() {
  return (
    <div className="space-y-12">

      {/* HEADER */}
      <section className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
        <h1 className="text-3xl font-bold text-gray-800">Blog</h1>
        <p className="mt-2 text-gray-700 text-sm leading-relaxed">
          I will soon start publishing write-ups, tutorials, and insights related to
          AI, ML, full-stack development, IoT, and personal experiences with projects.
        </p>

        <div className="mt-4 px-4 py-2 bg-yellow-100 border border-yellow-300 text-yellow-800 rounded-lg text-sm font-medium w-fit">
          🚧 Blog section is under development — stay tuned!
        </div>
      </section>

      {/* BLOG CATEGORIES */}
      <section className="bg-white p-6 rounded-2xl shadow border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800">Topics I’ll Write About</h2>

        <div className="flex flex-wrap gap-3 mt-4">
          {[
            "Machine Learning",
            "Deep Learning",
            "Generative AI",
            "React & Web Development",
            "IoT Projects",
            "Python Tips",
            "Academic Journey",
            "Career & Productivity",
          ].map((topic) => (
            <span
              key={topic}
              className="px-4 py-1 bg-gray-200 rounded-full text-sm text-gray-800 shadow-sm"
            >
              {topic}
            </span>
          ))}
        </div>
      </section>

      {/* PLACEHOLDER BLOG POSTS */}
      <section>
        <h2 className="text-xl font-bold text-gray-800">Coming Soon</h2>
        <p className="text-sm text-gray-600">Here’s a preview of the blog posts I’ll be writing:</p>

        <div className="grid md:grid-cols-2 gap-6 mt-4">

          {/* Placeholder Post 1 */}
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition border border-gray-200">
            <h3 className="text-lg font-bold text-gray-800">
              Understanding CNNs: A Simple Breakdown
            </h3>
            <p className="text-sm text-gray-600 mt-1">Category: Deep Learning</p>
            <p className="mt-3 text-sm text-gray-700 leading-relaxed">
              A beginner-friendly guide to how Convolutional Neural Networks work,
              how they extract features, and where they are used.
            </p>

            <span className="inline-block mt-3 px-3 py-1 bg-gray-200 rounded-full text-xs text-gray-800 shadow-sm">
              Coming Soon
            </span>
          </div>

          {/* Placeholder Post 2 */}
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition border border-gray-200">
            <h3 className="text-lg font-bold text-gray-800">
              ESP32 + RFID Automation: Behind the Project
            </h3>
            <p className="text-sm text-gray-600 mt-1">Category: IoT</p>
            <p className="mt-3 text-sm text-gray-700 leading-relaxed">
              A detailed breakdown of my RFID attendance system — hardware setup,
              ESP32 logic, APIs, and how the entire system works together.
            </p>

            <span className="inline-block mt-3 px-3 py-1 bg-gray-200 rounded-full text-xs text-gray-800 shadow-sm">
              Coming Soon
            </span>
          </div>

          {/* Placeholder Post 3 */}
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition border border-gray-200">
            <h3 className="text-lg font-bold text-gray-800">
              A Practical Guide to Google Cloud for Beginners
            </h3>
            <p className="text-sm text-gray-600 mt-1">Category: Cloud</p>
            <p className="mt-3 text-sm text-gray-700 leading-relaxed">
              What is GCP? How does cloud hosting work? And what should you learn
              first? A simple tutorial for beginners.
            </p>

            <span className="inline-block mt-3 px-3 py-1 bg-gray-200 rounded-full text-xs text-gray-800 shadow-sm">
              Coming Soon
            </span>
          </div>

          {/* Placeholder Post 4 */}
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition border border-gray-200">
            <h3 className="text-lg font-bold text-gray-800">
              My Journey Into AI: How I Started & What I Learned
            </h3>
            <p className="text-sm text-gray-600 mt-1">Category: Personal</p>
            <p className="mt-3 text-sm text-gray-700 leading-relaxed">
              Sharing my experience of starting in AI, the challenges I faced,
              how I kept learning, and tips for beginners.
            </p>

            <span className="inline-block mt-3 px-3 py-1 bg-gray-200 rounded-full text-xs text-gray-800 shadow-sm">
              Coming Soon
            </span>
          </div>

        </div>
      </section>

    </div>
  );
}
