import React from "react";
import { FaGithub, FaLinkedinIn, FaTwitter, FaInstagram } from "react-icons/fa";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6 px-6 sm:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        
        {/* Logo/Text + Tagline */}
        <div>
          {/* Text logo fallback */}
         
          <p className="text-gray-400 text-sm">
            Building clean, accessible, and performant web experiences.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#home" className="hover:text-indigo-400 transition">Home</a></li>
            <li><a href="#about" className="hover:text-indigo-400 transition">About</a></li>
            <li><a href="#projects" className="hover:text-indigo-400 transition">Projects</a></li>
            <li><a href="#contact" className="hover:text-indigo-400 transition">Contact</a></li>
          </ul>
        </div>

        {/* Contact + Social */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Get in Touch</h3>
          <p className="text-sm mb-2">📧 harshidtp@gmail.com</p>
          <p className="text-sm mb-4">🌍 Based in GREECE</p>

          <div className="flex space-x-4">
            <a href="https://github.com/harshidtp" target="_blank" rel="noopener noreferrer"
               className="p-2 bg-gray-700 rounded-full hover:bg-gray-600 transition" aria-label="GitHub">
              <FaGithub className="text-white text-lg" />
            </a>
            <a href="https://www.linkedin.com/in/harshidtp/" target="_blank" rel="noopener noreferrer"
               className="p-2 bg-gray-700 rounded-full hover:bg-blue-600 transition" aria-label="LinkedIn">
              <FaLinkedinIn className="text-white text-lg" />
            </a>
            <a href="https://twitter.com/yourprofile" target="_blank" rel="noopener noreferrer"
               className="p-2 bg-gray-700 rounded-full hover:bg-sky-400 transition" aria-label="Twitter/X">
              <FaTwitter className="text-white text-lg" />
            </a>
            <a href="https://instagram.com/yourprofile" target="_blank" rel="noopener noreferrer"
               className="p-2 bg-gray-700 rounded-full hover:bg-pink-500 transition" aria-label="Instagram">
              <FaInstagram className="text-white text-lg" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
        © {year} Your Name. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
