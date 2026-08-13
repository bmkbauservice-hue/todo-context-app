function Nav({ isDark, toggleDark }) {
  return (
    <nav className="nav">
      <h2>ToDo-App</h2>

      <button type="button" onClick={toggleDark}>
        {isDark ? "☀️ Heller Modus" : "🌙 Dunkler Modus"}
      </button>
    </nav>
  );
}

export default Nav;