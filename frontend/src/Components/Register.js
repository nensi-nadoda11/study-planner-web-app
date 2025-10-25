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
  const [message, setMessage] = useState("");
  const [msgcolor, setMsgcolor] = useState("");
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
      if (res.status === 200) {
        localStorage.setItem("name", form.name);
        localStorage.setItem("email", form.email);
        localStorage.setItem("password", form.password);
        setMessage(data.message);
        setMsgcolor("green");
        navigate("/otp-verify");
      } else {
        setMessage(data.message || "Fill Correct Detail");
        setMsgcolor("red");
      }
    } catch (error) {
      setMessage("something went wrong");
      setMsgcolor("red");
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
        {message && (
          <p className="register-message" style={{ color: msgcolor }}>
            {message}
          </p>
        )}
        <p className="register-footer">
          Already have an account?<a href="/login">Login</a>
        </p>
      </div>
    </div>
  );
};

export default Register;
