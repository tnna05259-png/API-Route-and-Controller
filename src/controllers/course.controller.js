// export const getAllCourses = (req, res) => {
//   res.send("Get all Courses");
// }

// export const createCourses = (req, res) => {
//   res.send("Create Courses");
// }

// export const deleteCourses = (req, res) => {
//   res.send("Delete Courses");
// }

// การบ้าน
export const getCourses = (req, res) => {
  const { credit } = req.query;
  res.send("credit : " + credit);
}


export const GetCoursesID = (req, res) => {
  const courses = [
    {id: 1, 
    name: "English", 
    credit: 6}
  ];
  res.json({
    status: 200,
    message: "complete",
    data: courses
  })
}

export const postCourses = (req, res) => {
  const { name, credit } = req.body;
  res.status(201).json({
    name, credit
  });
}