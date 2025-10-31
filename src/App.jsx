import { useMemo, useState } from "react";
import "./styles/lab-styles.css";

import StudentList from "./components/StudentList.jsx";
import StudentForm from "./components/StudentForm.jsx";
import StudentControls from "./components/StudentControls.jsx";

const initialStudents = [
  { id: 1, name: "Ali", grade: 85 },
  { id: 2, name: "Siti", grade: 72 },
  { id: 3, name: "Rahim", grade: 55 },
];

export default function App() {
  const [students, setStudents] = useState(initialStudents);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("desc");

  // Yeni öğrenci ekleme
  function addStudent(newStudent) {
    setStudents((prev) => [...prev, newStudent]);
  }

  // Öğrenci silme
  function deleteStudent(id) {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  }

  // Filtre / arama / sıralama uygulanmış görünür liste
  const visibleStudents = useMemo(() => {
    let list = [...students];

    if (filter === "pass") list = list.filter((s) => s.grade >= 60);
    else if (filter === "fail") list = list.filter((s) => s.grade < 60);

    const q = search.trim().toLowerCase();
    if (q) list = list.filter((s) => s.name.toLowerCase().includes(q));

    list.sort((a, b) =>
      sortOrder === "desc" ? b.grade - a.grade : a.grade - b.grade
    );

    return list;
  }, [students, filter, search, sortOrder]);

  const emptyMessage =
    search.trim() && visibleStudents.length === 0 ? (
      <p className="no-data">
        No students match “<em>{search.trim()}</em>”
      </p>
    ) : null;

  const stats = useMemo(() => {
    const total = students.length;
    const pass = students.filter((s) => s.grade >= 60).length;
    const fail = total - pass;
    return { total, pass, fail };
  }, [students]);

  // ⬇️⬇️⬇️ TAM BURASI ÇAĞRILAN KISIM — ÖNCEKİNDE KESİLMİŞTİ ⬇️⬇️⬇️
  return (
    <div className="app">
      <h1 className="header">Student Dashboard</h1>

      {/* Form */}
      <StudentForm
        onAdd={addStudent}
        existingNames={students.map((s) => s.name)}
      />

      {/* Filtre / Arama / Sıralama kontrol paneli */}
      <StudentControls
        filter={filter}
        onChangeFilter={setFilter}
        search={search}
        onChangeSearch={setSearch}
        sortOrder={sortOrder}
        onToggleSort={() =>
          setSortOrder((prev) => (prev === "desc" ? "asc" : "desc"))
        }
      />

      {/* İstatistik gösterimi */}
      <div className="stats">
        Total: {stats.total} • Pass: {stats.pass} • Fail: {stats.fail}
      </div>

      {/* 🔥 Öğrenci Listesi – işte bu satır olmalıydı */}
      <StudentList
        students={visibleStudents}
        onDelete={deleteStudent}
        emptyMessage={emptyMessage}
      />
    </div>
  );
}
