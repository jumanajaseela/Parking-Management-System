import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../../services/api";
import "../../assets/styles.css";

function Register() {

  const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
            email: "",
                password: "",
                    role: "user"
                      });

                        const handleChange = (e) => {
                            setForm({
                                  ...form,
                                        [e.target.name]: e.target.value
                                            });
                                              };

                                                const handleRegister = async (e) => {
                                                    e.preventDefault();

                                                        try {
                                                              await API.post("/auth/register", form);

                                                                    alert("✅ Registered successfully!");

                                                                          navigate("/login");

                                                                              } catch (err) {
                                                                                    alert(err.response?.data?.message || "Registration failed");
                                                                                        }
                                                                                          };

                                                                                            return (
                                                                                                <div className="auth-container">

                                                                                                      <form className="auth-box" onSubmit={handleRegister}>

                                                                                                              <h1 className="logo-auth">🅿 ParkEase</h1>

                                                                                                                      <h2>Create Account</h2>
                                                                                                                              <p className="auth-sub">Join ParkEase today</p>

                                                                                                                                      <input
                                                                                                                                                type="text"
                                                                                                                                                          name="name"
                                                                                                                                                                    placeholder="Full Name"
                                                                                                                                                                              onChange={handleChange}
                                                                                                                                                                                        required
                                                                                                                                                                                                />

                                                                                                                                                                                                        <input
                                                                                                                                                                                                                  type="email"
                                                                                                                                                                                                                            name="email"
                                                                                                                                                                                                                                      placeholder="Email Address"
                                                                                                                                                                                                                                                onChange={handleChange}
                                                                                                                                                                                                                                                          required
                                                                                                                                                                                                                                                                  />

                                                                                                                                                                                                                                                                          <input
                                                                                                                                                                                                                                                                                    type="password"
                                                                                                                                                                                                                                                                                              name="password"
                                                                                                                                                                                                                                                                                                        placeholder="Password"
                                                                                                                                                                                                                                                                                                                  onChange={handleChange}
                                                                                                                                                                                                                                                                                                                            required
                                                                                                                                                                                                                                                                                                                                    />

                                                                                                                                                                                                                                                                                                                                            {/* ROLE SELECT */}
                                                                                                                                                                                                                                                                                                                                                    <select name="role" onChange={handleChange}>
                                                                                                                                                                                                                                                                                                                                                              <option value="user">User</option>
                                                                                                                                                                                                                                                                                                                                                                        <option value="admin">Admin</option>
                                                                                                                                                                                                                                                                                                                                                                                </select>

                                                                                                                                                                                                                                                                                                                                                                                        <button type="submit" className="primary-btn full">
                                                                                                                                                                                                                                                                                                                                                                                                  Register →
                                                                                                                                                                                                                                                                                                                                                                                                          </button>

                                                                                                                                                                                                                                                                                                                                                                                                                  <p className="auth-footer">
                                                                                                                                                                                                                                                                                                                                                                                                                            Already have an account? <Link to="/login">Login</Link>
                                                                                                                                                                                                                                                                                                                                                                                                                                    </p>

                                                                                                                                                                                                                                                                                                                                                                                                                                          </form>

                                                                                                                                                                                                                                                                                                                                                                                                                                              </div>
                                                                                                                                                                                                                                                                                                                                                                                                                                                );
                                                                                                                                                                                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                                                                                                                                                                                export default Register;