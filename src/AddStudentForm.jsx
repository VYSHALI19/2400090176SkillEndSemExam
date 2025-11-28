import React, { useState } from "react";

function AddStudentForm({ addStudent }) {
  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [department, setDepartment] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!name || !roll || !department) {
      alert("All fields are required");
      return;
    }

    addStudent({
      name,
      roll,
      department
    });

    setName("");
    setRoll("");
    setDepartment("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        marginTop: "20px",
        padding: "20px",
        border: "1px solid #aaa",
        borderRadius: "10px",
        width: "50%"
      }}
    >
      <h3>Add New Student</h3>

      <label>Name:</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <br />

      <label>Roll No:</label>
      <input
        type="text"
        value={roll}
        onChange={(e) => setRoll(e.target.value)}
        required
      />
      <br />

      <label>Department:</label>
      <input
        type="text"
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
        required
      />
      <br />

      <button type="submit" style={{ marginTop: "10px" }}>
        Add Student
      </button>
    </form>
  );
}

export default AddStudentForm;
