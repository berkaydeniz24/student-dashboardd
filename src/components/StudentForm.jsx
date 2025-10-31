import { useState } from "react";

export default function StudentForm({ onAdd, existingNames = [] }) {
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("");
  const [error, setError] = useState("");

  function validate() {
    const n = name.trim();
    if (!n) return "Name is required.";
    if (existingNames.some((x) => x.toLowerCase() === n.toLowerCase())) {
      return "A student with this name already exists.";
    }
    if (grade === "" || Number.isNaN(Number(grade))) {
      return "Grade must be a number.";
    }
    const g = Number(grade);
    if (g < 0 || g > 100) return "Grade must be between 0 and 100.";
    return "";
  }

  function handleSubmit(e) {
    e.preventDefault();
    const msg = validate();
    if (msg) {
      setError(msg);
      return;
    }
    setError("");

    const newStudent = {
      id: Date.now(),
      name: name.trim(),
      grade: Number(grade),
    };

    onAdd?.(newStudent);
    setName("");
    setGrade("");
  }

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <input
        className="input"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        aria-label="Student name"
      />
      <input
        className="input input-grade"
        placeholder="Grade (0–100)"
        value={grade}
        onChange={(e) => setGrade(e.target.value)}
        aria-label="Student grade"
        inputMode="numeric"
      />
      <button className="btn" type="submit">
        Add
      </button>
      {error && <span className="form-error">{error}</span>}
    </form>
  );
}
