import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <h2>Kam.</h2>
      </div>

      <ul className="nav-links">
        <li><a href="#about">About</a></li>
        <li><a href="#topics">Topics</a></li>
        <li><a href="#videos">Videos</a></li>
        <li><a href="#session">Session</a></li>
      </ul>

      <button className="nav-btn">Book a Session</button>
    </nav>
  );
}

export default Navbar;