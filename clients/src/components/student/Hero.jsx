import React from 'react';
import { assets } from '../../assets/assets'; // Make sure sketch image is correctly imported
import Searchbar from './Searchbar';

function Hero() {
  return (
    <div
      className="flex flex-col items-center justify-center px-4 md:px-10 py-20 md:py-28 text-center bg-no-repeat bg-cover bg-center w-full"
      style={{
        backgroundImage: 'linear-gradient(to bottom, #c2edecff, white)',
      }}
    >
      {/* Heading */}
      <h1 className="text-[28px] md:text-[42px] font-extrabold text-gray-900 max-w-4xl mx-auto relative leading-tight">
        Empower your future with the <br className="hidden md:block" />
        courses designed to{' '}
        <span className="relative inline-block text-blue-600 font-extrabold">
          fit your choice.
          <img
            src={assets.sketch}
            alt="underline sketch"
            className="absolute -bottom-2 left-0 w-full max-w-[130px] -z-10"
          />
        </span>
      </h1>

      {/* Paragraph: Desktop */}
      <p className="hidden md:block text-gray-500 max-w-2xl mx-auto mt-6 text-lg leading-relaxed">
        We bring together world-class instructors, interactive content, and a supportive community to <br />
        help you achieve your personal and professional goals.
      </p>

      {/* Paragraph: Mobile */}
      <p className="md:hidden text-gray-500 max-w-sm mx-auto mt-4 text-base leading-normal">
        Learn with top instructors, interactive lessons, and a supportive community—on your terms.
      </p>

      <Searchbar />
    </div>
  );
}

export default Hero;
