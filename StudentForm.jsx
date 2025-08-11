
import React, { useState } from "react";
// import "./form.css";

function StudentForm() {
  const [student, setStudent] = useState({
    name: "",
    age: "",
    department: "",
    email: "",
  });

  const [studentList, setStudentList] = useState([]);

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target;
    setStudent({ ...student, [name]: value });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setStudentList([...studentList, student]); // Add to list
    setStudent({ name: "", age: "", department: "", email: "" }); // Clear form
  };

  return (
    <div className="container">
      <h2>Student Details Form</h2>
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={student.name}
          onChange={handleChange}
          required
        />

        <label>Age:</label>
        <input
          type="number"
          name="age"
          value={student.age}
          onChange={handleChange}
          required
        />

        <label>Department:</label>
        <input
          type="text"
          name="department"
          value={student.department}
          onChange={handleChange}
          required
        />

        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={student.email}
          onChange={handleChange}
          required
        />

        <button type="submit">Submit</button>
      </form>

      {/* Display data in table */}
      {studentList.length > 0 && (
        <div className="table-container">
          <h3>Submitted Student Details</h3>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Age</th>
                <th>Department</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              {studentList.map((stu, index) => (
                <tr key={index}>
                  <td>{stu.name}</td>
                  <td>{stu.age}</td>
                  <td>{stu.department}</td>
                  <td>{stu.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default StudentForm;
