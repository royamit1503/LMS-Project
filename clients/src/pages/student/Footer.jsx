import React from 'react';
import { assets } from '../../assets/assets';

function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-gray-300 px-6 md:px-20 lg:px-36 py-14">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 mb-10">
        
        {/* Logo and About */}
        <div>
          <div className="flex items-center mb-4">
            <img
              src={assets.logo_dark}
              alt="logo"
              className="w-32 h-12 hover:scale-105 transition-transform duration-300"
            />
          </div>
          <p className="text-sm leading-relaxed text-gray-400">
            Edulet is your trusted learning partner. We simplify learning through engaging content, expert mentorship, and a supportive global community.
          </p>
        </div>

        {/* Links */}
        <div>
          <h2 className="text-white text-lg font-semibold mb-4 relative inline-block">
            Company
            <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-blue-500 rounded"></span>
          </h2>
          <ul className="space-y-3 text-sm text-gray-400">
            {["Home", "About us", "Contact us", "Privacy policy"].map((item, index) => (
              <li
                key={index}
                className="hover:text-white relative group cursor-pointer"
              >
                {item}
                <span className="absolute left-0 -bottom-0.5 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h2 className="text-white text-lg font-semibold mb-4">
            Subscribe to our newsletter
          </h2>
          <p className="text-sm text-gray-400 mb-4">
            The latest news, articles, and resources sent to your inbox weekly.
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-gray-800 px-4 py-2 rounded-md text-sm focus:outline-none text-white w-full border border-transparent focus:border-blue-500 shadow-sm focus:shadow-blue-500/30 transition-all duration-300"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm transition-all duration-300 shadow hover:shadow-blue-500/40">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Border */}
      <div className="border-t border-gray-700 pt-6 text-center text-sm text-gray-500 bg-white/5 backdrop-blur-sm rounded-md py-4">
        Copyright © 2025{" "}
        <span className="text-white font-medium">Edulet</span>. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
