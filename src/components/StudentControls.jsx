
export default function StudentControls({
  filter,
  onChangeFilter,
  search,
  onChangeSearch,
  sortOrder,
  onToggleSort,
}) {
  return (
    <div className="controls">
      <div className="filters">
        <button
          type="button"
          className={`filter-btn ${filter === "all" ? "active" : ""}`}
          onClick={() => onChangeFilter?.("all")}
        >
          all
        </button>
        <button
          type="button"
          className={`filter-btn ${filter === "pass" ? "active" : ""}`}
          onClick={() => onChangeFilter?.("pass")}
        >
          pass
        </button>
        <button
          type="button"
          className={`filter-btn ${filter === "fail" ? "active" : ""}`}
          onClick={() => onChangeFilter?.("fail")}
        >
          fail
        </button>
      </div>

      <input
        className="input search"
        placeholder="Search by name"
        value={search}
        onChange={(e) => onChangeSearch?.(e.target.value)}
      />

      <button
        type="button"
        className="btn sort-btn"
        onClick={onToggleSort}
      >
        Sort: {sortOrder === "desc" ? "High → Low" : "Low → High"}
      </button>
    </div>
  );
}
