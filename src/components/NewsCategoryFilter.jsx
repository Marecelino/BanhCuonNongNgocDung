export function NewsCategoryFilter({ categories = [], activeCategory = 'all', onChange }) {
  return (
    <div className="news-filter" role="group" aria-label="Lọc bài viết theo danh mục">
      <button
        type="button"
        className={`news-filter__btn ${activeCategory === 'all' ? 'is-active' : ''}`.trim()}
        aria-pressed={activeCategory === 'all'}
        onClick={() => onChange('all')}
      >
        Tất cả
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          type="button"
          className={`news-filter__btn ${activeCategory === cat.id ? 'is-active' : ''}`.trim()}
          aria-pressed={activeCategory === cat.id}
          onClick={() => onChange(cat.id)}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}
