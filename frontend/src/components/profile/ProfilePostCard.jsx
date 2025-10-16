import React, { useState, useEffect } from "react";
import PostModal from "./PostModal";
import { toast } from "react-toastify";

const ProfilePostCard = ({ post, onDelete }) => {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    document.body.style.overflow = showModal ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showModal]);

  if (!post) return null;

  // Function to delete post
  const handleDelete = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(
        `/api/v2/deletePost/${post._id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!res.ok) throw new Error("Failed to delete post");

      onDelete(post._id);
      setShowModal(false); // close modal
    } catch (err) {
      console.error("Error deleting post:", err);
      // alert("Failed to delete post");
      toast.error("Failed to delete post");
    }
  };

  return (
    <>
      {/* Post Card */}
      <div
        className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 mb-6 w-full sm:w-[420px] cursor-pointer hover:scale-[1.02]"
        onClick={() => setShowModal(true)}>
        {/* Post Image */}
        <div className="bg-gray-100 w-full h-72 flex items-center justify-center overflow-hidden relative">
          <img
            src={post.photo}
            alt={post.title}
            className="max-w-full max-h-full object-contain rounded-t-xl"
          />
        </div>

        {/* Likes & Caption */}
        <div className="px-5 py-3">
          <p className="font-semibold text-gray-700 text-sm">
            {post.likes.length} likes
          </p>
          <p className="text-gray-600 text-sm mt-1 line-clamp-2">
            <span className="font-semibold mr-2 text-gray-800">
              {post.title}:
            </span>
            {post.body}
          </p>
          {/* Location */}
          {post.location && (
            <p className="text-xs text-gray-500 italic flex items-center space-x-1">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-3 h-3 inline-block"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 2C8 2 5 5 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-4-3-7-7-7z"
                />
              </svg>
              <span>{post.location}</span>
            </p>
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <PostModal
          post={post}
          onClose={() => setShowModal(false)}
          onDelete={handleDelete} // 🟢 pass delete handler
        />
      )}
    </>
  );
};

export default ProfilePostCard;
