function StudentCard({ student }) {

  return (
    <div className="card">

      <div className="heading">
        🎓 Student Profile
      </div>

      <div className="box">
        👤 <b>Name:</b> {student.name}
      </div>

      <div className="box">
        🎂 <b>Age:</b> {student.age}
      </div>

      <div className="box">
        📚 <b>Course:</b> {student.course}
      </div>

      <div className="box">
        ⭐ <b>Grade:</b> {student.grade}
      </div>

    </div>
  );
}

export default StudentCard;