import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import StudentList from "./components/StudentList";
import Attendance from "./components/Attendance";

function App() {

  const [page, setPage] = useState("students");

  return (
    <>
      <Header />

      <div className="layout">

        <Sidebar changePage={setPage} />

        <div className="content">

          {page === "students" ? (
            <StudentList />
          ) : (
            <Attendance />
          )}

        </div>

      </div>
    </>
  );
}

export default App;