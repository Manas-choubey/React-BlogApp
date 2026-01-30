import { useContext } from "react";
import { BlogContext } from "../Context/BlogContext";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const { user } = useContext(BlogContext);

  return (
    <div className="dashboard">
      <h2>Welcome, {user.name}</h2>
      

      <div className="dashboard-cards">
        <Link to="/create" className="dash-card">Create Blog</Link>
        
        <Link to="/blogs" className="dash-card">All Blogs</Link>
      </div>
    </div>
  );
};

export default Dashboard;
