import "./App.css";

function App() {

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
    <div className="container">

      <h1>Student Directory</h1>

      <div className="cards">

        {students.map((student, index) => (

          <div className="card" key={index}>

            <div className="avatar">
              {student.name.charAt(0)}
            </div>

            <h2>{student.name}</h2>

            <p className="course">PROFILE CARD</p>

            <div className="details">

              <div className="box">
                🎂 Age: {student.age}
              </div>

              <div className="box">
                🎓 {student.course}
              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default App;