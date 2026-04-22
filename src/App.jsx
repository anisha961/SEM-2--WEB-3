import { useState } from "react";
import Header from "./components/Header";
import StudentTable from "./components/StudentTable";
import AddStudentForm from "./components/AddStudentForm";
import "./index.css";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Anisha", score: 45 },
    { id: 2, name: "Bidu", score: 30 },
  ]);

  const updateScore = (id, newScore) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, score: newScore } : s))
    );
  };

  const addStudent = (name, score) => {
    const newStudent = {
      id: Date.now(),
      name,
      score,
    };
    setStudents((prev) => [...prev, newStudent]);
  };

  return (
    <div>
      <Header />
      <StudentTable students={students} updateScore={updateScore} />
      <AddStudentForm addStudent={addStudent} />
    </div>
  );
}

export default App;
