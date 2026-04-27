const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Mock user
const user = {
  email: "test@netflix.com",
  password: "123456",
};

app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  if (email === user.email && password === user.password) {
    return res.json({ success: true, message: "Login successful" });
  }

  return res.status(401).json({
    success: false,
    message: "Invalid credentials",
  });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});