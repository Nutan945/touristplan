const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ✅ Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/smarttourism", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log("Connected to MongoDB!"))
  .catch(err => console.error("MongoDB connection failed:", err));

// ✅ Create a User Schema
const userSchema = new mongoose.Schema({
  firstname: { type: String, required: true },
  lastname: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }
});

const User = mongoose.model("User", userSchema);

// ✅ Signup API
app.post("/signup", async (req, res) => {
  const { firstname, lastname, email, password } = req.body;

  console.log("User Input Data:");
  console.log("First Name:", firstname);
  console.log("Last Name:", lastname);
  console.log("Email:", email);
  console.log("Password:", password);

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).send("Email already registered");
    }

    const newUser = new User({ firstname, lastname, email, password });
    await newUser.save();
   res.json({ success: true, message: "User registered successfully" });
    // res.send("User registered successfully");
    // res.redirect("http://localhost:3000/");

  } catch (err) {
    console.error(err);
    res.status(500).send("Database error");
  }
});

// ✅ Login API
app.post("/login", async (req, res) => {
  const { email, password } = req.body;
 console.log("Email:", email);
  console.log("Password:", password);
  try {
    const user = await User.findOne({ email, password });
    if (user) {
      
      res.send({ success: true, message: "Login successful", user });
      res.redirect("http://localhost:3000/");

    } else {
      res.send({ success: false, message: "Invalid email or password" });
    }
  } catch (err) {
    console.error(err);
    res.status(500).send("Error checking login");
  }
});

// ✅ Start Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
