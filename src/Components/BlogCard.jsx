import { useContext, useState } from "react";
import { BlogContext } from "../Context/BlogContext";
import { useNavigate } from "react-router-dom";

const BlogCard = ({ blog, index }) => {
  const {
    deleteBlog,
    setEditIndex,
    user,
    toggleLike,
    addComment,
  } = useContext(BlogContext);

  const navigate = useNavigate();
  const [commentText, setCommentText] = useState("");
  

  const handleEdit = () => {
    setEditIndex(index);
    navigate("/create");
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure?")) {
      deleteBlog(index);
    }
  };

  const handleLike = () => {
    toggleLike(index);
  };

  const handleComment = () => {
    addComment(index, commentText);
    setCommentText("");
  };

  return (
    <div className="blog-card">
      {blog.image && (
        <img src={blog.image} alt={blog.title} className="blog-image" />
      )}

      <div className="blog-content">
        <h3>{blog.title}</h3>
        <p>Category: {blog.category}</p>
        <p>Author: {blog.author}</p>
        <p>{blog.content}</p>

       
        <div>
          ❤️ {blog.likes?.length || 0}
          {user && <button onClick={handleLike}>Like</button>}
        </div>

  
        <div>
          💬 {blog.comments?.length || 0}
        </div>

        {blog.comments?.map((c, i) => (
          <p key={i}>
            <b>{c.user}:</b> {c.text}
          </p>
        ))}

        {user && (
          <>
            <input
              type="text"
              placeholder="Write comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
            <button onClick={handleComment}>Comment</button>
          </>
        )}

        {user && user.name === blog.author && (
          <>
            <button onClick={handleEdit}>Edit</button>
            <button onClick={handleDelete}>Delete</button>
          </>
        )}
      </div>
    </div>
  );
};

export default BlogCard;