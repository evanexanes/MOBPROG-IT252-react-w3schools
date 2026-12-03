/*
Program name: Header.jsx
Description: Navigation bar of the portfolio: my name, the page links and the light or dark
   theme button. Styled with Header.module.css.
Author: Exanes, Evan Prens
Date Compiled: 12/03/2026
======================================================================
Date           Description                      Programmer name
======================================================================
12/03/2026     Initial Implementation           EPPE
12/03/2026     Added Step 7 nav and links       EPPE
======================================================================
*/


import { Link } from 'react-router-dom'
import headerStyles from './Header.module.css'

// Navigation bar. Router Links change the page without a full reload.
const Header = ({ darkMode, onToggleTheme }) => {
  const linkStyle = { color: 'white', marginRight: '15px' }

  return (
    <nav className={headerStyles.navbar}>
      <h2>Evan Exanes | APC</h2>
      <div>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/projects" style={linkStyle}>Projects</Link>
        <Link to="/contact" style={linkStyle}>Contact</Link>
        <button onClick={onToggleTheme}>
          {darkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>
    </nav>
  )
}

export default Header
