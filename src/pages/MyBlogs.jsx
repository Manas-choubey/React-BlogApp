import { useContext } from "react";
import { BlogContext } from "../Context/BlogContext";
import BlogCard from "../Components/Blogcard";

const MyBlogs = () => {
  const { myBlogs } = useContext(BlogContext);

  return (
    <div className="page-container">
      <h2>My Blogs</h2>

      {myBlogs.length === 0 && <p>You have not created any blogs</p>}

      {myBlogs.map((blog, index) => (
        <BlogCard key={index} blog={blog} index={index} />
      ))}
    </div>
  );
};

export default MyBlogs;
