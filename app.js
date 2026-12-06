const express = require("express");
const cors = require("cors");
const studentRoutes = require("./routes/students");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.json({ success: true, message: "Student REST API is running", endpoints: "/api/students" }));
app.use("/api/students", studentRoutes);
app.use(notFound);
app.use(errorHandler);

module.exports = app;
