export function Breadcrumbs({ items = [] }) {
  if (!items || items.length < 2) return null;

  return (
    <nav className="breadcrumbs" aria-label="Đường dẫn trang">
      <ol className="breadcrumbs__list">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.href}-${index}`} className="breadcrumbs__item">
              {isLast ? (
                <span className="breadcrumbs__current" aria-current="page">
                  {item.name}
                </span>
              ) : (
                <>
                  <a href={item.href} className="breadcrumbs__link">
                    {item.name}
                  </a>
                  <span className="breadcrumbs__separator" aria-hidden="true">/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
