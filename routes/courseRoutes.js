const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Course = require("../models/Course");

// ================= AUTH MIDDLEWARE =================
function isLoggedIn(req, res, next) {
  if (!req.session.user) return res.redirect("/login");
  next();
}

// ================= INDEX =================
router.get("/", isLoggedIn, async (req, res) => {
  try {
    const courses = await Course.find();
    res.render("courses/index", { courses });
  } catch (err) {
    console.log(err);
    res.send("Error loading courses");
  }
});

// ================= NEW =================
router.get("/new", isLoggedIn, (req, res) => {
  res.render("courses/new");
});

// ================= CREATE =================
router.post("/", isLoggedIn, async (req, res) => {
  try {
    await Course.create(req.body);
    res.redirect("/courses");
  } catch (err) {
    console.log(err);
    res.send("Error creating course");
  }
});

// ================= SHOW =================
router.get("/:id", isLoggedIn, async (req, res) => {
  try {
    const { id } = req.params;

    // ✅ Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.send("Invalid Course ID ❌");
    }

    const course = await Course.findById(id);

    if (!course) {
      return res.send("Course not found ❌");
    }

    res.render("courses/show", { course });
  } catch (err) {
    console.log(err);
    res.send("Error fetching course");
  }
});

// ================= EDIT =================
router.get("/:id/edit", isLoggedIn, async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.send("Invalid Course ID ❌");
    }

    const course = await Course.findById(id);

    if (!course) {
      return res.send("Course not found ❌");
    }

    res.render("courses/edit", { course });
  } catch (err) {
    console.log(err);
    res.send("Error loading edit page");
  }
});

// ================= UPDATE =================
router.post("/:id/edit", isLoggedIn, async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.send("Invalid Course ID ❌");
    }

    const { price, image, duration, courseStartDate } = req.body;

    await Course.findByIdAndUpdate(id, {
      price,
      image,
      duration,
      courseStartDate,
    });

    res.redirect("/courses");
  } catch (err) {
    console.log(err);
    res.send("Error updating course");
  }
});

// ================= DELETE =================
router.get("/:id/delete", isLoggedIn, async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.send("Invalid Course ID ❌");
    }

    await Course.findByIdAndDelete(id);

    res.redirect("/courses");
  } catch (err) {
    console.log(err);
    res.send("Error deleting course");
  }
});

module.exports = router;
