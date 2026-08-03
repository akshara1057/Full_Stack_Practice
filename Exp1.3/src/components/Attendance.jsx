function Attendance() {

  const students = [
    {
      name: "Akshara",
      attendance: 92
    },
    {
      name: "Arsh Ashish Saxena",
      attendance: 88
    },
    {
      name: "Harshita",
      attendance: 95
    },
    {
      name: "Akshay",
      attendance: 81
    },
    {
      name: "Abhyuday",
      attendance: 90
    }
  ];

  return (
    <>
      <h1>Attendance Dashboard</h1>

      {students.map((student, index) => (
        <div className="progressCard" key={index}>

          <h3>{student.name}</h3>

          <div className="progress">
            <div
              className="fill"
              style={{ width: student.attendance + "%" }}
            >
              {student.attendance}%
            </div>
          </div>

        </div>
      ))}
    </>
  );
}

export default Attendance;