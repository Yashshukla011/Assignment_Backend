const express = require("express");
const app = express();

const courseRoutes = require("./routes/course.routes");
const logger = require("./middleware/logger.middleware");
const errorHandler = require("./middleware/error.middleware");


app.use(express.json());
app.use(logger);


app.use("/api/courses", courseRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found"
  });
});

app.use(errorHandler);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});