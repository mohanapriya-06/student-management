
import { useEffect, useState } from "react";

function Studentform({ addStudent, editStudent }) {
  const [form, setForm] = useState({
    name: "",
    rollNo: "",
    email: "",
    department: "",
    gender: "",
    phone: ""
  });

  useEffect(() => {
    if (editStudent) {
      setForm({
        name: editStudent.name || "",
        rollNo: editStudent.rollNo || "",
        email: editStudent.email || "",
        department: editStudent.department || "",
        gender: editStudent.gender || "",
        phone: editStudent.phone || ""
      });
    } else {
      setForm({
        name: "",
        rollNo: "",
        email: "",
        department: "",
        gender: "",
        phone: ""
      });
    }
  }, [editStudent]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!Object.values(form).every((value) => value.trim())) {
      alert("Please fill all fields");
      return;
    }

    addStudent(form);

    setForm({
      name: "",
      rollNo: "",
      email: "",
      department: "",
      gender: "",
      phone: ""
    });

    alert(editStudent ? "Student updated successfully!" : "Student added successfully!");
  };

  return (
    <section>
      <h2>{editStudent ? "Edit Student" : "Add Student"}</h2>

      <form className="student-form" onSubmit={handleSubmit}>
        <label>Student Name</label>
        <input
          name="name"
          placeholder="Enter student name"
          value={form.name}
          onChange={handleChange}
        />

        <label>Roll Number</label>
        <input
          name="rollNo"
          placeholder="Enter roll number"
          value={form.rollNo}
          onChange={handleChange}
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={form.email}
          onChange={handleChange}
        />

        <label>Department</label>
        <select
          name="department"
          value={form.department}
          onChange={handleChange}
        >
          <option value="">Select Department</option>
          <option value="BCA">BCA</option>
          <option value="BSc IT">BSc IT</option>
          <option value="BSc CS">BSc CS</option>
          <option value="BCom">BCom</option>
          <option value="MCA">MCA</option>
        </select>

        <label>Gender</label>
        <select
          name="gender"
          value={form.gender}
          onChange={handleChange}
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>

        <label>Phone Number</label>
        <input
          type="tel"
          name="phone"
          placeholder="Enter phone number"
          value={form.phone}
          onChange={handleChange}
        />

        <button type="submit" className="submit-btn">
          {editStudent ? "Update Student" : "Add Student"}
        </button>
      </form>
    </section>
  );
}

export default Studentform;
