import { BrowserRouter, Routes, Route } from "react-router-dom";
import { BlogProvider } from "./Context/BlogContext";
import Navbar from "./Components/Navbar";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import CreateBlog from "./pages/Createblog";
import Blogs from "./pages/Blogs";
import PrivateRoute from "./Routes/PrivateRoute";
import "./styles.css";

const App = () => {
  return (
    <BlogProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/create" element={<PrivateRoute><CreateBlog /></PrivateRoute>}/>
        </Routes>
      </BrowserRouter>
    </BlogProvider>
  );
};

export default App;
