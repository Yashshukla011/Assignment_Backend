const fs = require("fs").promises;
const path = require("path");
const file = path.join(__dirname, "students.json");

async function getStudents() {
    try {
        const data = await fs.readFile(file, "utf-8");
        return JSON.parse(data);
    } catch (err) {
        return []; 
    }
}


async function saveStudents(data) {
    await fs.writeFile(file, JSON.stringify(data, null, 2));
}

async function addStudent(id, name, age, course) {
    const students = await getStudents();

    let found = students.find(stu => stu.id === id);
    if (found) {
        console.log("Student ID already exists");
        return;
    }

    const newStudent = { id, name, age, course };
    students.push(newStudent);

    await saveStudents(students);
    console.log("Student added");
}


async function showStudents() {
    const students = await getStudents();

    if (students.length === 0) {
        console.log("No students found");
        return;
    }

    console.log("\nStudent List:");
    for (let s of students) {
        console.log(`ID: ${s.id}, Name: ${s.name}, Age: ${s.age}, Course: ${s.course}`);
    }
}


async function updateStudent(id, data) {
    const students = await getStudents();
    const index = students.findIndex(stu => stu.id === id);

    if (index === -1) {
        console.log("Student not found");
        return;
    }

    students[index] = { ...students[index], ...data };
    await saveStudents(students);

    console.log("Student updated");
}


async function deleteStudent(id) {
    const students = await getStudents();
    const updatedList = students.filter(stu => stu.id !== id);

    if (students.length === updatedList.length) {
        console.log("Student not found");
        return;
    }

    await saveStudents(updatedList);
    console.log("Student deleted");
}


async function start() {
    console.log("Student Record System Start\n");

    await addStudent(1, "Yash", 20, "BCA");
    await addStudent(2, "Rahul", 21, "B.Tech");

    await showStudents();

    await updateStudent(1, { age: 22 });

    await showStudents();

    await deleteStudent(2);

    await showStudents();
}

start();