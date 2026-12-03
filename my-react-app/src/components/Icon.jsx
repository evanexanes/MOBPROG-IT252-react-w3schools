/*
Program name: Icon.jsx
Description: Small line icons drawn as inline SVG. They are decoration: the text next to them
   (or an aria-label on the button) carries the meaning.
Author: Exanes, Evan Prens
Date Compiled: 12/03/2026
======================================================================
Date           Description                      Programmer name
======================================================================
12/03/2026     Initial Implementation           EPPE
======================================================================
*/

// The drawing of each icon (24 x 24 grid, stroked, no fill).
const shapes = {
  mail: (<><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></>),
  linkedin: (<><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>),
  github: (<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />),
  code: (<><path d="m16 18 6-6-6-6" /><path d="m8 6-6 6 6 6" /></>),
  check: (<path d="M20 6 9 17l-5-5" />),
  alert: (<><circle cx="12" cy="12" r="10" /><path d="M12 8v4M12 16h.01" /></>),
  chevron: (<path d="m9 18 6-6-6-6" />),
  send: (<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z" />)
}

// Draws one icon by name. aria-hidden keeps screen readers on the visible text.
const Icon = ({ name, size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {shapes[name]}
  </svg>
)

export default Icon
