import React, { useState } from "react";
import StudentList from "./StudentList";
import AddStudentForm from "./AddStudentForm";
import initialStudents from "./students";

function App() {
  const [students, setStudents] = useState(initialStudents);
  const [currentPage, setCurrentPage] = useState(1);

  const studentsPerPage = 10;

  // Pagination logic:
  const lastIndex = currentPage * studentsPerPage;
  const firstIndex = lastIndex - studentsPerPage;
  const currentStudents = students.slice(firstIndex, lastIndex);

  const totalPages = Math.ceil(students.length / studentsPerPage);

  function addStudent(newStu) {
    const newStudent = {
      id: students.length + 1,
      ...newStu
    };

    setStudents([...students, newStudent]);
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>Student Pagination Project</h1>

      {/* Add Student Form */}
      <AddStudentForm addStudent={addStudent} />

      {/* Display Students */}
      <StudentList students={currentStudents} />

      {/* Pagination Controls */}
      <div style={{ marginTop: "20px" }}>
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Previous
        </button>

        <span style={{ margin: "0 20px" }}>
          Page {currentPage} of {totalPages}
        </span>

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;
