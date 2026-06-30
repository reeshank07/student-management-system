import StudentCard from "./StudentCard";
import "../styles/StudentList.css";

function StudentList() {
  return (
    <div className="student-list">
      <h2>Student List</h2>

      <StudentCard />
      <StudentCard />
      <StudentCard />
    </div>
  );
}

export default StudentList;
