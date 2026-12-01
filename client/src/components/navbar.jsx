// The top bar. It gets two props from App:
//   currentPage - the page being shown, so we can highlight its link
//   onNavigate  - a function to call when a link is clicked
function Navbar({ currentPage, onNavigate }) {
  const pages = ['Home', 'Workouts', 'Goals', 'Progress', 'Meals'];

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
