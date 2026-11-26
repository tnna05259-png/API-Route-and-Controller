import express from 'express';
const app = express.Router();
import { getCourses, GetCoursesID, postCourses } from '../controllers/course.controller.js';

// app.get("/", getAllCourses);
// app.post("/", createCourses);
// app.delete("/1", deleteCourses);

// การบ้าน
app.get("/", getCourses);
app.get("/:id", GetCoursesID);
app.post("/courses", postCourses);


export default app;