// The top bar
function Navbar({ currentPage, onNavigate }) 
{
  const pages = ['Home', 'Workouts', 'Goals', 'Progress', 'Meals', 'Videos', 'Saved'];

  return (
    <nav className="navbar">
      <span className="logo">FitTrack</span>

      <div className="nav-links">
        {pages.map((page) => (
          <button
            key={page}
            className="nav-link"
            aria-current={page === currentPage ? 'page' : undefined}
            onClick={() => onNavigate(page)}
          >
            {page}
          </button>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;
