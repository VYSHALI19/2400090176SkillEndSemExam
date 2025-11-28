import React from "react";

function StudentList({ students }) {
  return (
    <table border="1" width="100%" style={{ marginTop: "20px" }}>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Roll No</th>
          <th>Department</th>
        </tr>
      </thead>

      <tbody>
        {students.map((stu) => (
          <tr key={stu.id}>
            <td>{stu.id}</td>
            <td>{stu.name}</td>
            <td>{stu.roll}</td>
            <td>{stu.department}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default StudentList;
