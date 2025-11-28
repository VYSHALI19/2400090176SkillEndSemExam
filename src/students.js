const students = [];

for (let i = 1; i <= 95; i++) {
  students.push({
    id: i,
    name: `Student ${i}`,
    roll: `R${1000 + i}`,
    department: i % 2 === 0 ? "CSE" : "ECE"
  });
}

export default students;
