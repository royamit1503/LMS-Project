import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import Loading from '../../components/student/Loading';
import { assets } from '../../assets/assets';

function CourseDetails() {
  const { id } = useParams();
  const [courseData, setCourseData] = useState(null);
  const [openChapter, setOpenChapter] = useState(null);
  const [isAlreadyEnrolled, setIsAlreadyEnrolled] = useState(false);

  // Assuming AppContext provides these functions and variables
  const {
    allCourses,
    calculateRating,
    calculateCourseDuration,
    countLectures,
    calculateChapterTime,
    user,
    setPlayerData // This is the key function for playing videos
  } = useContext(AppContext);

  useEffect(() => {
    const findCourse = allCourses.find(course => course._id === id);
    setCourseData(findCourse || null);

    // Check if the user is already enrolled in the course
    if (user && findCourse) {
      const isEnrolled = findCourse.enrolledStudents.includes(user._id);
      setIsAlreadyEnrolled(isEnrolled);
    }
  }, [id, allCourses, user]);

  const toggleChapter = (index) => {
    setOpenChapter(openChapter === index ? null : index);
  };

  if (!courseData) return <Loading />;

  // Calculate the discounted price based on the provided data structure
  const discountPrice = courseData.coursePrice * (1 - (courseData.discount / 100));

  return (
    <div className="flex flex-col lg:flex-row gap-10 px-4 md:px-10 lg:px-20 py-10 bg-white">
      {/* Left Section */}
      <div className="flex-1">
        {/* Title and Short Description */}
        <h1 className="text-3xl font-bold mb-3 text-gray-900">{courseData.courseTitle}</h1>
        <p
          className="text-gray-600 mb-6 leading-relaxed"
          dangerouslySetInnerHTML={{
            __html: courseData.courseDescription.slice(0, 250) + '...',
          }}
        />

        {/* Ratings, lectures, duration */}
        <div className="flex flex-wrap items-center gap-6 text-sm text-gray-700 mb-8">
          {/* Rating */}
          <div className="flex items-center gap-2">
            <span className="font-semibold text-lg">{calculateRating(courseData)}</span>
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <img
                  key={i}
                  src={
                    i < Math.floor(calculateRating(courseData))
                      ? assets.star
                      : assets.star_blank
                  }
                  alt="star"
                  className="w-4 h-4"
                />
              ))}
            </div>
            <span className="text-gray-500 text-sm">
              ({courseData.courseRatings?.length || 0} ratings)
            </span>
          </div>

          {/* Lectures */}
          <div className="flex items-center gap-1">
            <img src={assets.lesson_icon} alt="lessons" className="w-4 h-4" />
            <span>{countLectures(courseData)} lectures</span>
          </div>

          {/* Duration */}
          <div className="flex items-center gap-1">
            <img src={assets.time_clock_icon} alt="duration" className="w-4 h-4" />
            <span>{calculateCourseDuration(courseData)} total duration</span>
          </div>
        </div>

        {/* Course Structure */}
        <h2 className="text-2xl font-bold mb-2">Course Structure</h2>
        <p className="text-gray-500 mb-4">
          {courseData.courseContent.length} sections • {countLectures(courseData)} lectures •{' '}
          {calculateCourseDuration(courseData)} total duration
        </p>

        <div className="border border-gray-200 rounded-lg overflow-hidden divide-y divide-gray-200">
          {courseData.courseContent.map((chapter, idx) => (
            <div key={chapter.chapterId}>
              {/* Chapter Header */}
              <div
                className="flex justify-between items-center px-5 py-3 bg-white cursor-pointer hover:bg-gray-50 transition"
                onClick={() => toggleChapter(idx)}
              >
                <div>
                  <h3 className="font-semibold text-gray-900">{chapter.chapterTitle}</h3>
                  <p className="text-sm text-gray-500">
                    {chapter.chapterContent.length} lectures • {calculateChapterTime(chapter)}
                  </p>
                </div>
                <img
                  src={assets.down_arrow_icon}
                  alt="toggle"
                  className={`w-4 h-4 transition-transform ${openChapter === idx ? 'rotate-180' : ''}`}
                />
              </div>

              {/* Lectures */}
              {openChapter === idx && (
                <div className="bg-gray-50 px-5 py-3">
                  {chapter.chapterContent.map((lecture) => (
                    <div
                      key={lecture.lectureId}
                      className="flex justify-between items-center py-2 border-b last:border-none"
                    >
                      <div className="flex items-center gap-2">
                        <img src={assets.play_icon} alt="play" className="w-4 h-4" />
                        <span className="text-gray-700">{lecture.lectureTitle}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {lecture.isPreviewFree && (
                          <p
                            // This is where the video playback is triggered!
                            onClick={() => setPlayerData({ videoId: lecture.lectureUrl })}
                            className="text-blue-500 cursor-pointer hover:underline transition text-sm"
                          >
                            Preview
                          </p>
                        )}
                        <span className="text-gray-500 text-sm">{lecture.lectureDuration} mins</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Right Section - Course Card (aligned with screenshot) */}
      <div className="w-full lg:w-80">
        <div className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
          <img
            src={courseData.courseThumbnail}
            alt={courseData.courseTitle}
            className="w-full h-48 object-cover"
          />
          <div className="p-5">
            {/* Price Section */}
            <div className="mb-3">
              <span className="text-2xl font-bold text-gray-900 mr-2">
                ₹{discountPrice.toFixed(2)}
              </span>
              <span className="text-gray-500 line-through mr-2">
                ₹{courseData.coursePrice.toFixed(2)}
              </span>
              <span className="text-red-600 font-semibold">
                {courseData.discount}% off
              </span>
            </div>
            
            <p className="text-sm text-green-600 font-semibold mb-4">
              Lifetime access • Certificate included
            </p>

            {/* Conditional Button Rendering */}
            <button
              className={`font-semibold w-full py-2 rounded-lg transition ${
                isAlreadyEnrolled
                  ? 'bg-gray-400 text-gray-700 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
              disabled={isAlreadyEnrolled}
            >
              {isAlreadyEnrolled ? 'Already Enrolled' : 'Enroll Now'}
            </button>

            {/* What's included */}
            <div className="mt-5">
              <h3 className="font-bold mb-2 text-gray-900">What's included:</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Lifetime access with free updates</li>
                <li>• {countLectures(courseData)} lessons</li>
                <li>• Access on mobile and desktop</li>
                <li>• Certificate of completion</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CourseDetails;