const express = require("express");
const app = express();
//const port = 3000;

app.use(express.json()); // Middleware to parse JSON request bodies


const students = []; // In-memory array to store students

//add a student
app.post("/createstudents", (req, res) => {
  const { name, age, grade } = req.body;

  const newStudent = {
    id: Date.now(),
    name,
    age,
    grade
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
});

//get all students
app.get("/getallstudents", (req, res) => {
  res.json(students);
});

//get a student by id
app.get("/getstudent/:id", (req, res) => {
  const id = Number(req.params.id);
  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.status(200).json(student);
});

//update a student by id
app.put("/updatestudents/:id", (req, res) => {
  const id = Number(req.params.id);
  const { name, age, grade } = req.body;

  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  if (name !== undefined) student.name = name;
  if (age !== undefined) student.age = age;
  if (grade !== undefined) student.grade = grade;

  res.status(200).json(student);
});

//delete a student by id
app.delete("/deletestudents/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = students.findIndex((s) => s.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }

  const deletedStudent = students.splice(index, 1)[0];
  res.status(200).json(deletedStudent);
});


app.listen(3000, () => {
  console.log(`Server is running on http://localhost:3000`);
});