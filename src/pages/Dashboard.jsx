import { useContext } from "react";
import { BlogContext } from "../Context/BlogContext";
import { Link, useNavigate } from "react-router-dom";

const Dashboard = () => {
  const { user } = useContext(BlogContext);
  const navigate = useNavigate();

  const handleCreateClick = () => {
    if (!user) {
      navigate("/signup");
    } else {
      navigate("/create");
    }
  };

  return (
    <div className="dashboard">
      <h2>
        {user && `Welcome, ${user.name}` || "Welcome to the Blog App"}
      </h2>

      <div className="dashboard-cards">
        <button onClick={handleCreateClick} className="dash-card">
          Create Blog
        </button>

        <Link to="/blogs" className="dash-card">
          All Blogs
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;