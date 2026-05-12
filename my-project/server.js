require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

// middleware
app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.json({
    message: "Community Hub API is working 🚀"
  });
});

// simple posts (no database yet)
let posts = [
  { id: 1, title: "First Post", content: "Hello World" }
];

// GET all posts
app.get("/api/v1/posts", (req, res) => {
  res.json(posts);
});

// CREATE post
app.post("/api/v1/posts", (req, res) => {
  const newPost = {
    id: posts.length + 1,
    title: req.body.title,
    content: req.body.content
  };

  posts.push(newPost);
  res.status(201).json(newPost);
});

// start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});