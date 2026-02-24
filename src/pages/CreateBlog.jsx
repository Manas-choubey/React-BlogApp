import { useContext, useEffect, useState } from "react";
import { BlogContext } from "../Context/BlogContext";
import { useNavigate } from "react-router-dom";

const CreateBlog = () => {
  const { addBlog, updateBlog, editIndex, blogs } = useContext(BlogContext);
  const navigate = useNavigate();

  const [blog, setBlog] = useState({
    title: "",
    category: "",
    image: "",
    content: "",
    author: "", 
  });

  
  useEffect(() => {
    if (editIndex !== null && blogs[editIndex]) {
      setBlog(blogs[editIndex]);
    }
  }, [editIndex, blogs]);

  const handleChange = (e) => {
    setBlog({ ...blog, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editIndex !== null) {
      updateBlog(blog);
    } else {
      addBlog(blog);
    }

    navigate("/blogs");
  };

  return (
    <div className="page-container">
      <h2>{editIndex !== null && "Edit Blog" || "Create Blog"}</h2>

      <form onSubmit={handleSubmit} className="blog-form">
        <input
          name="title"
          placeholder="Title"
          value={blog.title}
          onChange={handleChange}
          required
        />

        <input
          name="category"
          placeholder="Category"
          value={blog.category}
          onChange={handleChange}
          required
        />

        
        <input
          name="author"
          placeholder="Author Name"
          value={blog.author}
          onChange={handleChange}
          required
        />

        <input
          name="image"
          placeholder="Image URL"
          value={blog.image}
          onChange={handleChange}
        />

        <textarea
          name="content"
          placeholder="Content"
          value={blog.content}
          onChange={handleChange}
          required
        />

        <button type="submit">
          {editIndex !== null ? "Update" : "Publish"}
        </button>
      </form>
    </div>
  );
};

export default CreateBlog;
