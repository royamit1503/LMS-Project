import React from 'react';
import { assets, dummyTestimonial } from '../../assets/assets';

const TestimonialSection = () => {
  return (
    <div className="bg-gradient-to-b from-white to-blue-50 py-1 px-4 sm:px-10 lg:px-36">
      <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-4">What Our Learners Say</h2>
      <p className="text-gray-500 text-center mb-12 max-w-2xl mx-auto">
        Hear directly from our students how this platform helped shape their careers.
      </p>

      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {dummyTestimonial.map((testimonial, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-all duration-300"
          >
            <img
              src={testimonial.image}
              alt={testimonial.name}
              className="w-20 h-20 rounded-full mx-auto object-cover mb-4 border-2 border-blue-400"
            />
            <h3 className="text-lg font-semibold text-gray-800">{testimonial.name}</h3>
            <p className="text-sm text-gray-500 mb-2">{testimonial.role}</p>

            <div className="flex justify-center gap-1 mb-3">
              {Array(5).fill().map((_, i) => (
                <img
                  key={i}
                  src={i < Math.floor(testimonial.rating) ? assets.star : assets.star_blank}
                  alt="star"
                  className="w-4 h-4"
                />
              ))}
            </div>

            <p className="text-gray-600 text-sm italic">"{testimonial.feedback}"</p>
            <a href="#" className='text-blue-500 underline px-5'>Read more</a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TestimonialSection;
