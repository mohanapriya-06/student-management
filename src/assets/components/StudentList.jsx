
function StudentList({ students = [], deleteStudent, editStudent }) {
  return (
    <section>
      <h2>Student List</h2>
      <p className="subtitle">View and manage student details</p>

      {students.length === 0 ? (
        <div className="empty">
          <h3>No Students Added Yet!</h3>
          <p>Go to Add Student to enter student details.</p>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Gender</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.rollNo}</td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.department}</td>
                  <td>{student.gender}</td>
                  <td>{student.phone}</td>
                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => editStudent(student)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => {
                        if (window.confirm("Delete this student?")) {
                          deleteStudent(student.id);
                        }
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default StudentList;
