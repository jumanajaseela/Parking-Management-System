const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


// =============================
// REGISTER USER
// =============================
exports.registerUser = async (req, res) => {
  try {
      const { name, email, password, role } = req.body;

          const existingUser = await User.findOne({ email });
              if (existingUser) {
                    return res.status(400).json({ message: "User already exists" });
                        }

                            const hashedPassword = await bcrypt.hash(password, 10);

                                const newUser = await User.create({
                                      name,
                                            email,
                                                  password: hashedPassword,
                                                        role: role || "user" // ✅ default role
                                                            });

                                                                res.status(201).json({
                                                                      message: "User registered successfully",
                                                                            user: {
                                                                                    id: newUser._id,
                                                                                            name: newUser.name,
                                                                                                    email: newUser.email,
                                                                                                            role: newUser.role
                                                                                                                  }
                                                                                                                      });

                                                                                                                        } catch (error) {
                                                                                                                            res.status(500).json({ error: error.message });
                                                                                                                              }
                                                                                                                              };


                                                                                                                              // =============================
                                                                                                                              // LOGIN USER
                                                                                                                              // =============================
                                                                                                                              exports.loginUser = async (req, res) => {
                                                                                                                                try {
                                                                                                                                  const { email, password } = req.body;
                                                                                                                              
                                                                                                                                  const user = await User.findOne({ email });
                                                                                                                              
                                                                                                                                  if (!user) {
                                                                                                                                    return res.status(400).json({ message: "User not found" });
                                                                                                                                  }
                                                                                                                              
                                                                                                                                  if (!user.password) {
                                                                                                                                    return res.status(500).json({ message: "Password missing in DB" });
                                                                                                                                  }
                                                                                                                              
                                                                                                                                  const isMatch = await bcrypt.compare(password, user.password);
                                                                                                                              
                                                                                                                                  if (!isMatch) {
                                                                                                                                    return res.status(400).json({ message: "Invalid credentials" });
                                                                                                                                  }
                                                                                                                              
                                                                                                                                  const token = jwt.sign(
                                                                                                                                    { id: user._id, role: user.role },
                                                                                                                                    process.env.JWT_SECRET,
                                                                                                                                    { expiresIn: "1d" }
                                                                                                                                  );
                                                                                                                              
                                                                                                                                  res.status(200).json({
                                                                                                                                    message: "Login successful",
                                                                                                                                    token,
                                                                                                                                    role: user.role,
                                                                                                                                    user: {
                                                                                                                                      id: user._id,
                                                                                                                                      name: user.name,
                                                                                                                                      email: user.email
                                                                                                                                    }
                                                                                                                                  });
                                                                                                                              
                                                                                                                                } catch (error) {
                                                                                                                                  console.error("LOGIN ERROR:", error);
                                                                                                                                  res.status(500).json({ error: error.message });
                                                                                                                                }
                                                                                                                              };
// =============================
// GET CURRENT USER
// =============================
exports.getMe = async (req, res) => {
  try {
    const user = await require("../models/User")
      .findById(req.userId)
      .select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);

  } catch (error) {
    console.error("GET ME ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};
