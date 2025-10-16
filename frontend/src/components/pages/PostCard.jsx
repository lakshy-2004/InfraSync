import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom"; // ✅ import Link
import CommentsModal from "./CommentsModal";
import { toast } from "react-toastify";

const PostCard = ({ post, currentUser }) => {
  const [showComments, setShowComments] = useState(false);
  const [liked, setLiked] = useState(false);
  const [comments, setComments] = useState(post.comments || []);
  const [commentText, setCommentText] = useState("");
  const [isPostingComment, setIsPostingComment] = useState(false);

  useEffect(() => {
    document.body.style.overflow = showComments ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showComments]);
  useEffect(() => {
  if (post?.likes && currentUser?._id) {
    const isLiked = post.likes.some((userId) => userId === currentUser._id);
    setLiked(isLiked);
  }
}, []);

  if (!post) return null;

  const handleLike = async () => {
    try {
      const url = liked
        ? "/api/v2/unlike"
        : "/api/v2/like";

      const res = await fetch(url, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + localStorage.getItem("token"),
        },
        body: JSON.stringify({ postId: post._id }),
      });

      if (!res.ok) throw new Error("Failed to update like");

      const updatedPost = await res.json();
      setLiked(!liked);
      post.likes = updatedPost.likes;
    } catch (err) {
      console.error("Error updating like:", err);
    }
  };

  const handlePostComment = async () => {
    if (!commentText.trim()) return;
    setIsPostingComment(true);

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
      toast.error("Failed to post comment");
      // alert("Failed to post comment");
    } finally {
      setIsPostingComment(false);
    }
  };

  return (
    <>
      <article className="max-w-[470px] bg-gray-100 rounded-2xl shadow-sm border border-gray-200 overflow-hidden mx-auto mb-6">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-gray-100 rounded-t-xl shadow-sm">
          {/* Profile Info */}
          <Link
            to={`/profile/${post.postedBy._id}`}
            className="flex items-center space-x-3 group hover:bg-gray-100 px-2 py-1 rounded-lg transition">
            <img
              src={post.postedBy.photo || "https://i.pravatar.cc/40"}
              alt={`${post.postedBy.name} profile`}
              className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm group-hover:scale-105 transition-transform"
            />
            <div className="flex flex-col leading-tight">
              <div className="flex items-center space-x-1">
                <span className="font-semibold text-sm text-gray-800 group-hover:text-blue-600 transition">
                  {post.postedBy.name}
                </span>
                {/* Arrow to indicate navigation */}
                <svg
                  className="w-3 h-3 text-gray-400 group-hover:text-blue-600 transition"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
              <span className="text-xs text-gray-500">
                @{post.postedBy.userName}
              </span>
            </div>
          </Link>

          {/* Options Button */}
          <button className="text-gray-400 hover:text-gray-600 transition p-1 rounded-full hover:bg-gray-100">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 12h.01M12 12h.01M18 12h.01"
              />
            </svg>
          </button>
        </div>

        {/* Post Image */}
        <div className="relative bg-gray-200 flex justify-center items-center">
          <img
            src={post.photo}
            alt={post.title}
            className="object-contain max-h-[600px] w-full sm:w-[470px]"
          />
        </div>

        {/* Actions */}
        <div className="px-4 py-3">
          <div className="flex justify-between items-center mb-2">
            <div className="flex space-x-4">
              <button onClick={handleLike}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill={liked ? "red" : "none"}
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className={`w-6 h-6 ${
                    liked ? "text-red-500" : "text-gray-600"
                  }`}>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 21.364 4.318 12.682a4.5 4.5 0 010-6.364z"
                  />
                </svg>
              </button>

              <button
                onClick={() => setShowComments(true)}
                className={`p-1 rounded-full transition transform hover:scale-110 ${
                  showComments
                    ? "text-blue-500"
                    : "text-gray-600 hover:text-blue-500"
                }`}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-6 h-6">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8 10h.01M12 10h.01M16 10h.01M21 12a9 9 0 01-9 9 9.863 9.863 0 01-4-.8L3 20l.8-4A9 9 0 1112 3a9 9 0 019 9z"
                  />
                </svg>
              </button>
            </div>
          </div>

          <div className="px-1 py-1 space-y-2">
            {/* Likes */}
            <p className="font-semibold text-sm text-gray-800">
              {post.likes.length} {post.likes.length === 1 ? "like" : "likes"}
            </p>

            {/* Post Title and Body */}
            <div className="text-sm text-gray-700">
              <span className="font-semibold mr-1">{post.title}:</span>
              <span>{post.body}</span>
            </div>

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

          {comments.length > 0 && (
            <p
              className="text-gray-500 text-sm mt-1 cursor-pointer hover:underline"
              onClick={() => setShowComments(true)}>
              View all {comments.length} comments
            </p>
          )}

          <div className="flex items-center mt-3">
            <img
              src={currentUser.photo}
              alt="user"
              className="w-8 h-8 rounded-full object-cover"
            />
            <input
              type="text"
              placeholder="Add a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="flex-1 ml-3 text-sm focus:outline-none border-none bg-transparent"
            />
            <button
              onClick={handlePostComment}
              disabled={isPostingComment}
              className="text-blue-500 text-sm font-semibold disabled:opacity-50">
              {isPostingComment ? "Posting..." : "Post"}
            </button>
          </div>
        </div>
      </article>

      {showComments && (
        <CommentsModal
          post={post}
          comments={comments}
          commentText={commentText}
          isPostingComment={isPostingComment}
          onClose={() => setShowComments(false)}
          onCommentChange={setCommentText}
          onPostComment={handlePostComment}
        />
      )}
    </>
  );
};

export default PostCard;
