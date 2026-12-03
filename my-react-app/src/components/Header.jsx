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
12/03/2026     Restyled in APC blue and gold    EPPE
======================================================================
*/

import { NavLink } from 'react-router-dom'
import headerStyles from './Header.module.css'

// Class name for a page link. NavLink tells us when the link is the current page.
const linkClass = ({ isActive }) =>
  isActive ? `${headerStyles.link} ${headerStyles.active}` : headerStyles.link

// Navigation bar. NavLink changes the page without a reload and marks the current one.
const Header = ({ darkMode, onToggleTheme }) => {
  return (
    <nav className={headerStyles.navbar} aria-label="Main">
      <span className={headerStyles.brand}>Evan Exanes</span>
      <div className={headerStyles.links}>
        <NavLink to="/" end className={linkClass}>Home</NavLink>
        <NavLink to="/projects" className={linkClass}>Projects</NavLink>
        <NavLink to="/contact" className={linkClass}>Contact</NavLink>
      </div>
      <button type="button" className="btn btn-secondary" onClick={onToggleTheme}>
        {darkMode ? 'Light mode' : 'Dark mode'}
      </button>
    </nav>
  )
}

export default Header
