// Task 1: array of objects
let students = [
  { id: 1, name: "Kabir", marks: 79, attendance: 88 },
  { id: 2, name: "Ishita", marks: 66, attendance: 93 },
  { id: 3, name: "Manav", marks: 94, attendance: 97 },
  { id: 4, name: "Tanya", marks: 48, attendance: 72 },
  { id: 5, name: "Yash", marks: 57, attendance: 81 }
];

// Task 2: find()
let student3 = students.find(s => s.id === 3);
console.log("Student with ID 3:", student3);

// Task 3: map()
let names = students.map(s => s.name);
console.log("Names:", names);

// Task 4: filter()
let passed = students.filter(s => s.marks >= 60);
console.log("Scored 60 or more:", passed);

// Task 5: forEach()
students.forEach(s => {
  console.log(s.name + ": " + s.marks);
});

// Task 6: reduce() for total
let total = students.reduce((sum, s) => sum + s.marks, 0);
console.log("Total marks:", total);

// Task 7: reduce() for average
let average = total / students.length;
console.log("Average marks:", average);