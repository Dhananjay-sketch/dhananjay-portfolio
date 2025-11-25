import React from "react";
import { NavLink, Link } from "react-router-dom";

export default function NavBar() {
  const linkClass = ({ isActive }) =>
    isActive
      ? "text-black font-semibold underline"
      : "text-gray-700 hover:text-black hover:underline transition";

  return (
    <header className="bg-white/60 backdrop-blur-md shadow-sm border-b border-gray-200">
      <div className="max-w-6xl mx-auto p-4 flex items-center justify-between">
        
        {/* Logo / Name */}
        <Link to="/" className="text-2xl font-bold text-gray-800">
          Dhananjay Darshan S
        </Link>

        {/* Navigation Links */}
        <nav className="flex gap-6 text-sm font-medium">
          <NavLink to="/" className={linkClass} end>
            Home
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>
          <NavLink to="/projects" className={linkClass}>
            Projects
          </NavLink>
          <NavLink to="/skills" className={linkClass}>
            Skills
          </NavLink>
          <NavLink to="/experience" className={linkClass}>
            Experience
          </NavLink>
          <NavLink to="/education" className={linkClass}>
            Education
          </NavLink>
          <NavLink to="/services" className={linkClass}>
            Services
          </NavLink>
          <NavLink to="/certifications" className={linkClass}>
            Certifications
          </NavLink>
          <NavLink to="/blog" className={linkClass}>
            Blog
          </NavLink>
          <NavLink to="/contact" className={linkClass}>
            Contact
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
