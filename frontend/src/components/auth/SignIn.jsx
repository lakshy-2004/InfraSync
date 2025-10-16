import React, { useState,useContext } from "react";
import { Link, useNavigate } from "react-router-dom";

import { LoginContext } from "../../context/LoginContex";

const SignIn = () => {
  const {setUserLogin}= useContext(LoginContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setMessage({ type: "", text: "" }); 
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    
    if (!formData.email || !formData.password) {
      setMessage({ type: "error", text: "Please fill all the fields." });
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/v1/signin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        // save token in localStorage
        localStorage.setItem("token", data.token);
        setMessage({ type: "success", text: "Signed in successfully! Redirecting..." });
        setUserLogin(true);
        setTimeout(() => navigate("/"), 1000);
      } else {
        setMessage({ type: "error", text: data.error || "Signin failed." });
      }
    } catch (err) {
      console.error("Signin error:", err);
      setMessage({ type: "error", text: "Server error, please try again later." });
    } finally {
      setLoading(false);
    }
  };

  return (
  <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-100 px-4">
    <div className="bg-white/60 backdrop-blur-lg shadow-2xl rounded-3xl p-10 w-full max-w-md border border-white/30">
      <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-8 tracking-tight">
        Sign In
      </h2>

      {/* Message Display */}
      {message.text && (
        <p
          className={`text-center mb-6 font-medium px-4 py-2 rounded-lg ${
            message.type === "error"
              ? "text-red-700 bg-red-100/80"
              : "text-green-700 bg-green-100/80"
          }`}
        >
          {message.text}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Email */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-sm transition duration-300 placeholder-gray-400 bg-white/80"
            required
          />
        </div>

        {/* Password */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-sm transition duration-300 placeholder-gray-400 bg-white/80"
            required
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3 rounded-xl font-bold text-white shadow-lg transition-all duration-300 transform ${
            loading
              ? "bg-purple-300 cursor-not-allowed"
              : "bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 hover:scale-105 hover:shadow-xl"
          }`}
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>

      <p className="text-center text-gray-700 mt-6">
        Don't have an account?{" "}
        <Link
          to="/signup"
          className="text-purple-600 font-semibold hover:underline hover:text-purple-700"
        >
          Sign Up
        </Link>
      </p>
    </div>
  </div>
);

};

export default SignIn;
