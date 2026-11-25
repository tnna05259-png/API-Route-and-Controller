export const getAllStudents = (req, res) => {
  // const major = req.query.major
  // const color = req.query.color;
  // const {major, color} = req.query;
  // res.send(`Get all students ${major}  ${color}` );
  const students = [
    {id: 1, name: "Neptune", major: "CS", year: 2},
    {id: 2, name: "Book", major: "Art", year: 3},
    {id: 3, name: "Wa", major: "Math", year: 4}
  ];
  res.status(200).json({
    status: 200,
    message: "complete",
    data: students
  })
}

export const getStudentById =(req, res) => {
  const id = req.params.id;
  res.send("Get student ID : " + id);
}

export const poseStudentCreated = (req, res) => {
  const { name, major, year } =req.body;
  res.status(201).json({
    name, major, "classyear" : year
  });
}

export const putStudentID1Updated =  (req, res) => {
  const id = req.params.id; 
  res.send("Student ID:" + id + "updated");
}

export const patchStudentID1 = (req, res) => {
  const id = req.params.id; 
  res.send("Student ID" + id + "partially updated:");
}