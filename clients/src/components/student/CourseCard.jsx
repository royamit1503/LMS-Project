import React, { useContext } from 'react';
import { assets } from '../../assets/assets';
import { AppContext } from '../../context/AppContext';
import { Link } from 'react-router-dom';

function CourseCard({ course }) {
  const { currency, calculateRating } = useContext(AppContext);

  const originalPrice = course.coursePrice;
  const discount = course.discount || 0;
  const finalPrice = (originalPrice - (discount * originalPrice) / 100).toFixed(2);

  const rating = parseFloat(calculateRating(course));

  return (
    <Link to={'/course/' + course._id} onClick={() => scrollTo(0, 0)} className="border rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-all duration-200">
      {/* Thumbnail */}
      <img src={course.courseThumbnail} alt={course.courseTitle} className="w-full h-48 object-cover" />

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800">{course.courseTitle}</h3>
        <p className="text-sm text-gray-500 mb-2">{course.educator.name}</p>

        {/* Ratings */}
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
          <p>{rating}</p>
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <img
                key={i}
                src={i < Math.floor(rating) ? assets.star : assets.star_blank}
                alt="star"
                className="w-4 h-4"
              />
            ))}
          </div>
          <p>{course.courseRatings.length}</p>
  {/* <p>{Array.isArray(course.courseRating) ? course.courseRating.length : 0}</p> */}
        </div>

        {/* Price */}
        <p className="text-blue-600 font-bold">
          {currency}{finalPrice}
        </p>
      </div>
    </Link>
  );
}

export default CourseCard;
