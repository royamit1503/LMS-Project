import React, { createContext, useState, useEffect } from 'react';
import { dummyCourses } from '../assets/assets';
import humanizeDuration from 'humanize-duration';

// 1. Create context
export const AppContext = createContext();

// 2. Provider component
export const AppContextProvider = ({ children }) => {
  const currency = import.meta.env.VITE_CURRENCY || '₹'; 
  
  const [allCourses, setAllCourses] = useState([]);
  const [isEducator, setIsEducator] = useState(true);

  // 3. Fetch courses (using dummy data)
  const fetchAllCourses = async () => {
    setAllCourses(dummyCourses);
  };

  // ✅ Function to calculate average rating of course
  const calculateRating = (course) => {
    if (!course || !course.courseRatings || course.courseRatings.length === 0) {
      return 0;
    }
    const totalRating = course.courseRatings.reduce((sum, rating) => sum + rating.rating, 0);
    return (totalRating / course.courseRatings.length).toFixed(1);
  };

  // ✅ Function to calculate chapter time
  const calculateChapterTime = (chapter) => {
    if (!chapter || !chapter.chapterContent) return '0s';
    let time = 0;
    chapter.chapterContent.forEach((lecture) => {
      time += lecture.lectureDuration; // duration in minutes
    });
    return humanizeDuration(time * 60 * 1000, { units: ['h', 'm', 's'], round: true });
  };

  // ✅ Function to calculate full course time
  const calculateCourseDuration = (course) => {
    if (!course || !course.courseContent) return '0s';
    let totalMinutes = 0;
    course.courseContent.forEach((chapter) => {
      if (chapter.chapterContent) {
        chapter.chapterContent.forEach((lecture) => {
          totalMinutes += lecture.lectureDuration; // minutes
        });
      }
    });
    return humanizeDuration(totalMinutes * 60 * 1000, { units: ['h', 'm', 's'], round: true });
  };

  // ✅ Function to count total lectures in a course
  const countLectures = (course) => {
    if (!course || !course.courseContent) return 0;
    let lectureCount = 0;
    course.courseContent.forEach((chapter) => {
      if (chapter.chapterContent) {
        lectureCount += chapter.chapterContent.length;
      }
    });
    return lectureCount;
  };

  // useEffect to fetch data on mount
  useEffect(() => {
    fetchAllCourses();
  }, []);

  // Values to share in context
  const value = {
    currency,
    allCourses,
    setAllCourses,
    calculateRating,
    calculateChapterTime,
    calculateCourseDuration,
    countLectures,
    isEducator,
    setIsEducator
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};
