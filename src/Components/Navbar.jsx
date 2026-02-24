import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { BlogContext } from "../Context/BlogContext";

const Navbar = () => {
  const { user, logout } = useContext(BlogContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <Link to="/">Dashboard</Link>

      {user && (
        <>
          <Link to="/blogs">All Blogs</Link>
          <Link to="/create">Create Blog</Link>
        </>
      )}

      {!user ? (
        <>
          <Link to="/login">Login</Link>
          <Link to="/signup">Signup</Link>
        </>
      ) : (
        <>
          <span className="user-name">Hi, {user.name}</span>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </>
      )}
    </nav>
  );
};

export default Navbar;

