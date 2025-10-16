import React, { useState, useEffect, useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../../img/logo.png";
import { LoginContext } from "../../context/LoginContex";

const Navbar = ({ login }) => {
  const { setmodalOpen } = useContext(LoginContext);
  const [open, setOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const location = useLocation(); 
  const isLoggedIn = !!localStorage.getItem("token") || login;

  // Scroll hide/show effect
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const isActive = (path) => location.pathname === path;

  return (
  <nav
    className={`fixed w-full top-0 left-0 z-50 backdrop-blur-md bg-white/80 dark:bg-gray-900/80 shadow-lg transition-transform duration-300 ${
      showNavbar ? "translate-y-0" : "-translate-y-full"
    }`}
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
      {/* Logo */}
      <div className="flex items-center space-x-2">
        <img src={logo} alt="logo" className="w-10 h-10 rounded-full shadow-sm" />
        <Link
          to="/"
          className="text-xl font-bold text-gray-800 dark:text-gray-100 hover:text-purple-600 transition-colors duration-300"
        >
          InfraSync
        </Link>
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center space-x-6">
        {!isLoggedIn && (
          <>
            <Link
              to="/signup"
              className="px-3 py-1 rounded-lg text-gray-700 dark:text-gray-200 hover:text-purple-600 hover:bg-white/30 transition duration-300"
            >
              Sign Up
            </Link>
            <Link
              to="/signin"
              className="px-3 py-1 rounded-lg text-gray-700 dark:text-gray-200 hover:text-purple-600 hover:bg-white/30 transition duration-300"
            >
              Sign In
            </Link>
          </>
        )}

        {isLoggedIn && (
          <>
            <Link
              to="/"
              className={`px-3 py-1 rounded-lg transition duration-300 ${
                isActive("/") ? "text-purple-600 font-semibold" : "text-gray-700 dark:text-gray-200 hover:text-purple-500"
              }`}
            >
              Home
            </Link>

            <Link
              to="/createpost"
              className={`px-3 py-1 rounded-lg transition duration-300 ${
                isActive("/createpost") ? "text-purple-600 font-semibold" : "text-gray-700 dark:text-gray-200 hover:text-purple-500"
              }`}
            >
              CreatePost
            </Link>

            <Link
              to="/profile"
              className={`px-3 py-1 rounded-lg transition duration-300 ${
                isActive("/profile") ? "text-purple-600 font-semibold" : "text-gray-700 dark:text-gray-200 hover:text-purple-500"
              }`}
            >
              Profile
            </Link>

            <button
              onClick={() => setmodalOpen(true)}
              className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition transform hover:scale-105 active:scale-95 shadow-md"
            >
              Logout
            </button>
          </>
        )}
      </div>

      {/* Mobile Menu Button */}
      <div className="md:hidden">
        <button
          onClick={() => setOpen(!open)}
          className="text-gray-800 dark:text-gray-100 text-2xl"
        >
          {open ? "✖" : "☰"}
        </button>
      </div>
    </div>

    {/* Mobile Menu */}
    {open && (
      <div className="md:hidden backdrop-blur-md bg-white/80 dark:bg-gray-900/80 border-t border-gray-200 dark:border-gray-700 flex flex-col px-4 py-3 space-y-3 rounded-b-xl shadow-lg">
        {!isLoggedIn && (
          <>
            <Link
              to="/signup"
              className="px-3 py-2 rounded-lg text-gray-700 dark:text-gray-200 hover:text-purple-600 hover:bg-white/30 transition duration-300"
            >
              Sign Up
            </Link>
            <Link
              to="/signin"
              className="px-3 py-2 rounded-lg text-gray-700 dark:text-gray-200 hover:text-purple-600 hover:bg-white/30 transition duration-300"
            >
              Sign In
            </Link>
          </>
        )}

        {isLoggedIn && (
          <>
            <Link
              to="/"
              className={`px-3 py-2 rounded-lg transition duration-300 ${
                isActive("/") ? "text-purple-600 font-semibold" : "text-gray-700 dark:text-gray-200 hover:text-purple-500"
              }`}
            >
              Home
            </Link>

            <Link
              to="/createpost"
              className={`px-3 py-2 rounded-lg transition duration-300 ${
                isActive("/createpost") ? "text-purple-600 font-semibold" : "text-gray-700 dark:text-gray-200 hover:text-purple-500"
              }`}
            >
              CreatePost
            </Link>

            <Link
              to="/profile"
              className={`px-3 py-2 rounded-lg transition duration-300 ${
                isActive("/profile") ? "text-purple-600 font-semibold" : "text-gray-700 dark:text-gray-200 hover:text-purple-500"
              }`}
            >
              Profile
            </Link>

            <button
              onClick={() => setmodalOpen(true)}
              className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition transform hover:scale-105 active:scale-95 shadow-md"
            >
              Logout
            </button>
          </>
        )}
      </div>
    )}
  </nav>
);

};

export default Navbar;
