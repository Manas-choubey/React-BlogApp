import { useContext } from "react";
import { BlogContext } from "../Context/BlogContext";
import BlogCard from "../Components/Blogcard";

const Blogs = () => {
  const { blogs } = useContext(BlogContext);

  return (
    <div className="page-container">
      <h2>All Blogs</h2>

      {blogs.length === 0 && <p>No blogs found</p>}

      {blogs.map((blog, index) => (
        <BlogCard key={index} blog={blog} index={index} />
      ))}
    </div>
  );
};

export default Blogs;
