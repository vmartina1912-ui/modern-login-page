const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Static mock users (no database needed)
const MOCK_USERS = [
  {
    email: "admin@wrkflow.com",
    password: "Password123",
    name: "Martina Victor",
    role: "Administrator",
  },
  {
    email: "user@wrkflow.com",
    password: "user1234",
    name: "Sam Taylor",
    role: "Member",
  },
];

app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required.",
    });
  }

  const matchedUser = MOCK_USERS.find(
    (user) =>
      user.email.toLowerCase() === email.trim().toLowerCase() &&
      user.password === password
  );

  if (!matchedUser) {
    return res.status(401).json({
      success: false,
      message: "Invalid email or password. Please try again.",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Login successful!",
    user: {
      name: matchedUser.name,
      email: matchedUser.email,
      role: matchedUser.role,
    },
  });
});


app.get("/", (req, res) => {
  res.send("WRKflow API is running");
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Backend server running at http://localhost:${PORT}`);
  });
}

module.exports = app;

app.listen(PORT, () => {
  console.log(`Backend server running at http://localhost:${PORT}`);
});