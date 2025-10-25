import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Styles/Register.css";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    cpassword: "",
  });
  const navigate = useNavigate();
  const handleChange = (e) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      console.log("data", data);
      console.log("respponse", res);
      localStorage.setItem("name", form.name);
      localStorage.setItem("email", form.email);
      localStorage.setItem("password", form.password);
      navigate("/otp-verify");
    } catch (error) {
      console.error("something went wrong");
    }
  };
  return (
    <div className="register-container">
      <div className="register-card">
        <h2 className="register-title">Register Student</h2>
        <form className="register-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <FaUser className="input-icon" />
            <input
              type="text"
              id="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Enter Your Full Name"
              className="input-field"
            />
          </div>
          <div className="input-group">
            <FaEnvelope className="input-icon" />
            <input
              type="email"
              id="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="Enter Your Email"
              className="input-field"
            />
          </div>
          <div className="input-group">
            <FaLock className="input-icon" />
            <input
              type="password"
              id="password"
              value={form.password}
              onChange={handleChange}
              required
              placeholder="Enter Your Password"
              className="input-field"
            />
          </div>
          <div className="input-group">
            <FaLock className="input-icon" />
            <input
              type="password"
              id="cpassword"
              value={form.cpassword}
              onChange={handleChange}
              required
              placeholder="Confirm Password"
              className="input-field"
            />
          </div>
          <button className="btn-register" type="submit">
            Register
          </button>
        </form>
        <p className="register-footer">
          Already have an account?<a href="/login">Login</a>
        </p>
      </div>
    </div>
  );
};

export default Register;
