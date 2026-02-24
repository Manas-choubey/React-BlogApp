import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BlogContext } from "../Context/BlogContext";

const Signup = () => {
  const { signup } = useContext(BlogContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = signup(form.name, form.email, form.password);

    if (success) {
      alert("User Signed up Successfull")
      navigate("/login");
    } else {
      setError("User already exists!");
    }
  };

  return (
    <div className="login-container">
      <h2>Signup</h2>

      <form onSubmit={handleSubmit} className="login-form">
        <input
          name="name"
          placeholder="Name"
          onChange={handleChange}
          required
        />
        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          required
        />

        <button type="submit">Signup</button>
        {error && <p className="error">{error}</p>}
      </form>
    </div>
  );
};

export default Signup;