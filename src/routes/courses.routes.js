import express from 'express';
const app = express.Router();
import { createCourses, deleteCourses, getAllCourses } from '../controllers/course.controller.js';

app.get("/", getAllCourses);
app.post("/", createCourses);
app.delete("/1", deleteCourses);


export default app;