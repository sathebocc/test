import React, { useEffect, useState } from "react";

function StudentList() {
  const [students, setStudents] = useState([]);

 useEffect(() => {
    fetch("http://127.0.0.1:8000/students/")
      .then((res) => res.json())
      .then((data) => setStudents(data));
  }, []);

  return (
    <div>
      <h2>Students</h2>
      {students.map((student) => (
        <div key={student.id}>
          {student.name} - {student.email}
        </div>
      ))}
    </div>
  );
}

export default StudentList;