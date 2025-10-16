import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const CreatePost = () => {
  const navigate = useNavigate();

  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedImageFile, setSelectedImageFile] = useState(null);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false); 

  
  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedImage(URL.createObjectURL(e.target.files[0]));
      setSelectedImageFile(e.target.files[0]);
    }
  };


  const handlePost = async () => {
    if (!selectedImageFile || !title || !body || !location) {
      toast.error("Please fill all fields, select an image, and add location!");
      return;
    }

    setLoading(true); 

    try {
      
      const data = new FormData();
      data.append("file", selectedImageFile);
      data.append("upload_preset", "InfraSync");

      const res = await fetch("https://api.cloudinary.com/v1_1/dqamluk2g/image/upload", {
        method: "POST",
        body: data,
      });

      const uploadedData = await res.json();

     
      const postData = {
        title,
        body,
        location,
        photo: uploadedData.secure_url,
      };

     
      const backendRes = await fetch("/api/v2/createPost", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + localStorage.getItem("token"),
        },
        body: JSON.stringify(postData),
      });

      const backendData = await backendRes.json();

      if (backendRes.ok) {
        toast.success("Post successfully created!");
        navigate("/");
      } else {
        toast.error("Failed to create post: " + backendData.error);
      }
    } catch (err) {
      toast.error("Failed to create post. Try again!");
    } finally {
      setLoading(false); 
    }
  };

  return (
  <div className="max-w-md mx-auto mt-25 min-h-screen px-4">
    {/* Image Preview */}
    <div className="w-full h-64 mb-4 border-2 border-gray-200 rounded-xl flex items-center justify-center bg-gray-50 overflow-hidden shadow-md">
      {selectedImage ? (
        <img
          src={selectedImage}
          alt="Preview"
          className="max-w-full max-h-full object-contain transition-transform duration-200 hover:scale-105"
        />
      ) : (
        <p className="text-gray-400 text-center">No Image Selected</p>
      )}
    </div>

    {/* Choose Image */}
    <label className="cursor-pointer mb-4 block text-center">
      <input
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        className="hidden"
      />
      <span className="bg-blue-100 px-6 py-2 rounded-full hover:bg-blue-200 transition text-blue-700 font-medium shadow-sm">
        Choose Image
      </span>
    </label>

    {/* Title */}
    <input
      type="text"
      placeholder="Title"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
      className="w-full mb-3 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
    />

    {/* Body */}
    <textarea
      placeholder="Write something..."
      value={body}
      onChange={(e) => setBody(e.target.value)}
      className="w-full mb-3 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm resize-none"
      rows={4}
    />

    {/* Location */}
    <input
      type="text"
      placeholder="Location"
      value={location}
      onChange={(e) => setLocation(e.target.value)}
      className="w-full mb-4 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
    />

    {/* Post Button */}
    <button
      onClick={handlePost}
      disabled={loading}
      className={`w-full py-2 rounded-xl transition text-white font-semibold shadow-md ${
        loading
          ? "bg-blue-400 cursor-not-allowed"
          : "bg-blue-600 hover:bg-blue-700"
      }`}
    >
      {loading ? (
        <div className="flex justify-center items-center space-x-2">
          <svg
            className="animate-spin h-5 w-5 text-white"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v8H4z"
            ></path>
          </svg>
          <span>Posting...</span>
        </div>
      ) : (
        "Post"
      )}
    </button>
  </div>
);

};

export default CreatePost;
