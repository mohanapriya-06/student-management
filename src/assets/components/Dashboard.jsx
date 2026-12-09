
function Dashboard({ students = [] }) {
  const male = students.filter(
    (s) => s.gender === "Male"
  ).length;

  const female = students.filter(
    (s) => s.gender === "Female"
  ).length;

  return (
    <section>
      <h2>Dashboard</h2>
      <p className="subtitle">Student Management Overview</p>

      <div className="dashboard-cards">
        <div className="card blue">
          <h3>Total Students</h3>
          <p>{students.length}</p>
        </div>

        <div className="card green">
          <h3>Male Students</h3>
          <p>{male}</p>
        </div>

        <div className="card pink">
          <h3>Female Students</h3>
          <p>{female}</p>
        </div>
      </div>

      <div className="welcome">
        <h2>Welcome to Student Management System!</h2>
        <p>Manage student details easily in one place.</p>
      </div>
    </section>
  );
}

export default Dashboard;
