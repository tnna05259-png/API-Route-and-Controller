import express from 'express';
const app = express.Router();
import {getAllStudents, getStudentById, patchStudentID1, poseStudentCreated, putStudentID1Updated} from "../controllers/student.controller.js";

app.get("/", getAllStudents);
app.get("/:id", getStudentById);
app.post("/", poseStudentCreated);
app.put("/:id", putStudentID1Updated );
app.patch("/:id", patchStudentID1 );


export default app;