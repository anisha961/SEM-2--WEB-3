import { useState } from "react";

function StudentRow({ student, updateScore }) {
  const [newScore, setNewScore] = useState(student.score);

  const status = student.score >= 40 ? "Pass" : "Fail";
  const statusClass = student.score >= 40 ? "pass" : "fail";

  return (
    <tr>
      <td>{student.name}</td>
      <td>{student.score}</td>
      <td className={statusClass}>{status}</td>
      <td>
        <input
          type="number"
          value={newScore}
          onChange={(e) => setNewScore(Number(e.target.value))}
        />
        <button onClick={() => updateScore(student.id, newScore)}>Save</button>
      </td>
    </tr>
  );
}

export default StudentRow;
