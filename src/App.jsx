import React, { useState } from "react";
import "./App.css";

function App() {

  // ---------------- STUDENT DATA ----------------

  const students = [
    {
      id: 1,
      name: "harman",
      marks: 90,
      course: "BCA",
      attendance: 80,
    },
    {
      id: 2,
      name: "aman",
      marks: 89,
      course: "BCA",
      attendance: 70,
    },
    {
      id: 3,
      name: "preet",
      marks: 98,
      course: "MBA",
      attendance: 70,
    },
    {
      id: 4,
      name: "harneet",
      marks: 75,
      course: "MCA",
      attendance: 49,
    },
    {
      id: 5,
      name: "kirat",
      marks: 46,
      course: "MBA",
      attendance: 56,
    },
  ];


  // ---------------- STATUS FUNCTION ----------------

  const getStatus = (student) => {

    if (student.marks < 50) {
      return "Fail";
    }

    if (student.attendance < 75) {
      return "Fail due to attendance";
    }

    return "Pass";
  };


  // ---------------- COUNTER ----------------

  const [count, setCount] = useState(0);


  // Increase by 1
  const increment = () => {
    setCount(count + 1);
  };


  // Decrease by 1
  const decrement = () => {
    setCount(count - 1);
  };


  // Increase by 5
  const increaseByFive = () => {
    setCount(count + 5);
  };


  // ---------------- RETURN ----------------

  return (
    <div className="container">

      {/* STUDENT TABLE */}

      <h1>Student Results</h1>

      <table>

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Marks</th>
            <th>Course</th>
            <th>Attendance</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>

          {students.map((student) => (

            <tr key={student.id}>

              <td>{student.id}</td>

              <td>{student.name}</td>

              <td>{student.marks}</td>

              <td>{student.course}</td>

              <td>{student.attendance}%</td>

              <td>{getStatus(student)}</td>

            </tr>

          ))}

        </tbody>

      </table>


      {/* COUNTER APPLICATION */}

      <div className="counter">

        <h1>Counter Application</h1>

        <h2>{count}</h2>

        <button onClick={increment}>
          Increment
        </button>

        <button onClick={decrement}>
          Decrement
        </button>

        <button onClick={increaseByFive}>
          Increase by 5
        </button>

      </div>

    </div>
  );
}

export default App;