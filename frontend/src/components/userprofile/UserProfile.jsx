import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import UserProfileCard from "./UserProfileCard";
import { toast } from "react-toastify";

const UserProfile = () => {
  const { userId } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch(
          `/api/v3/user/${userId}`, 
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch user profile");
        }

        const data = await response.json();
        setUser(data.user);
        setPosts(data.posts);
        setLoading(false);
      } catch (err) {
        
        console.error("Error fetching user profile:", err);
        setError("Failed to load user profile");
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, [userId]);

  if (loading) return <p className="mt-80 text-center min-h-screen">Loading profile...</p>;
  if (error) return <p className="mt-80 text-center text-red-500 min-h-screen">{error}</p>;

  return (
    <div className="flex flex-col items-center mt-20 px-4">
      {/* Profile Picture */}
      <img
        src={user?.photo || "https://i.pravatar.cc/150?img=8"}
        alt="Profile"
        className="w-28 h-28 rounded-full object-cover border-2 border-gray-300"
      />

      {/* Name and Username */}
      <h1 className="text-2xl font-bold mt-4">{user?.name}</h1>
      <p className="text-gray-500">@{user?.userName}</p>

      {/* Posts Grid */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl w-full">
        {posts.length === 0 ? (
          <p className="text-center col-span-full">No posts found</p>
        ) : (
          posts.map((post) => (
            <div className="flex justify-center" key={post._id}>
              <UserProfileCard
                post={post}
                className="w-64 sm:w-56 md:w-60 lg:w-64"
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default UserProfile;
