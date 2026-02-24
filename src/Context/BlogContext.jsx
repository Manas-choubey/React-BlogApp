import { createContext, useEffect, useState } from "react";

export const BlogContext = createContext();

export const BlogProvider = ({ children }) => {
  const [users, setUsers] = useState(
    JSON.parse(localStorage.getItem("users")) || []
  );

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  const [blogs, setBlogs] = useState(
    JSON.parse(localStorage.getItem("blogs")) || []
  );

  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem("blogs", JSON.stringify(blogs));
  }, [blogs]);

  
  const signup = (name, email, password) => {
    const userExists = users.find((u) => u.email === email);
    if (userExists) return false;

    const newUser = { name, email, password };
    setUsers([...users, newUser]);
    return true;
  };

 
  const login = (email, password) => {
    const foundUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (foundUser) {
      setUser({ name: foundUser.name, email: foundUser.email });
      return true;
    }

    return false;
  };

  const logout = () => setUser(null);

  
  const addBlog = (blog) => {
    if (!user) return;

    const newBlog = {
      ...blog,
      author: user.name,
      likes: [],
      comments: [],
    };

    setBlogs([...blogs, newBlog]);
  };

 
  const updateBlog = (updatedBlog) => {
    const updatedBlogs = blogs.map((b, i) =>
      i === editIndex && updatedBlog || b
    );

    setBlogs(updatedBlogs);
    setEditIndex(null);
  };

  const deleteBlog = (indexToDelete) => {
    setBlogs(blogs.filter((_, i) => i !== indexToDelete));
  };


  const toggleLike = (index) => {
    if (!user) return;

    const updatedBlogs = blogs.map((blog, i) => {
      if (i === index) {
        const alreadyLiked = blog.likes?.includes(user.email);

        return {
          ...blog,
          likes: alreadyLiked
            && blog.likes.filter((email) => email !== user.email)
            || [...(blog.likes || []), user.email],
        };
      }
      return blog;
    });

    setBlogs(updatedBlogs);
  };

  
  const addComment = (index, text) => {
    if (!user || !text) return;

    const updatedBlogs = blogs.map((blog, i) => {
      if (i === index) {
        return {
          ...blog,
          comments: [
            ...(blog.comments || []),
            { user: user.name, text },
          ],
        };
      }
      return blog;
    });

    setBlogs(updatedBlogs);
  };

  return (
    <BlogContext.Provider
      value={{
        user,
        users,
        blogs,
        signup,
        login,
        logout,
        addBlog,
        updateBlog,
        deleteBlog,
        toggleLike,
        addComment,
        editIndex,
        setEditIndex,
      }}
    >
      {children}
    </BlogContext.Provider>
  );
};