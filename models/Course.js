const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    courseName: {
      type: String,
      required: true,
      trim: true,
    },

    price: {
      type: Number,
      required: true,
      min: 0, // ✅ prevents negative price
    },

    image: {
      type: String,
      required: true,
      trim: true,
    },

    duration: {
      type: String,
      required: true,
      trim: true,
    },

    courseStartDate: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true, // ✅ adds createdAt & updatedAt automatically
  },
);

module.exports = mongoose.model("Course", courseSchema);
