// Header: The hero banner at the top

function Header() {
  return (
    <header className="header">
      <div className="header-logo">pH</div>
      <h1>Health Signals</h1>
      <p className="tagline">
        Mapping signals across public health systems
      </p>
      <p className="header-description">
        A curated platform that organizes public health research around surveillance, 
        exposure, and system-level signals — including biological indicators — to show 
        how evidence moves through data and population health systems.
      </p>
    </header>
  );
}

export default Header;