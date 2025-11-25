import React from "react";

export default function Footer() {
  return (
    <footer className="py-6 text-center bg-white/60 backdrop-blur-md border-t border-gray-200 mt-10">
      <p className="text-sm text-gray-600">
        © {new Date().getFullYear()} <strong>Dhananjay Darshan S</strong>
      </p>
      <p className="text-xs text-gray-500 mt-1">
        Built with React • TailwindCSS • Vite
      </p>
    </footer>
  );
}
