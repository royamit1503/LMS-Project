import React from 'react';
import { assets } from '../../assets/assets';

function CallToAction() {
  return (
    <div className="bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 py-16 px-4 md:px-10 lg:px-36 text-center rounded-xl shadow-xl">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
        Learn anything, anytime, anywhere
      </h1>
      <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
        Our mission is to make learning simple, effective, and accessible for everyone. With engaging content, supportive mentors, and a vibrant community, we help you turn knowledge into action.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button className="bg-blue-600 text-white px-6 py-3 rounded-full font-semibold shadow-md hover:bg-blue-700 transition-all duration-300">
          Get Started
        </button>
        <button className="flex items-center gap-2 bg-white border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-full font-semibold hover:bg-blue-600 hover:text-white transition-all duration-300">
          Learn more
          <img src={assets.arrow_icon} alt="arrow" className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default CallToAction;
