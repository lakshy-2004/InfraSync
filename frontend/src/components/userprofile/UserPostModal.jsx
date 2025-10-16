import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

const UserPostModal = ({ post, onClose }) => {
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");
  const [isPosting, setIsPosting] = useState(false);

  
  useEffect(() => {
    // console.log(post);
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
        toast.error("Error fetching comments");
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
      toast.error("Failed to post comment");
      // alert("Failed to post comment");
    } finally {
      setIsPosting(false);
    }
  };

  return (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
    <div className="bg-white rounded-2xl w-[95%] sm:w-[950px] h-[85vh] flex shadow-2xl overflow-hidden relative">
      
      {/* Left: Post Image */}
      <div className="flex-1 bg-gray-200 flex items-center justify-center">
        <img
          src={post.photo}
          alt={post.title}
          className="object-contain max-h-full w-full"
        />
      </div>

      {/* Right: Post Details */}
      <div className="w-[380px] flex flex-col relative bg-gray-50">
        
        {/* Close Button */}
        <button
          className="absolute right-3 top-3 text-3xl text-gray-500 hover:text-gray-800 transition"
          onClick={onClose}
        >
          &times;
        </button>

        {/* Post Info */}
        <div className="p-4 border-b">
          <div className="flex items-center space-x-3 mb-2">
            <img
              src={post.postedBy.photo || "https://i.pravatar.cc/40"}
              alt={`${post.postedBy.name} profile`}
              className="w-10 h-10 rounded-full object-cover border border-gray-200"
            />
            <div className="flex flex-col leading-tight">
              <span className="font-semibold text-sm text-gray-800">{post.postedBy.name}</span>
              <span className="text-xs text-gray-500">@{post.postedBy.userName}</span>
            </div>
          </div>
          <p className="text-sm text-gray-700 mt-1">{post.caption}</p>
        </div>

        {/* Comments */}
        <div className="p-4 flex-1 overflow-y-auto space-y-3">
          {comments.length > 0 ? (
            comments.map((c) => (
              <div key={c._id} className="text-sm">
                <span className="font-semibold mr-2 text-gray-800">
                  {c.postedBy?.userName || "User"}
                </span>
                <span className="text-gray-700">{c.comment}</span>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-sm italic">No comments yet.</p>
          )}
        </div>

        {/* Add Comment */}
        <div className="border-t bg-white p-3 flex items-center space-x-2">
          <input
            type="text"
            placeholder="Add a comment..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            className="flex-1 text-sm bg-gray-100 border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={handlePostComment}
            disabled={isPosting}
            className="text-white bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg text-sm font-semibold disabled:opacity-50 transition"
          >
            {isPosting ? "Posting..." : "Post"}
          </button>
        </div>

      </div>
    </div>
  </div>
);

};

export default UserPostModal;
