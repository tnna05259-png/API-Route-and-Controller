import express from "express";

const app = express();
const PORT = 5000;
import studentRoutes from "./routes/student.routes.js";
import courseRoutes from "./routes/courses.routes.js";

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.use("/students",studentRoutes);
app.use("/course", courseRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});