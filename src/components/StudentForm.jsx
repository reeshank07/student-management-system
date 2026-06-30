import "../styles/StudentForm.css";

function StudentForm() {
  return (
    <div className="student-form">
      <h2>Add Student</h2>

      <form>
        <input type="text" placeholder="Student Name" />
        <input type="text" placeholder="Roll Number" />
        <input type="text" placeholder="Department" />
        <input type="number" placeholder="Year" />
        <input type="number" step="0.01" placeholder="CGPA" />
        <input type="email" placeholder="Email" />

        <button type="submit">Add Student</button>
      </form>
    </div>
  );
}

export default StudentForm;
