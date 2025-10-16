import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const SignUp = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    userName: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState({ type: "", text: "" }); 

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setMessage({ type: "", text: "" }); 
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    
    if (formData.userName.length < 3 || /\s/.test(formData.userName)) {
      setMessage({
        type: "error",
        text: "Username must be at least 3 characters long and cannot contain spaces.",
      });
      return; 
    }

    
    if (formData.password.length < 8) {
      setMessage({
        type: "error",
        text: "Password must be at least 8 characters long.",
      });
      return; 
    }

    try {
      const response = await fetch("/api/v1/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({
          type: "success",
          text: "Signup successful! Redirecting...",
        });
        setTimeout(() => navigate("/signin"), 1500);
      } else {
        setMessage({
          type: "error",
          text: data.error || "Signup failed. Try again.",
        });
      }
    } catch (error) {
      console.error("Signup error:", error);
      setMessage({
        type: "error",
        text: "Server error, please try again later.",
      });
    }
  };

  return (
  <div className="flex mt-5 justify-center items-center min-h-screen bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-100 px-4 py-6">
    <div className="bg-white/70 backdrop-blur-md shadow-2xl rounded-2xl p-6 sm:p-8 w-full max-w-sm sm:max-w-md border border-white/30">
      <h2 className="text-3xl sm:text-4xl font-extrabold text-center text-gray-800 mb-6 sm:mb-8 tracking-tight">
        Create Account
      </h2>

      {/* Message Display */}
      {message.text && (
        <p
          className={`text-center mb-4 sm:mb-6 font-medium px-3 py-2 rounded-lg text-sm sm:text-base ${
            message.type === "error"
              ? "text-red-700 bg-red-100/80"
              : "text-green-700 bg-green-100/80"
          }`}
        >
          {message.text}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
        {/* Name */}
        <div>
          <label className="block text-gray-700 font-medium mb-1 sm:mb-2 text-sm sm:text-base">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Full name"
            className="w-full px-4 sm:px-5 py-2.5 sm:py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-sm bg-white/80 text-sm sm:text-base"
            required
          />
        </div>

        {/* Username */}
        <div>
          <label className="block text-gray-700 font-medium mb-1 sm:mb-2 text-sm sm:text-base">Username</label>
          <input
            type="text"
            name="userName"
            value={formData.userName}
            onChange={handleChange}
            placeholder="Username"
            className="w-full px-4 sm:px-5 py-2.5 sm:py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-sm bg-white/80 text-sm sm:text-base"
            required
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-gray-700 font-medium mb-1 sm:mb-2 text-sm sm:text-base">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full px-4 sm:px-5 py-2.5 sm:py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-sm bg-white/80 text-sm sm:text-base"
            required
          />
        </div>

        {/* Password */}
        <div>
          <label className="block text-gray-700 font-medium mb-1 sm:mb-2 text-sm sm:text-base">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password"
            className="w-full px-4 sm:px-5 py-2.5 sm:py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-sm bg-white/80 text-sm sm:text-base"
            required
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full py-2.5 sm:py-3 rounded-xl font-bold text-white shadow-lg transition-transform duration-200 transform bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 hover:scale-105 hover:shadow-xl text-sm sm:text-base"
        >
          Sign Up
        </button>
      </form>

      <p className="text-center text-gray-700 mt-4 sm:mt-5 text-sm sm:text-base">
        Already have an account?{" "}
        <Link
          to="/signin"
          className="text-purple-600 font-semibold hover:underline hover:text-purple-700"
        >
          Sign In
        </Link>
      </p>
    </div>
  </div>
);

};

export default SignUp;
