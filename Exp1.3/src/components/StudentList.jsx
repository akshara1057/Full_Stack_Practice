function StudentList() {

  const students = [
    {
      name: "Akshara",
      age: 20,
      course: "B.E CSE"
    },
    {
      name: "Arsh Ashish Saxena",
      age: 20,
      course: "B.E CSE"
    },
    {
      name: "Harshita",
      age: 20,
      course: "B.E CSE-IT"
    },
    {
      name: "Akshay",
      age: 20,
      course: "B.Tech AI"
    },
    {
      name: "Abhyuday",
      age: 22,
      course: "B.Sc Data Science"
    }
  ];

  return (
    <>
      <h1>Student Directory</h1>

      <div className="studentGrid">
        {students.map((student, index) => (
          <div className="studentCard" key={index}>

            <div className="avatar">
              {student.name.charAt(0)}
            </div>

            <h2>{student.name}</h2>

            <p>{student.course}</p>

            <p>🎂 Age: {student.age}</p>

          </div>
        ))}
      </div>
    </>
  );
}

export default StudentList;