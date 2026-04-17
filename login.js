import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {
    // ✅ Hardcoded login check
    if (email === "abc@gmail.com" && password === "abc1234") {
      alert("Login Successful");
      navigate("/dashboard.js"); // ✅ Redirect to dashboard
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Login Page</h2>

      <input
        type="email"
        placeholder="Enter Email"
        onChange={(e) => setEmail(e.target.value)}
      /><br /><br />

      <input
        type="password"
        placeholder="Enter Password"
        onChange={(e) => setPassword(e.target.value)}
      /><br /><br />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;