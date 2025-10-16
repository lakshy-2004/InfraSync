import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ProfilePostCard from "./ProfilePostCard";
import { toast } from "react-toastify";

const Profile = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null); 
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch(
          "/api/v2/userPosts",
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch profile data");
        }

        const data = await response.json();
        setUser(data.user);
        setPosts(data.posts);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching profile data:", err);
        setError("Failed to load profile data");
        setLoading(false);
      }
    };

    fetchProfileData();
  }, []);

  // Callback to remove a post after deletion
  const handleDeletePost = (deletedPostId) => {
    setPosts(posts.filter((post) => post._id !== deletedPostId));
  };

  if (loading) return <p className="mt-90 text-center min-h-screen">Loading profile...</p>;
  if (error) return <p className="mt-90 text-center text-red-500 min-h-screen">{error}</p>;

  return (
    <div className="flex flex-col min-h-screen items-center mt-20 px-4">
      {/* Profile Picture */}
    <div className="relative">
      <img
        src={user?.photo || "https://i.pravatar.cc/150?img=8"}
        alt="Profile"
        className="w-28 h-28 rounded-full object-cover border-4 border-white shadow-lg"
      />
      {/* Optional: small edit icon over the picture */}
      <button
        className="absolute bottom-0 right-0 bg-blue-500 text-white p-1 rounded-full shadow-md hover:bg-blue-600 transition"
        onClick={() => navigate("/profile-pic")}
      >
        ✎
      </button>
    </div>

    {/* Name and Username */}
    <h1 className="text-2xl font-bold mt-4 text-gray-800">{user?.name}</h1>
    <p className="text-gray-500 mb-4">@{user?.userName}</p>

      {/* Posts Grid */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl w-full">
        {posts.length === 0 ? (
          <p className="text-center col-span-full">No posts found</p>
        ) : (
          posts.map((post) => (
            <div className="flex justify-center" key={post._id}>
              <ProfilePostCard
                post={post}
                onDelete={handleDeletePost} 
                className="w-64 sm:w-56 md:w-60 lg:w-64"
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Profile;
