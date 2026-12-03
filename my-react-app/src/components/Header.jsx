/*
Program name: Header.jsx
Description: Navigation bar of the portfolio. Desktop shows the page links and a theme icon.
   At tablet and phone width the links move into a slide-in menu drawer opened by a Menu
   button, and the theme becomes a switch inside the drawer.
Author: Exanes, Evan Prens
Date Compiled: 12/03/2026
======================================================================
Date           Description                      Programmer name
======================================================================
12/03/2026     Initial Implementation           EPPE
12/03/2026     Added Step 7 nav and links       EPPE
12/03/2026     Restyled in APC blue and gold    EPPE
12/03/2026     Added menu drawer and switch     EPPE
======================================================================
*/

import { useCallback, useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import headerStyles from './Header.module.css'
import ThemeToggle from './ThemeToggle'

// The pages of the site. Both the desktop links and the drawer links come from this list.
const pages = [
  { to: '/', label: 'Home', end: true },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' }
]

// Class name for a desktop link. NavLink tells us when the link is the current page.
const linkClass = ({ isActive }) =>
  isActive ? `${headerStyles.link} ${headerStyles.active}` : headerStyles.link

// Class name for a drawer link, with the same current page marker.
const drawerLinkClass = ({ isActive }) =>
  isActive ? `${headerStyles.drawerLink} ${headerStyles.drawerActive}` : headerStyles.drawerLink

// Navigation bar with the menu drawer.
const Header = ({ darkMode, onToggleTheme }) => {
  const [open, setOpen] = useState(false)
  const menuButtonRef = useRef(null)
  const drawerRef = useRef(null)

  // Close the drawer and, unless a link was chosen, give focus back to the Menu button.
  const closeMenu = useCallback((returnFocus = true) => {
    setOpen(false)
    if (returnFocus && menuButtonRef.current) menuButtonRef.current.focus()
  }, [])

  // A drawer link was chosen: close the drawer and move focus to the page content.
  const handleLinkClick = () => {
    setOpen(false)
    const main = document.getElementById('main')
    if (main) main.focus()
  }

  // While the drawer is open: lock page scroll, focus the first link, close on Escape,
  // keep Tab inside the drawer, and close if the window grows to desktop width.
  useEffect(() => {
    if (!open) return undefined
    const drawer = drawerRef.current
    const previousOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    drawer.querySelector('a').focus()

    const handleKey = (e) => {
      if (e.key === 'Escape') closeMenu()
      if (e.key === 'Tab') {
        const items = drawer.querySelectorAll('a[href], button')
        const first = items[0]
        const last = items[items.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', handleKey)

    const wide = window.matchMedia('(min-width: 1025px)')
    const handleWide = (e) => { if (e.matches) setOpen(false) }
    wide.addEventListener('change', handleWide)

    return () => {
      document.documentElement.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKey)
      wide.removeEventListener('change', handleWide)
    }
  }, [open, closeMenu])

  return (
    <>
      <nav className={headerStyles.navbar} aria-label="Main">
        <span className={headerStyles.brand}>Evan Exanes</span>

        {/* Desktop: page links and the theme icon */}
        <div className={headerStyles.links}>
          {pages.map((page) => (
            <NavLink key={page.to} to={page.to} end={page.end} className={linkClass}>{page.label}</NavLink>
          ))}
        </div>
        <ThemeToggle darkMode={darkMode} onToggle={onToggleTheme} className={headerStyles.themeIcon} />

        {/* Tablet and phone: one Menu button with a three-bar icon and a visible label */}
        <button
          ref={menuButtonRef}
          type="button"
          className={headerStyles.menuButton}
          aria-expanded={open}
          aria-controls="site-drawer"
          onClick={() => setOpen(true)}
        >
          <span className={headerStyles.bars} aria-hidden="true">
            <span /><span /><span />
          </span>
          Menu
        </button>
      </nav>

      {/* Dark area behind the open drawer; a click on it closes the menu */}
      <div
        className={open ? `${headerStyles.shade} ${headerStyles.shadeOpen}` : headerStyles.shade}
        onClick={() => closeMenu()}
        aria-hidden="true"
      />

      <div
        id="site-drawer"
        ref={drawerRef}
        className={open ? `${headerStyles.drawer} ${headerStyles.drawerOpen}` : headerStyles.drawer}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
      >
        <div className={headerStyles.drawerTop}>
          <span className={headerStyles.drawerBrand}>Evan Exanes</span>
          <button type="button" className={headerStyles.closeButton} onClick={() => closeMenu()} aria-label="Close menu">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" focusable="false">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <nav aria-label="Pages" className={headerStyles.drawerNav}>
          {pages.map((page) => (
            <NavLink key={page.to} to={page.to} end={page.end} className={drawerLinkClass} onClick={handleLinkClick}>
              {page.label}
            </NavLink>
          ))}
        </nav>

        {/* Theme as a switch row at the bottom of the drawer */}
        <button type="button" className={headerStyles.drawerTheme} aria-pressed={darkMode} onClick={onToggleTheme}>
          <span>Dark theme</span>
          <span className={headerStyles.switch} aria-hidden="true" />
        </button>
      </div>
    </>
  )
}

export default Header
