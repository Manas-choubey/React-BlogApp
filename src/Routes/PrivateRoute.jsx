

import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { BlogContext } from "../Context/BlogContext";

const PrivateRoute = ({ children }) => {
  const { user } = useContext(BlogContext);

  if (!user) {
    return <Navigate to="/signup" />;
  }

  return children;
};

export default PrivateRoute;