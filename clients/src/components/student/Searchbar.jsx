import React, { useState, useEffect } from "react";
import { assets } from "../../assets/assets";
import { useNavigate } from "react-router-dom";

const Searchbar = ({ data = "", onSearch, onChange }) => {
  const navigate = useNavigate();
  const [input, setInput] = useState(data);

  // अगर props.data change हो तो local state भी update हो
  useEffect(() => {
    setInput(data);
  }, [data]);

  const onSearchHandler = (e) => {
    e.preventDefault();
    if (input.trim() === "") return; // खाली search से बचने के लिए
    if (onSearch) {
      onSearch(input);
    } else {
      navigate(`/course-list/${input}`);
    }
  };

  const handleChange = (e) => {
    setInput(e.target.value);
    if (onChange) onChange(e); // parent को change event पास करना
  };

  return (
    <form
      onSubmit={onSearchHandler}
      className="max-w-xl w-full md:h-14 h-12 flex items-center bg-white border border-gray-300 rounded-full overflow-hidden shadow-sm"
    >
      <div className="flex items-center px-4">
        <img
          src={assets.search_icon}
          alt="search_icon"
          className="w-5 h-5 opacity-60"
        />
      </div>

      <input
        onChange={handleChange}
        value={input}
        type="text"
        placeholder="Search for courses"
        className="flex-grow h-full px-3 text-gray-700 placeholder-gray-400 outline-none"
      />

      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium md:px-6 px-4 md:py-2 py-1 rounded-full transition-all duration-200 mr-2"
      >
        Search
      </button>
    </form>
  );
};

export default Searchbar;
