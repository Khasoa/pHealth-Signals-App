function CategoryFilter({ categories, activeCategory, onSelect }) {
  return (
    <div className="category-pills">
      {categories.map((cat) => (
        <button
          key={cat}
          className={`pill ${cat === activeCategory ? "active" : ""}`}
          onClick={() => onSelect(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;