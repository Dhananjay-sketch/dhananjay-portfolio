import React from "react";

export default function About() {
  return (
    <section className="space-y-10">

      {/* INTRO SECTION */}
      <div className="bg-white p-8 rounded-2xl shadow border border-gray-200">
        <h1 className="text-3xl font-bold text-gray-800">About Me</h1>

        <p className="mt-4 text-gray-700 leading-relaxed text-justify">
          I’m <strong>Dhananjay Darshan S</strong>, an aspiring 
          <span className="text-indigo-600 font-semibold"> AI Generalist</span>
          who enjoys exploring the intersection of machine learning, IoT, and modern web technologies.
          My journey revolves around building intelligent systems, experimenting with emerging technologies, and
          transforming ideas into functional prototypes.
        </p>

        <p className="mt-4 text-gray-700 leading-relaxed text-justify">
          I specialize in applied AI — developing practical solutions that solve real-world problems. Whether 
          it’s analyzing data patterns, designing IoT-based systems, building full-stack prototypes, or automating workflows,
          I love every part of the creative and technical process.
        </p>
      </div>

      {/* WHAT I DO */}
      <div className="bg-white p-8 rounded-2xl shadow border border-gray-200">
        <h2 className="text-2xl font-bold text-gray-800">What I Do</h2>

        <div className="mt-6 grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Machine Learning & AI",
              desc: "I build ML models, explore neural networks, and work on deep learning projects involving NLP and computer vision."
            },
            {
              title: "IoT + Embedded Systems",
              desc: "Hands-on experience with ESP32, RFID systems, sensors, and microcontrollers to develop smart embedded solutions."
            },
            {
              title: "Full-Stack Development",
              desc: "I develop responsive web interfaces and backend APIs using modern JavaScript frameworks and tools."
            }
          ].map((item) => (
            <div
              key={item.title}
              className="p-5 bg-gray-50 border rounded-xl hover:bg-gray-100 transition"
            >
              <h3 className="font-semibold text-gray-800">{item.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* VALUES SECTION */}
      <div className="bg-white p-8 rounded-2xl shadow border border-gray-200">
        <h2 className="text-2xl font-bold text-gray-800">My Values</h2>

        <div className="mt-6 grid md:grid-cols-2 gap-6">
          <div className="p-5 bg-gray-50 border rounded-xl">
            <h3 className="font-semibold text-gray-800">Curiosity</h3>
            <p className="mt-2 text-sm text-gray-600">
              I constantly explore new technologies and approaches. If there’s
              something new to learn, I’m already on it.
            </p>
          </div>

          <div className="p-5 bg-gray-50 border rounded-xl">
            <h3 className="font-semibold text-gray-800">Consistency</h3>
            <p className="mt-2 text-sm text-gray-600">
              I believe in improving 1% every day — one project, one idea, one
              concept at a time.
            </p>
          </div>

          <div className="p-5 bg-gray-50 border rounded-xl">
            <h3 className="font-semibold text-gray-800">Problem Solving</h3>
            <p className="mt-2 text-sm text-gray-600">
              I enjoy breaking down complex ideas into simple, usable solutions
              that work efficiently in the real world.
            </p>
          </div>

          <div className="p-5 bg-gray-50 border rounded-xl">
            <h3 className="font-semibold text-gray-800">Collaboration</h3>
            <p className="mt-2 text-sm text-gray-600">
              Learning and building with others helps me grow faster and helps
              teams achieve more impactful results.
            </p>
          </div>
        </div>
      </div>

      {/* PERSONAL NOTE */}
      <div className="bg-gradient-to-r from-indigo-50 to-white p-8 rounded-2xl shadow-md border">
        <h2 className="text-2xl font-bold text-gray-800">A Little More About Me</h2>

        <p className="mt-4 text-gray-700 text-justify leading-relaxed">
          Outside of coding, I enjoy exploring productivity tools, creating small
          utility apps, learning about industry innovations, and contributing to
          Hackathons and workshops.  
          I believe in balancing creativity with logic — and that curiosity is the
          first step toward mastery.
        </p>

        <p className="mt-4 text-gray-700">
          I'm constantly pushing myself to learn, grow, and build things that
          matter. If you're curious about my work or want to collaborate, feel free
          to reach out anytime!
        </p>
      </div>
    </section>
  );
}
