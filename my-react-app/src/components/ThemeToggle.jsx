/*
Program name: ThemeToggle.jsx
Description: Icon button in the desktop header that switches between the light and dark
   theme. It shows a moon in light mode and a sun in dark mode.
Author: Exanes, Evan Prens
Date Compiled: 12/03/2026
======================================================================
Date           Description                      Programmer name
======================================================================
12/03/2026     Initial Implementation           EPPE
======================================================================
*/

// Icon button for the theme. The label stays "Dark theme" and aria-pressed says if it is on.
const ThemeToggle = ({ darkMode, onToggle, className }) => {
  return (
    <button type="button" className={className} onClick={onToggle} aria-pressed={darkMode} aria-label="Dark theme">
      {/* Sun when the theme is dark, moon when it is light (the mode you can switch to). */}
      {darkMode ? (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
      )}
    </button>
  )
}

export default ThemeToggle
