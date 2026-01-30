import { useContext, useState } from "react";
import { BlogContext } from "../Context/BlogContext";
import { useNavigate } from "react-router-dom";

const CreateBlog = () => {
  const { addBlog, user } = useContext(BlogContext);
  const navigate = useNavigate();

  const [blog, setBlog] = useState({
    title: "",
    category: "",
    image: "",
    content: "",
    author: user.name,
  });

  const handleChange = (e) => {
    setBlog({ ...blog, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addBlog(blog);
    navigate("/blogs");
  };

  return (
    <div className="page-container">
      <h2>Create Blog</h2>

      <form onSubmit={handleSubmit} className="blog-form">
        <input name="title" placeholder="Title" onChange={handleChange} required />
        <input name="category" placeholder="Category" onChange={handleChange} required />
        <input name="image" placeholder="Image URL" onChange={handleChange} />
        <textarea name="content" placeholder="Content" onChange={handleChange} required />
        <button type="submit">Publish</button>
      </form>
    </div>
  );
};

export default CreateBlog;
