const express = require("express");
const mongoose = require("mongoose");
const Student = require("../models/Student");
const router = express.Router();

// Reject malformed ids before hitting the database
router.param("id", (req, res, next, id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ success: false, message: `Invalid student id: ${id}` });
  }
  next();
});

// CREATE  - POST /api/students
router.post("/", async (req, res, next) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json({ success: true, message: "Student created", data: student });
  } catch (err) { next(err); }
});

// READ ALL - GET /api/students?course=BTech&page=1&limit=10
router.get("/", async (req, res, next) => {
  try {
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit) || 10, 1), 100);
    const filter = {};
    if (req.query.course) filter.course = req.query.course;
    const [students, total] = await Promise.all([
      Student.find(filter).sort({ rollNo: 1 }).skip((page - 1) * limit).limit(limit),
      Student.countDocuments(filter),
    ]);
    res.json({ success: true, count: students.length, total, page, data: students });
  } catch (err) { next(err); }
});

// READ ONE - GET /api/students/:id
router.get("/:id", async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ success: false, message: "Student not found" });
    res.json({ success: true, data: student });
  } catch (err) { next(err); }
});

// UPDATE - PUT /api/students/:id  (validators run on update)
router.put("/:id", async (req, res, next) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!student) return res.status(404).json({ success: false, message: "Student not found" });
    res.json({ success: true, message: "Student updated", data: student });
  } catch (err) { next(err); }
});

// DELETE - DELETE /api/students/:id
router.delete("/:id", async (req, res, next) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ success: false, message: "Student not found" });
    res.json({ success: true, message: "Student deleted", data: student });
  } catch (err) { next(err); }
});

module.exports = router;
