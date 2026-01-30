import { createContext, useEffect, useState } from "react";

export const BlogContext = createContext();

export const BlogProvider = ({ children }) => {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  const [blogs, setBlogs] = useState(
    JSON.parse(localStorage.getItem("blogs")) || []
  );

  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem("blogs", JSON.stringify(blogs));
  }, [blogs]);

  const login = (email, password) => {
    if (email === "manas@gmail.com" && password === "0151") {
      setUser({ name: "Manas", email });
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  const addBlog = (blog) => {
    setBlogs([...blogs, blog]);
  };

  const deleteBlog = (indexToDelete) => {
  const newBlogs = [];

  for (let i = 0; i < blogs.length; i++) {
    if (i !== indexToDelete) {
      newBlogs.push(blogs[i]);
    }
  }

  setBlogs(newBlogs);
};
const myBlogs = blogs.filter( 
  (blog) => user && blog.author === user.name );

return (
    <BlogContext.Provider
      value={{
        user,
        blogs, 
        myBlogs,
        login,
        logout,
        addBlog,
        deleteBlog,
      }}
    >
      {children}
    </BlogContext.Provider>
  );
};
