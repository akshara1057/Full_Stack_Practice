function Sidebar({changePage}){

    return(

        <aside className="sidebar">

            <button onClick={()=>changePage("students")}>
                👩‍🎓 Students
            </button>

            <button onClick={()=>changePage("attendance")}>
                📊 Attendance
            </button>

        </aside>

    );

}

export default Sidebar;