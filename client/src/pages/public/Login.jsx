import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth(); // ✅ use context login

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      // ✅ call login from AuthContext
      const data = await login(formData);

      console.log("LOGIN RESPONSE:", data);

      alert("Login Successful");

      // ✅ Role-based navigation
      if (data.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }

    } catch (error) {
      console.log("LOGIN ERROR:", error.response?.data);
      alert(error.response?.data?.message || "Login Failed");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
  
        <h2>Login</h2>
        <p className="auth-sub">Welcome back! Please login to continue</p>
  
        <form onSubmit={handleLogin}>
  
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            onChange={handleChange}
            required
          />
  
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            onChange={handleChange}
            required
          />
  
          <button type="submit" className="auth-btn">
            Login
          </button>
  
        </form>
  
        <p className="auth-footer">
          Don't have an account? <span style={{color:"#10b981", cursor:"pointer"}} onClick={() => navigate("/register")}>Register</span>
        </p>
  
      </div>
    </div>
  );
}

export default Login;