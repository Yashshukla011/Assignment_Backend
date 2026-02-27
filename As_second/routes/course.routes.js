const express = require("express");
const router = express.Router();

const {
  registerCourse,
  getAllCourses,
  updateCourse,
  deleteCourse
} = require("../controllers/course.controller");

router.post("/", registerCourse);
router.get("/", getAllCourses);
router.put("/:id", updateCourse);
router.delete("/:id", deleteCourse);

module.exports = router;