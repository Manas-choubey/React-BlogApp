import { useContext } from "react";
import { BlogContext } from "../Context/BlogContext";
import BlogCard from "./BlogCard";

const AllBlogs = () => {
  const { blogs } = useContext(BlogContext);

  return (
    <div>
      {blogs.length === 0 && (
        <p>No blogs available</p>
      ) || (
        blogs.map((blog, index) => (
          <BlogCard key={index} blog={blog} index={index} />
        ))
      )}
    </div>
  );
};

export default AllBlogs;