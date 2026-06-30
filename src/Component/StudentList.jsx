import StudentCard from "./StudentCard";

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