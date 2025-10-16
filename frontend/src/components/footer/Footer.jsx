import React from "react";
import { FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full mt-10 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 text-white shadow-[0_-4px_20px_rgba(0,0,0,0.1)]">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row justify-between items-center text-center sm:text-left">
        
        {/* Left side */}
        <p className="text-sm opacity-90">
          © {new Date().getFullYear()}{" "}
          <span className="font-semibold">CommunityConnect</span> — All rights reserved.
        </p>

        {/* Right side - Social Icons */}
        <div className="flex space-x-5 mt-3 sm:mt-0">
          <a
            href="https://www.instagram.com/lakshya_sharma2004?igsh=ajc5b3l5dHZrYWdz"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:scale-110 transition-transform duration-200 hover:text-pink-200"
          >
            <FaInstagram size={22} />
          </a>
          <a
            href="https://www.linkedin.com/in/lakshya-sharma-67b20a275/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:scale-110 transition-transform duration-200 hover:text-blue-200"
          >
            <FaLinkedin size={22} />
          </a>
          <a
            href="https://github.com/lakshy-2004"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:scale-110 transition-transform duration-200 hover:text-gray-200"
          >
            <FaGithub size={22} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
