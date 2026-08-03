import { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [uid, setUid] = useState("");
  const [section, setSection] = useState("");
  const [group, setGroup] = useState("");

  const [student, setStudent] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    setStudent({
      name,
      uid,
      section,
      group,
    });

    setName("");
    setUid("");
    setSection("");
    setGroup("");
  };

  return (
    <div className="container">
      <div className="card">

        <h2>Student Registration Form</h2>

        <form onSubmit={handleSubmit}>

          <label>Name</label>
          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label>UID</label>
          <input
            type="text"
            placeholder="Enter UID"
            value={uid}
            onChange={(e) => setUid(e.target.value)}
          />

          <label>Section</label>
          <input
            type="text"
            placeholder="Enter Section"
            value={section}
            onChange={(e) => setSection(e.target.value)}
          />

          <label>Group</label>
          <input
            type="text"
            placeholder="Enter Group"
            value={group}
            onChange={(e) => setGroup(e.target.value)}
          />

          <button type="submit">Submit</button>

        </form>

        {student && (
          <div className="result">
            <h3>Student Details</h3>

            <p><b>Name :</b> {student.name}</p>
            <p><b>UID :</b> {student.uid}</p>
            <p><b>Section :</b> {student.section}</p>
            <p><b>Group :</b> {student.group}</p>

          </div>
        )}

      </div>
    </div>
  );
}

export default App;