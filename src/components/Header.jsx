import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="6" fill="white" />
            <path d="M8 12h16M8 16h16M8 20h10" stroke="#667eea" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span>Label Resizer</span>
        </div>
        <nav className="nav">
          <a href="#features">Features</a>
          <a href="#how-to">How to Use</a>
        </nav>
      </div>
    </header>
  )
}

export default Header
