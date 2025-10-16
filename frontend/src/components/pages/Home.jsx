import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import PostCard from "./PostCard";

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      const token = localStorage.getItem("token");

      // If no token → user not signed in
      if (!token) {
        setIsAuthenticated(false);
        setLoading(false);
        return;
      }

      try {
        // Fetch all posts
        const postsRes = await fetch("/api/v2/allposts", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        if (!postsRes.ok) throw new Error("Failed to fetch posts");
        const postsData = await postsRes.json();

        // Fetch current logged-in user info
        const userRes = await fetch("/api/v3/me", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        if (!userRes.ok) throw new Error("Failed to fetch user info");
        const userData = await userRes.json();

        if (isMounted) {
          setPosts(postsData.posts || []);
          setCurrentUser(userData.user || null);
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Something went wrong");
          setLoading(false);
        }
      }
    };

    fetchData();
    return () => {
      isMounted = false;
    };
  }, []);

  // Loading state
  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-gray-600">Loading posts...</p>
      </div>
    );

  // Not signed in
  if (!isAuthenticated)
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <p className="text-gray-700 text-lg font-medium">
          Please <span className="text-blue-600 font-semibold">sign in</span> first.
        </p>
      </div>
    );

  // Error
  if (error) {
    toast.error(error);
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-red-500">Error: {error}</p>
      </div>
    );
  }

  // Normal posts view
  return (
    <div className=" mt-16 min-h-screen flex justify-center">
      <div className="flex flex-col items-center w-full max-w-[650px] p-4 sm:p-6">
        {posts.length === 0 ? (
          <p className="text-gray-600 mt-10">No posts found</p>
        ) : (
          posts.map((post) => (
            <PostCard
              key={post._id || post.id}
              post={post}
              currentUser={currentUser}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Home;
