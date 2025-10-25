import React, { useState, useRef } from "react";
import "../Styles/OtpVerify.css";
import { useNavigate } from "react-router-dom";

const OtpVerify = () => {
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const [message, setMessage] = useState("");
  const [msgcolor, setMsgcolor] = useState("");
  const navigate = useNavigate();
  const inputRefs = useRef([]);
  const handleChange = (e, index) => {
    const value = e.target.value;
    if (/[^0-9]/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) inputRefs.current[index + 1].focus();

    if (index === 5 && value) {
      verifyOtp(newOtp.join(""));
    }
  };
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };
  const verifyOtp = async (enteredotp) => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/verify-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: localStorage.getItem("name"),
          email: localStorage.getItem("email"),
          password: localStorage.getItem("password"),
          otp: enteredotp,
        }),
      });
      const data = await res.json();

      if (res.status === 200) {
        setMessage(data.message || "OTP Verified Successfully");
        setMsgcolor("green");
        setTimeout(() => navigate("/dashboard"), 1200);
      } else {
        setMessage(data.message || "Invalid OTP");
        setMsgcolor("red");
      }
    } catch (error) {
      setMessage("Something went wrong! please try again");
      setMsgcolor("red");
    }
  };

  return (
    <div className="otp-container">
      <div className="otp-card">
        <h2 className="otp-title">OTP Verification</h2>
        {message && (
          <p className="otp-message" style={{ color: msgcolor }}>
            {message}
          </p>
        )}
        <div className="otp-boxes">
          {otp.map((digit, index) => (
            <input
              key={index}
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              ref={(e1) => (inputRefs.current[index] = e1)}
              className="otp-input"
            />
          ))}
        </div>
        <p className="otp-info">Enter the 6-digit code sent to your email</p>
      </div>
    </div>
  );
};

export default OtpVerify;
