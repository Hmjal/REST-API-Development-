const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Name is required"], trim: true, minlength: [2, "Name must be at least 2 characters"], maxlength: 60 },
    email: {
      type: String, required: [true, "Email is required"], unique: true, lowercase: true, trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please provide a valid email address"],
    },
    rollNo: { type: Number, required: [true, "Roll number is required"], unique: true, min: [1, "Roll number must be positive"] },
    course: { type: String, required: [true, "Course is required"], trim: true },
    age: { type: Number, min: [15, "Age must be at least 15"], max: [60, "Age must be at most 60"] },
    marks: { type: Number, min: [0, "Marks cannot be below 0"], max: [100, "Marks cannot exceed 100"], default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);
