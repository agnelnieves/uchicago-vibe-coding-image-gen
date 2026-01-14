import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <span className="logo-icon">✦</span>
        </div>
        <h1 className="title">Image Generator</h1>
        <p className="subtitle">Transform your ideas into stunning visuals with AI</p>
      </div>
    </header>
  );
}

export default Header;


