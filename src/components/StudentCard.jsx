import "../styles/StudentCard.css";

function StudentCard() {
  return (
    <div className="student-card">
      <h3>Reeshank</h3>

      <p>
        <strong>Roll No:</strong> 2311CS010090
      </p>

      <p>
        <strong>Department:</strong> CSE
      </p>

      <p>
        <strong>Year:</strong> 3
      </p>

      <p>
        <strong>CGPA:</strong> 8.9
      </p>

      <p>
        <strong>Email:</strong> reeshank@gmail.com
      </p>

      <button>Edit</button>
      <button>Delete</button>
    </div>
  );
}

export default StudentCard;
