import StudentItem from "./StudentItem.jsx";

export default function StudentList({ students, onDelete, emptyMessage }) {
  // Eğer students undefined veya boşsa
  if (!students || students.length === 0) {
    return (
      emptyMessage ?? (
        <p className="no-data">No students yet — use the form above.</p>
      )
    );
  }

  return (
    <ul className="student-list">
      {students.map((student) => (
        <StudentItem
          key={student.id}
          student={student}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
