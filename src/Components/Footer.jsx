import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-pink-100 w-full">
      <div className="flex flex-col md:flex-row justify-between w-11/12 mx-auto px-4 py-8  items-center">
        <div className="text-left">
          <h2 className="text-2xl font-bold text-pink-600">Baby Toys House</h2>
          <p className="text-gray-700 mt-1">Making childhood magical 🧸</p>
        </div>

        <div className="flex items-center flex-row gap-4 text-gray-800">
          <Link to="/term" className="hover:text-pink-600 transition-colors">
            Terms & Conditions
          </Link>
          <Link to="/privacy" className="hover:text-pink-600 transition-colors">
            Privacy Policy
          </Link>
        </div>

        <div className="flex gap-4 mt-4 md:mt-0">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-pink-600 hover:text-pink-800 transition-colors"
          >
            <FaFacebookF size={20} />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-pink-600 hover:text-pink-800 transition-colors"
          >
            <FaInstagram size={20} />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-pink-600 hover:text-pink-800 transition-colors"
          >
            <FaTwitter size={20} />
          </a>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="bg-pink-200 text-gray-700 text-center py-2 text-sm">
        &copy; 2025 Baby Toys House. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
