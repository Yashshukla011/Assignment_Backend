let courses = require("../data/courses");


exports.registerCourse = (req, res, next) => {
  try {
    const { title, instructor, duration } = req.body;


    if (!title || !instructor || !duration) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    const newCourse = {
      id: courses.length + 1,
      title,
      instructor,
      duration
    };

    courses.push(newCourse);

    res.status(201).json({
      success: true,
      message: "Course Registered Successfully",
      data: newCourse
    });
  } catch (error) {
    next(error);
  }
};


exports.getAllCourses = (req, res) => {
  res.status(200).json({
    success: true,
    data: courses
  });
};


exports.updateCourse = (req, res) => {
  const id = parseInt(req.params.id);
  const course = courses.find(c => c.id === id);

  if (!course) {
    return res.status(404).json({
      success: false,
      message: "Course Not Found"
    });
  }

  const { title, instructor, duration } = req.body;

  if (title) course.title = title;
  if (instructor) course.instructor = instructor;
  if (duration) course.duration = duration;

  res.status(200).json({
    success: true,
    message: "Course Updated Successfully",
    data: course
  });
};

exports.deleteCourse = (req, res) => {
  const id = parseInt(req.params.id);
  const index = courses.findIndex(c => c.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Course Not Found"
    });
  }

  const deletedCourse = courses.splice(index, 1);

  res.status(200).json({
    success: true,
    message: "Course Deleted Successfully",
    data: deletedCourse
  });
};