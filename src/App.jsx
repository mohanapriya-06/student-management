
import { useState } from "react";

import Navbar from "./assets/components/Navbar";
import Sidebar from "./assets/components/Sidebar";
import Dashboard from "./assets/components/Dashboard";
import Studentform from "./assets/components/Studentform";
import StudentList from "./assets/components/StudentList";
import Footer from "./assets/components/Footer";

import "./App.css";

function App() {

  // Default Student Details
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Priya",
      rollNo: "101",
      email: "priya@gmail.com",
      department: "BSc IT",
      gender: "Female",
      phone: "9876543210"
    },
    {
      id: 2,
      name: "Divya",
      rollNo: "102",
      email: "divya@gmail.com",
      department: "BCA",
      gender: "Female",
      phone: "9876543211"
    },
    {
      id: 3,
      name: "Kaviya",
      rollNo: "103",
      email: "kaviya@gmail.com",
      department: "BSc CS",
      gender: "Female",
      phone: "9876543212"
    }
  ]);

  const [page, setPage] = useState("Dashboard");
  const [editStudent, setEditStudent] = useState(null);

  // Add or Update Student
  const addStudent = (student) => {

    if (editStudent) {

      setStudents((prev) =>
        prev.map((s) =>
          s.id === editStudent.id
            ? { ...student, id: s.id }
            : s
        )
      );

      setEditStudent(null);

    } else {

      setStudents((prev) => [
        ...prev,
        { ...student, id: Date.now() }
      ]);

    }

    setPage("Student List");
  };

  // Delete Student
  const deleteStudent = (id) => {

    setStudents((prev) =>
      prev.filter((student) => student.id !== id)
    );

  };

  // Edit Student
  const edit = (student) => {

    setEditStudent(student);
    setPage("Add Student");

  };

  // Change Page
  const changePage = (newPage) => {

    setEditStudent(null);
    setPage(newPage);

  };

  return (
    <div className="app">

      <Navbar />

      <div className="main-layout">

        <Sidebar
          page={page}
          setPage={changePage}
        />

        <main className="content">

          {page === "Dashboard" && (
            <Dashboard students={students} />
          )}

          {page === "Add Student" && (
            <Studentform
              addStudent={addStudent}
              editStudent={editStudent}
            />
          )}

          {page === "Student List" && (
            <StudentList
              students={students}
              deleteStudent={deleteStudent}
              editStudent={edit}
            />
          )}

        </main>

      </div>

      <Footer />

    </div>
  );
}

export default App;
