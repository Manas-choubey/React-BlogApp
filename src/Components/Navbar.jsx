import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { BlogContext } from "../Context/BlogContext";


const Navbar = () => {
  const { user, logout } = useContext(BlogContext);
  const navigate = useNavigate();

  if (!user) 
    return null;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/blogs">All Blogs</Link>
      
      <Link to="/create">Create Blog</Link>
      <button onClick={handleLogout} className="logout-btn">Logout</button>
    </nav>
  );
};

export default Navbar;
