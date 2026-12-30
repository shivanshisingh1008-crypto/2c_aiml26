const express = require('express');

const app = express();

// Middleware 
app.use(express.json());

//Temporary data storage for students
let students = [
  { id: 1, name: 'Rahul', course: 'Mathematics' },
  { id: 2, name: 'Sonam', course: 'Physics' },
  { id: 3, name: 'Siya', course: 'Chemistry' },
];

// Get all students
app.get('/students', (req, res) => {
  res.json(students);
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});

// POST route
app.post('/students', (req, res) => {
    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        course: req.body.course
    };
    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully!",
        data: newStudent
    });
});

// PUT route
app.put('/students/:id', (req, res) => {
    const studentId = parseInt(req.params.id);
    const studentIndex = students.findIndex(student => student.id === studentId);
     
    if (studentIndex !== -1) {
        students[studentIndex] = { ...students[studentIndex], ...req.body };
        res.json({
            message: "Student updated successfully!",
            data: students[studentIndex]
        });
    } else {
        res.status(404).json({
            message: "Student not found!"
        });
    }
});

// 4. DELETE - Delete a student
app.delete('/students/:id', (req, res) => {

    const id = parseInt(req.params.id);

    students = students.filter(s => s.id !== id);

    res.json({
        message: "Student deleted successfully",
        students: students
    });
});


