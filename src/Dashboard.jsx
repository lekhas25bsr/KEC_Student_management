function Dashboard({ students, onNavigate }) {
  const averageAge =
    students.length === 0
      ? 0
      : Math.round(
          students.reduce((total, student) => total + Number(student.age || 0), 0) /
            students.length
        );

  const latestStudent = students[0];

  return (
    <div className="dashboard">
      <div className="stats-grid">
        <div className="stat-card">
          <p className="eyebrow">Total Students</p>
          <strong>{students.length}</strong>
        </div>
        <div className="stat-card">
          <p className="eyebrow">Average Age</p>
          <strong>{averageAge || "-"}</strong>
        </div>
        <div className="stat-card">
          <p className="eyebrow">Latest Entry</p>
          <strong>{latestStudent ? latestStudent.name : "None"}</strong>
        </div>
      </div>

      <div className="dashboard-panel">
        <div>
          <p className="eyebrow">Quick view</p>
          <h2>Recently Added Students</h2>
        </div>
        <button
          type="button"
          className="primary-btn"
          onClick={() => onNavigate("students")}
        >
          Manage Students
        </button>
      </div>

      <div className="recent-list">
        {students.slice(0, 5).map((student) => (
          <div className="recent-row" key={student.id}>
            <div>
              <strong>{student.name}</strong>
              <span>{student.email}</span>
            </div>
            <span>{student.age} yrs</span>
          </div>
        ))}

        {students.length === 0 && (
          <div className="empty-state">No students available.</div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
