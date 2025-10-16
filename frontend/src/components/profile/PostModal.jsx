import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const PostModal = ({ post, onClose, onDeletePost }) => {
  const navigate = useNavigate();

  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");
  const [isPosting, setIsPosting] = useState(false);

  useEffect(() => {
    const fetchComments = async () => {
      try {
        const res = await fetch(
          `/api/v2/getComments/${post._id}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + localStorage.getItem("token"),
            },
          }
        );

        if (!res.ok) throw new Error("Failed to fetch comments");

        const data = await res.json();
        setComments(data.comments || []);
      } catch (err) {
        console.error("Error fetching comments:", err);
      }
    };

    fetchComments();
  }, [post._id]);

  // Handle posting a comment
  const handlePostComment = async () => {
    if (!commentText.trim()) return;
    setIsPosting(true);

    try {
      const res = await fetch(`/api/v2/comment`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + localStorage.getItem("token"),
        },
        body: JSON.stringify({
          postId: post._id,
          comment: commentText,
        }),
      });

      if (!res.ok) throw new Error("Failed to post comment");

      const updatedPost = await res.json();
      setComments(updatedPost.comments);
      setCommentText("");
    } catch (err) {
      console.error(err);
      // alert("Failed to post comment");
      toast.error("Failed to post comment");
    } finally {
      setIsPosting(false);
    }
  };

  // Delete post handler
  const handleDeletePost = async () => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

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

      const data = await res.json();

      if (!res.ok) {
        toast.error("Failed to delete post");
        // alert(data.error || "Failed to delete post");
        return;
      }
      
      toast.success("Post deleted successfully!");
      // alert("Post deleted successfully!");
      onDeletePost && onDeletePost(post._id); 
      onClose(); 
      navigate('/');
    } catch (err) {
      console.error("Error deleting post:", err);
      toast.error("Something went wrong while deleting the post");
      // alert("Something went wrong while deleting the post");
    }
  };

  return (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md">
    <div className="bg-white rounded-2xl w-[95%] sm:w-[950px] h-[85vh] flex shadow-2xl overflow-hidden relative">
      {/* Left: Post Image */}
      <div className="flex-1 bg-gray-200 flex items-center justify-center">
        <img
          src={post.photo}
          alt={post.title}
          className="object-contain max-h-full w-full transition-transform duration-300 hover:scale-105"
        />
      </div>

      {/* Right: Post Details */}
      <div className="w-[380px] flex flex-col relative bg-gradient-to-b from-gray-50 to-gray-100">
        {/* Close & Delete Buttons */}
        <div className="absolute top-2 right-3 flex space-x-3">
          <button
            className="text-3xl text-gray-500 hover:text-black transition"
            onClick={onClose}
          >
            &times;
          </button>
          <button
            onClick={handleDeletePost}
            title="Delete Post"
            className="p-1 rounded hover:bg-red-100 transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-red-600 hover:text-red-800 transition"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14H6L5 6" />
              <path d="M10 11v6" />
              <path d="M14 11v6" />
              <path d="M9 6V4h6v2" />
            </svg>
          </button>
        </div>

        {/* Post Info */}
        <div className="p-4 border-b">
          <div className="flex items-center space-x-3">
            <img
              src={post.postedBy.photo || "https://i.pravatar.cc/40"}
              alt={`${post.postedBy.name} profile`}
              className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm transition-transform hover:scale-105"
            />
            <div className="flex flex-col leading-tight">
              <span className="font-semibold text-sm text-gray-800">{post.postedBy.name}</span>
              <span className="text-xs text-gray-500">@{post.postedBy.userName}</span>
            </div>
          </div>
          <p className="text-sm text-gray-600 mt-2">{post.caption}</p>
        </div>

        {/* Comments */}
        <div className="p-4 flex-1 overflow-y-auto space-y-3">
          {comments.length > 0 ? (
            comments.map((c) => (
              <div key={c._id} className="text-sm">
                <span className="font-semibold mr-2 text-gray-800">{c.postedBy?.userName || "User"}</span>
                <span className="text-gray-700">{c.comment}</span>
              </div>
            ))
          ) : (
            <p className="text-gray-400 text-sm italic">No comments yet.</p>
          )}
        </div>

        {/* Add Comment */}
        <div className="border-t bg-white p-3 flex items-center space-x-2">
          <input
            type="text"
            placeholder="Add a comment..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            className="flex-1 text-sm bg-gray-100 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={handlePostComment}
            disabled={isPosting}
            className="text-white bg-blue-600 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 disabled:opacity-50 transition"
          >
            {isPosting ? "Posting..." : "Post"}
          </button>
        </div>
      </div>
    </div>
  </div>
);

};

export default PostModal;
