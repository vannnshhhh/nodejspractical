const express = require("express");
const router = express.Router();
const User = require("../models/User");

/* ================= HOME ================= */
router.get("/", (req, res) => {
  res.redirect("/login");
});

/* ================= LOGIN ================= */
router.get("/login", (req, res) => {
  res.render("login");
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.send("Invalid Credentials ❌");
    }

    if (user.password !== password) {
      return res.send("Invalid Credentials ❌");
    }

    // ✅ Save user in session
    req.session.user = user;

    res.redirect("/courses");
  } catch (err) {
    console.log(err);
    res.send("Login error");
  }
});

/* ================= REGISTER ================= */
router.get("/register", (req, res) => {
  res.render("register");
});

router.post("/register", async (req, res) => {
  const { email, password, gender, number } = req.body;

  try {
    // Check if user already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.send("User already exists");
    }

    // Create new user
    const newUser = await User.create({
      email,
      password,
      gender,
      number,
    });

    // Optional: auto login after register
    req.session.user = newUser;

    res.redirect("/courses");
  } catch (err) {
    console.log(err);
    res.send("Error registering user");
  }
});

/* ================= LOGOUT ================= */
router.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/login");
  });
});

module.exports = router;
