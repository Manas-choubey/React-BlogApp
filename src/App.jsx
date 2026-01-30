import { BrowserRouter, Routes, Route } from "react-router-dom";
import { BlogProvider } from "./Context/BlogContext";
import Navbar from "./Components/navbar";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Blogs from "./pages/Blogs";

import CreateBlog from "./pages/Createblog";
import PrivateRoute from "./Routes/PrivateRoute";
import "./styles.css";



const App = () => {
  return (
    <BlogProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/blogs" element={<PrivateRoute><Blogs /></PrivateRoute>} />
         
          <Route path="/create" element={<PrivateRoute><CreateBlog /></PrivateRoute>} />
        </Routes>
      </BrowserRouter>
    </BlogProvider>
  );
};

export default App;