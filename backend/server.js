const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5001;

// Models
const User = require("./models/User");
const Message = require("./models/Message");

// Socket.io
const http = require("http").createServer(app);
const { Server } = require("socket.io");
const io = new Server(http, { cors: { origin: "*" } });

let onlineUsers = [];

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("join", (userId) => {
    if (!onlineUsers.includes(userId)) onlineUsers.push(userId);
    io.emit("online-users", onlineUsers);
  });

  socket.on("send-message", (msg) => {
    // Broadcast to everyone except sender
    socket.broadcast.emit("receive-message", msg);
  });

  socket.on("typing", (userName) => {
    socket.broadcast.emit("typing", userName);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
    // Remove from online users (optional: if you map socketId → userId)
  });
});

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.log(err));

// Routes
app.get("/", (req, res) => res.send("PulseTalk Backend Running 🚀"));

// REGISTER
app.post("/api/register", async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ message: "Please fill all fields" });

  const existingUser = await User.findOne({ email });
  if (existingUser) return res.status(400).json({ message: "User already exists" });

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = new User({ name, email, password: hashedPassword });
  await newUser.save();
  res.status(201).json({ message: "User registered successfully ✅" });
});

// LOGIN
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: "User not found" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ message: "Invalid password" });

  const token = jwt.sign({ id: user._id, name: user.name }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });

  res.json({ message: "Login successful ✅", token });
});

// Middleware: Auth
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization;
  if (!token) return res.status(401).json({ message: "No token provided" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
};

// MESSAGES
app.post("/api/messages", authMiddleware, async (req, res) => {
  const { text } = req.body;
  const newMessage = new Message({ sender: req.user.id, text });
  await newMessage.save();
  res.json({ message: "Message sent ✅" });
});

app.get("/api/messages", authMiddleware, async (req, res) => {
  const messages = await Message.find().populate("sender", "name").sort({ createdAt: 1 });
  res.json(messages);
});

// Start server
http.listen(PORT, () => console.log(`Server running on port ${PORT}`));
