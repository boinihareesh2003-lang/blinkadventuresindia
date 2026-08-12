import { Link } from 'react-router-dom';

function Breadcrumbs({ items }) {
  if (!items || items.length === 0) return null;

  return (
    <nav className="mb-6 flex text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
      <ol className="inline-flex flex-wrap items-center gap-1.5 sm:gap-2">
        <li className="inline-flex items-center">
          <Link to="/" className="transition hover:text-[#FF9800]">
            Home
          </Link>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={index} className="inline-flex items-center">
              <span className="mr-1.5 sm:mr-2 text-slate-600">/</span>
              {isLast ? (
                <span className="text-[#FF9800] truncate max-w-[200px] sm:max-w-xs">{item.name}</span>
              ) : (
                <Link to={item.to} className="transition hover:text-[#FF9800]">
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default Breadcrumbs;
