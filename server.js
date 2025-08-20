const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(bodyParser.json());
app.use(cors());
app.use(express.static("public")); // serve frontend

// Database setup
mongoose.connect("mongodb://localhost:27017/guestbook", {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const MessageSchema = new mongoose.Schema({
  name: String,
  message: String
});
const Message = mongoose.model("Message", MessageSchema);

// API routes
app.get("/api/messages", async (req, res) => {
  const messages = await Message.find();
  res.json(messages);
});

app.post("/api/messages", async (req, res) => {
  if (!req.body.name || !req.body.message) {
    return res.status(400).json({ error: "Name and message are required!" });
  }
  const newMessage = new Message(req.body);
  await newMessage.save();
  res.json(newMessage);
});



// Start server
app.listen(3000, () => console.log("Server running on http://localhost:3000"));
