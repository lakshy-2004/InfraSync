import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const ProfilePic = () => {
  const navigate = useNavigate();

  const [selectedImage, setSelectedImage] = useState(null);
  const [user, setUser] = useState({ name: "", userName: "", photo: "" });
  const [loading, setLoading] = useState(true); 
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("/api/v2/userPosts", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) throw new Error("Failed to fetch user details");

        const data = await response.json();
        setUser({
          name: data.user.name,
          userName: data.user.userName,
          photo: data.user.photo,
        });
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("Failed to load user data");
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  
  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedImage(e.target.files[0]);
    }
  };


  const handleUpload = async () => {
    if (!selectedImage) {
      toast.error("Please select an image first!");
      return;
    }

    setUploading(true); 
    try {
      
      const formData = new FormData();
      formData.append("file", selectedImage);
      formData.append("upload_preset", "InfraSync");

      const cloudRes = await fetch(
        "https://api.cloudinary.com/v1_1/dqamluk2g/image/upload",
        {
          method: "POST",
          body: formData,
        }
      );
      const cloudData = await cloudRes.json();

      if (!cloudRes.ok) {
        toast.error("Failed to upload image to Cloudinary");
        setUploading(false);
        return;
      }

      const imageUrl = cloudData.secure_url;

      
      const token = localStorage.getItem("token");
      const response = await fetch("/api/v3/photo", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ photo: imageUrl }),
      });

      const data = await response.json();
      if (!response.ok) {
        toast.error("Failed to update profile picture");
        setUploading(false);
        return;
      }

      setUser((prev) => ({ ...prev, photo: data.user.photo }));
      setSelectedImage(null);
      toast.success("Profile picture updated successfully!");
      navigate("/profile");
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong while uploading the image");
    } finally {
      setUploading(false);
    }
  };

  if (loading)
    return (
      <p className="text-center text-gray-500 min-h-screen mt-80">
        Loading user data...
      </p>
    );
  if (error)
    return (
      <p className="mt-20 text-center text-red-500">{error}</p>
    );

  return (
    <div className="flex flex-col min-h-screen items-center mt-40 px-4">
      {/* User Info */}
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">{user.name}</h2>
        <p className="text-gray-500">@{user.userName}</p>
      </div>

      {/* Image Preview */}
      <div className="w-40 h-40 mb-4 border-2 border-gray-300 rounded-full overflow-hidden flex items-center justify-center bg-gray-100 shadow-sm">
        {selectedImage ? (
          <img
            src={URL.createObjectURL(selectedImage)}
            alt="Preview"
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
        ) : user.photo ? (
          <img
            src={user.photo}
            alt="Profile"
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
        ) : (
          <p className="text-gray-400 text-center text-sm">
            No Image Selected
          </p>
        )}
      </div>

      {/* File Input */}
      <label className="cursor-pointer mb-4">
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="hidden"
        />
        <span className="bg-gray-200 px-6 py-2 rounded-lg hover:bg-gray-300 transition shadow-sm text-gray-700 font-medium">
          Choose File
        </span>
      </label>

      {/* Upload Button */}
      <button
        onClick={handleUpload}
        disabled={uploading}
        className={`bg-blue-500 text-white px-6 py-2 rounded-lg transition shadow-md font-semibold flex items-center ${
          uploading ? "cursor-not-allowed bg-blue-400" : "hover:bg-blue-600"
        }`}
      >
        {uploading && (
          <svg
            className="animate-spin h-5 w-5 mr-2 text-white"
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
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v8H4z"
            />
          </svg>
        )}
        {uploading ? "Uploading..." : "Upload"}
      </button>
    </div>
  );
};

export default ProfilePic;
