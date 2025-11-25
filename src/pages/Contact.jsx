import React from "react";

export default function Contact() {
  return (
    <div className="space-y-12">

      {/* HEADER */}
      <section className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
        <h1 className="text-3xl font-bold text-gray-800">Get in Touch</h1>
        <p className="mt-2 text-gray-700 text-sm leading-relaxed">
          I’m open to freelance work, technical collaborations, internships, project
          opportunities, and AI/ML research discussions.  
          Feel free to contact me anytime — I’ll respond as quickly as possible.
        </p>
      </section>

      {/* CONTACT GRID */}
      <section className="grid md:grid-cols-2 gap-8">

        {/* LEFT SIDE: Contact Info */}
        <div className="bg-white p-6 rounded-2xl shadow border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800">Contact Details</h2>

          <div className="mt-4 space-y-3 text-sm text-gray-700">
            <p>
              <strong>Email:</strong>{" "}
              <a 
                href="mailto:dhananjayworks247@gmail.com" 
                className="text-indigo-600 underline"
              >
                dhananjayworks247@gmail.com
              </a>
            </p>

            <p>
              <strong>Location:</strong> Bengaluru, Karnataka, India
            </p>

            <p>
              <strong>Pronouns:</strong> He / Him
            </p>

            <p>
              <strong>Availability:</strong> Open for remote, hybrid, and onsite roles
            </p>
          </div>

          {/* Social Links */}
          <h3 className="mt-6 text-lg font-semibold text-gray-800">Social Profiles</h3>
          <div className="flex flex-wrap gap-3 mt-3">
            {[
              { name: "LinkedIn", url: "https://www.linkedin.com/" },
              { name: "GitHub", url: "https://github.com/" },
              { name: "Instagram", url: "https://instagram.com/" },
              { name: "Twitter", url: "https://twitter.com/" },
            ].map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-1 bg-gray-200 rounded-full text-sm text-gray-800 shadow-sm hover:bg-gray-300 transition"
              >
                {social.name}
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE: Contact Form */}
        <div className="bg-white p-6 rounded-2xl shadow border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800">Send a Message</h2>

          <form className="space-y-4 mt-4">
            <input
              type="text"
              className="w-full p-3 border rounded-lg text-sm"
              placeholder="Your name"
              required
            />

            <input
              type="email"
              className="w-full p-3 border rounded-lg text-sm"
              placeholder="Your email"
              required
            />

            <textarea
              className="w-full p-3 border rounded-lg text-sm"
              rows="6"
              placeholder="Your message"
              required
            ></textarea>

            <button
              type="submit"
              className="px-5 py-3 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* QUICK NOTE */}
      <section className="bg-indigo-50 p-8 rounded-2xl shadow border border-indigo-200">
        <h2 className="text-xl font-bold text-gray-900">Let’s Build Something Amazing</h2>
        <p className="mt-2 text-sm text-gray-700">
          Whether it's AI, automation, IoT, or full-stack development — I'm always excited
          to work on impactful ideas and meaningful projects.
        </p>
      </section>

    </div>
  );
}
