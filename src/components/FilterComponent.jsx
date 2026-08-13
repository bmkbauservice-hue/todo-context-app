import { useTodos } from "../context/TodoContext.jsx";

function FilterComponent() {
  const { filter, setFilter } = useTodos();

  return (
    <div className="filter-buttons">
      <button
        type="button"
        className={filter === "all" ? "active" : ""}
        onClick={() => setFilter("all")}
      >
        Alle
      </button>

      <button
        type="button"
        className={filter === "open" ? "active" : ""}
        onClick={() => setFilter("open")}
      >
        Offen
      </button>

      <button
        type="button"
        className={filter === "completed" ? "active" : ""}
        onClick={() => setFilter("completed")}
      >
        Erledigt
      </button>
    </div>
  );
}

export default FilterComponent;