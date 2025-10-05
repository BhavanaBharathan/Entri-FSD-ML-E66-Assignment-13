

const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json()); // to handle JSON requests

// Step 1: Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/blogDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log(" MongoDB connected"))
.catch(err => console.error(" Connection error:", err));

//  Step 2: Create Schema
const postSchema = new mongoose.Schema({
  title: String,
  content: String,
});

//  Step 3: Create Model
const Post = mongoose.model("Post", postSchema);

//  Step 4: Routes

// 1. Get all posts
app.get("/getPosts", async (req, res) => {
  const posts = await Post.find();
  res.json(posts);
});

// 2. Add a new post
app.post("/addPosts", async (req, res) => {
  const post = new Post({
    title: req.body.title,
    content: req.body.content,
  });
  await post.save();
  res.json({ message: "Post added successfully!", post });
});

// 3. Delete a post by ID
app.delete("/delPosts/:id", async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);
  res.json({ message: "Post deleted successfully!" });
});

// 4. Update a post by ID
app.patch("/post/:id", async (req, res) => {
  const updatedPost = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json({ message: "Post updated successfully!", updatedPost });
});

app.listen(5000, () => {
  console.log("🚀 Server running at http://localhost:5000");
});
