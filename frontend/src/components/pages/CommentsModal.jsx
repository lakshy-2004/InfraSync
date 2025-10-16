import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

const CommentsModal = ({
  post,
  commentText,
  isPostingComment,
  onClose,
  onCommentChange,
}) => {
  const [comments, setComments] = useState([]);
  const [isPosting, setIsPosting] = useState(false);

  // Fetch all comments when modal opens or post changes
  useEffect(() => {
    const fetchComments = async () => {
      try {
        const res = await fetch(`/api/v2/getComments/${post._id}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        });

        if (!res.ok) throw new Error("Failed to fetch comments");

        const data = await res.json();
        setComments(data.comments); 
      } catch (err) {
        console.error("Error fetching comments:", err);
      }
    };

    fetchComments();
  }, [post._id]);

  // Handle posting a new comment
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
      onCommentChange(""); 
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
    <div className="bg-white rounded-2xl w-[90%] sm:w-[850px] h-[80vh] flex overflow-hidden shadow-xl relative">
      
      {/* Left side: Post image */}
      <div className="flex-1 bg-gray-100 flex items-center justify-center p-2">
        <img
          src={post.photo}
          alt={post.title}
          className="object-contain max-h-full rounded-lg shadow-md"
        />
      </div>

      {/* Right side: Comments */}
      <div className="w-[350px] flex flex-col relative bg-white">
        {/* Close button */}
        <button
          className="absolute right-3 top-2 text-2xl text-gray-600 hover:text-gray-900 transition"
          onClick={onClose}
        >
          &times;
        </button>

        {/* Comments list */}
        <div className="p-4 flex-1 overflow-y-auto">
          <h2 className="font-semibold text-lg mb-3 border-b pb-2">Comments</h2>
          <div className="space-y-3">
            {comments.length > 0 ? (
              comments.map((c) => (
                <div key={c._id} className="text-sm flex items-start space-x-2">
                  <span className="font-semibold text-gray-800">{c.postedBy?.userName || "Unknown User"}:</span>
                  <span className="text-gray-700">{c.comment}</span>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500">No comments yet.</p>
            )}
          </div>
        </div>

        {/* Add comment input */}
        <div className="border-t p-3 flex items-center space-x-2">
          <input
            type="text"
            placeholder="Add a comment..."
            value={commentText}
            onChange={(e) => onCommentChange(e.target.value)}
            className="flex-1 text-sm focus:outline-none border border-gray-300 rounded-full px-3 py-1 shadow-sm focus:ring-1 focus:ring-blue-400 bg-gray-50"
          />
          <button
            onClick={handlePostComment}
            disabled={isPosting}
            className="text-white bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded-full text-sm font-semibold disabled:opacity-50 transition"
          >
            {isPosting ? "Posting..." : "Post"}
          </button>
        </div>
      </div>
    </div>
  </div>
);

};

export default CommentsModal;
