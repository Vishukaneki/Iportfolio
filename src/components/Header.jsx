
function Header({ children }) {
  return (
    <header className="Header">
      <img src="/cursors/website_icon 1.ico" className="logo1" />

      <nav className="nav-links">
        <a href="#about" className="nav-link">About Me</a>
        <a href="#projects" className="nav-link">My Stack</a>
        <a href="#contact" className="nav-link">Find Me</a>
      </nav>

      {children}
    </header>
  );
}

export default Header;
