import { useContext } from "react";
import { BlogContext } from "../Context/BlogContext";



const BlogCard = ({ blog, index }) => {
  const { user, deleteBlog } = useContext(BlogContext);

  const canDelete = user && user.name === blog.author;

  return (
    <div className="blog-card">
      {blog.image && (
        <img
          src={blog.image}
          alt={blog.title}
          className="blog-image"
        />
      )}

      <div className="blog-content">
        <h3>{blog.title}</h3>
        <p className="category">Category: {blog.category}</p>
        <p className="author">Author: {blog.author}</p>
        <p className="description">{blog.content}</p>

        {canDelete && (
          <button className="delete-btn" onClick={() => deleteBlog(index)}>Delete</button>
        )}
      </div>
    </div>
  );
};

export default BlogCard;
