
let students = [
    {id: 1,name: "Patrick",age: 20,course: "Software Development"},
    {id: 2,name: "enock",age: 22,course: "Networking"}
];

function addStudent(student) {
    students.push(student);
    console.log("After adding student:");
    console.log(students);
}

function removeStudent(id) {
    students = students.filter(student => student.id !== id);
    console.log("After removing student:");
    console.log(students);
}

function deleteStudent(id) {
    let index = students.findIndex(student => student.id == id);

    if (index !== -1) {
        students.splice(index, 1);
        console.log("After deleting student:");
    } else {
        console.log("Student not found");
    }

    console.log(students);
}

console.log("Original students:");
console.log(students);

addStudent({
    id: 3,
    name: "mary",
    age: 19,
    course: "Accounting"
});

removeStudent(2);

deleteStudent(1);

console.log("Final students:");
console.log(students);
