// components/Footer.jsx
import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram, FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-300 py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Brand Info */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Student Hostel</h3>
            <p className="mb-6 leading-relaxed">
              Providing comfortable and affordable accommodation for students since 2005.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-gray-700 hover:bg-blue-600 p-3 rounded-full transition">
                <FaFacebookF className="text-white text-lg" />
              </a>
              <a href="#" className="bg-gray-700 hover:bg-blue-400 p-3 rounded-full transition">
                <FaTwitter className="text-white text-lg" />
              </a>
              <a href="#" className="bg-gray-700 hover:bg-pink-500 p-3 rounded-full transition">
                <FaInstagram className="text-white text-lg" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-blue-400 transition">Home</Link></li>
              <li><Link to="/about" className="hover:text-blue-400 transition">About Us</Link></li>
              <li><Link to="/accommodation" className="hover:text-blue-400 transition">Accommodation</Link></li>
              <li><Link to="/services" className="hover:text-blue-400 transition">Services</Link></li>
              <li><Link to="/contact" className="hover:text-blue-400 transition">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <FaMapMarkerAlt className="text-blue-400" /> 
                <span>123 Hostel Road, University Area</span>
              </li>
              <li className="flex items-center gap-2">
                <FaPhone className="text-blue-400" /> 
                <span>+92 340 5542097</span>
              </li>
              <li className="flex items-center gap-2">
                <FaEnvelope className="text-blue-400" /> 
                <span>info@studenthostel.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col items-center justify-center">
  <h4 className="text-lg font-semibold text-white mb-4">Newsletter</h4>
  <p className="mb-4 text-gray-400 text-center">
    Subscribe to our newsletter for updates and offers.
  </p>
  <form className="flex flex-col space-y-3 w-full max-w-md">
    <input 
      type="email" 
      placeholder="Your email address" 
      className="w-full px-4 py-2 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 outline-none"
    />
    <button 
      type="submit" 
      className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition font-medium w-full"
    >
      Subscribe
    </button>
  </form>
</div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
          <p>
            &copy; 2025 Student Hostel. All rights reserved | Made by{" "}
            <span className="text-blue-400 font-medium">Apexium</span> | +92 340 5542097
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
