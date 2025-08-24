import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import CourseCard from './CourseCard';

function CoursesSection() {
  const { allCourses } = useContext(AppContext);

  const displayedCourses = allCourses?.slice(0, 4) || [];

  return (
    <div className="px-4 md:px-12 lg:px-24 py-16 text-center">
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
        Learn from the best
      </h2>

      {/* Description */}
      <p className="text-gray-600 max-w-2xl mx-auto text-base md:text-lg mb-10 leading-relaxed">
        Not sure where to start? You’re in the right place. From tech and design to business and personal growth, our courses cover it all.
        Find what excites you — and let's grow together.
      </p>

      {/* Course Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {displayedCourses.length > 0 ? (
          displayedCourses.map((course, index) => (
            <CourseCard key={index} course={course} />
          ))
        ) : (
          <p className="col-span-full text-gray-400">No courses available at the moment.</p>
        )}
      </div>

      {/* Show All Button */}
      <Link
        to="/course-list"
        onClick={() => scrollTo(0, 0)}
        className="inline-block border border-gray-400 text-gray-700 hover:text-white hover:bg-blue-600 transition-all duration-200 font-medium px-8 py-2.5 rounded-full shadow-sm"
      >
        Show All Courses
      </Link>
    </div>
  );
}

export default CoursesSection;
