import React,{useContext} from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { assets } from '../../assets/assets';
import { useClerk, UserButton, useUser } from '@clerk/clerk-react';
import { AppContext } from '../../context/AppContext';

const Navbar = () => {
  const navigate = useNavigate();
  const {isEducator} = useContext(AppContext);
  const location = useLocation();
  const isCourseListPage = location.pathname.includes('/course-list');

  const { openSignIn } = useClerk();
  const { user } = useUser();

  return (
    <div className={`flex justify-between items-center px-4 sm:px-10 md:px-14 lg:px-36 border-b border-gray-500 py-4 ${isCourseListPage ? 'bg-white' : 'bg-cyan-100/70'}`}>
      <img onClick={() => navigate('/')} src={assets.logo} alt="Logo" className="w-28 lg:w-32 cursor-pointer" />

      {/* Desktop Navbar */}
      <div className="hidden md:flex items-center gap-5 text-gray-600">
        <div className="flex items-center gap-5">
          {user && (
            <>
              <button onClick={() => {navigate('/educator')}} className="hover:text-blue-600">{isEducator ? 'Educator Dashboard' : 'Become Educator'}</button>
              <Link to="/my-enrollments" className="hover:text-blue-600">My Enrollments</Link>
            </>
          )}
        </div>

        {user ? (
          <UserButton />
        ) : (
          <button
            onClick={() =>
              openSignIn({ redirectUrl: '/', appearance: { elements: { card: "bg-white" } } })
            }
            className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700"
          >
            Create Account
          </button>
        )}
      </div>

      {/* Mobile Navbar */}
      <div className="md:hidden flex items-center gap-2 sm:gap-5 text-gray-600 text-xs max-sm:text-[10px]">
        <div className="flex items-center gap-1 sm:gap-2">
          {user && (
            <>
              <button onClick={() => {navigate('/educator')}} className="hover:text-blue-600">{isEducator ? 'Educator Dashboard' : 'Become Educator'}</button>
              <Link to="/my-enrollments" className="hover:text-blue-600">My Enrollments</Link>
            </>
          )}
        </div>

        {user ? (
          <UserButton />
        ) : (
          <button onClick={() => openSignIn()}>
            <img src={assets.user_icon} alt="User Icon" className="w-6 h-6" />
          </button>
        )}
      </div>
    </div>
  );
};

export default Navbar;
