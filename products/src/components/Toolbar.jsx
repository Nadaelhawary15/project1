function Toolbar({ tags, activeTag, onTagChange, sortOrder, onSortChange }) {
  return (
    <div className="toolbar">
      <div className="aisles">
        <button
          className={`aisle-chip ${activeTag === "all" ? "is-active" : ""}`}
          onClick={() => onTagChange("all")}
        >
          All
        </button>
        {tags.map((tag) => (
          <button
            key={tag}
            className={`aisle-chip ${activeTag === tag ? "is-active" : ""}`}
            onClick={() => onTagChange(tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="sort-toggle">
        <button
          className={sortOrder === "asc" ? "is-active" : ""}
          onClick={() => onSortChange("asc")}
        >
          Price ↑
        </button>
        <button
          className={sortOrder === "desc" ? "is-active" : ""}
          onClick={() => onSortChange("desc")}
        >
          Price ↓
        </button>
      </div>
    </div>
  );
}

export default Toolbar;