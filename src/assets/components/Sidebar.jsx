
function Sidebar({ page, setPage }) {
  return (
    <aside className="sidebar">
      <h3>MENU</h3>

      <button
        className={page === "Dashboard" ? "active" : ""}
        onClick={() => setPage("Dashboard")}
      >
        🏠 Dashboard
      </button>

      <button
        className={page === "Add Student" ? "active" : ""}
        onClick={() => setPage("Add Student")}
      >
        ➕ Add Student
      </button>

      <button
        className={page === "Student List" ? "active" : ""}
        onClick={() => setPage("Student List")}
      >
        📋 Student List
      </button>
    </aside>
  );
}

export default Sidebar;
