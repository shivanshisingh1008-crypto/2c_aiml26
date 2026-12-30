const express = require('express');
const app = express();

app.use(express.json());

// Array to store employee details
let employees = [
    { id: 1, name: "Rahul", salary: 30000, department: "IT" },
    { id: 2, name: "Priya", salary: 40000, department: "HR" },
    { id: 3, name: "Aman", salary: 35000, department: "Sales" }
];

// GET - Display all employees
app.get('/employees', (req, res) => {
    res.json(employees);
});

// POST - Add a new employee
app.post('/employees', (req, res) => {
    const employee = req.body;
    employees.push(employee);

    res.send("Employee added successfully");
});

// PUT - Update employee details using ID
app.put('/employees/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const employee = employees.find(emp => emp.id === id);

    if (!employee) {
        return res.status(404).send("Employee not found");
    }

    employee.name = req.body.name;
    employee.salary = req.body.salary;
    employee.department = req.body.department;

    res.send("Employee updated successfully");
});

// DELETE - Remove employee using ID
app.delete('/employees/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const index = employees.findIndex(emp => emp.id === id);

    if (index === -1) {
        return res.status(404).send("Employee not found");
    }

    employees.splice(index, 1);

    res.send("Employee deleted successfully");
});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
