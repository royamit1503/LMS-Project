import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Searchbar from "../../components/student/Searchbar";
import { AppContext } from "../../context/AppContext";
import CourseCard from "../../components/student/CourseCard";
import { assets } from "../../assets/assets";

function CoursesList() {
  const navigate = useNavigate();
  const { input } = useParams(); // URL से initial search value
  const { allCourses } = useContext(AppContext);

  const [searchValue, setSearchValue] = useState(input || "");
  const [filteredCourse, setFilteredCourse] = useState([]);

  // जब भी courses या search value बदले → filter apply
  useEffect(() => {
    if (allCourses && allCourses.length > 0) {
      const tempCourses = allCourses.slice();
      if (searchValue.trim() !== "") {
        setFilteredCourse(
          tempCourses.filter((item) =>
            item.courseTitle
              .toLowerCase()
              .includes(searchValue.toLowerCase())
          )
        );
      } else {
        setFilteredCourse(tempCourses);
      }
    }
  }, [allCourses, searchValue]);

  // Search handle
  const handleSearch = () => {
    if (searchValue.trim() !== "") {
      navigate(`/course-list/${searchValue}`);
    } else {
      navigate(`/course-list`);
    }
  };

  // Clear filter
  const handleClearSearch = () => {
    setSearchValue("");
    navigate("/course-list");
  };

  return (
    <div className="px-6 md:px-20 lg:px-36 py-10">
      {/* Breadcrumb & Heading */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Course List</h1>
          <p className="text-gray-600 mt-2">
            <span
              className="text-blue-600 cursor-pointer hover:underline"
              onClick={() => navigate("/")}
            >
              Home
            </span>{" "}
            / <span>Course List</span>
          </p>
        </div>

        {/* Searchbar */}
        <Searchbar
          data={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          onSearch={handleSearch}
        />
      </div>

      {/* Search tag with cross */}
      {searchValue && (
        <div className="flex items-center justify-between bg-gray-100 border border-gray-300 p-3 rounded-lg mb-6 shadow-sm">
          <p className="text-gray-700">
            Showing results for:{" "}
            <span className="font-semibold text-blue-600">
              {searchValue}
            </span>
          </p>
          <img
            src={assets.cross_icon}
            alt="Clear search"
            className="w-5 h-5 cursor-pointer hover:scale-110 transition-transform"
            onClick={handleClearSearch}
          />
        </div>
      )}

      {/* Courses Grid */}
      {filteredCourse && filteredCourse.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCourse.map((course, index) => (
            <CourseCard key={index} course={course} />
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-center mt-10">
          No courses found for "{searchValue}"
        </p>
      )}
    </div>
  );
}

export default CoursesList;
