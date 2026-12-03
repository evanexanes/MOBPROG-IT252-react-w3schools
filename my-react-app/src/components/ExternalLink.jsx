/*
Program name: ExternalLink.jsx
Description: A link to another website. It opens in a new tab and says so to screen readers.
Author: Exanes, Evan Prens
Date Compiled: 12/03/2026
======================================================================
Date           Description                      Programmer name
======================================================================
12/03/2026     Initial Implementation           EPPE
======================================================================
*/

import Icon from './Icon'

// Link with an icon and a hidden "(opens in a new tab)" note.
const ExternalLink = ({ href, label, icon, className }) => (
  <a href={href} className={className} target="_blank" rel="noopener noreferrer">
    <Icon name={icon} size={18} />
    {label}
    <span className="visually-hidden"> (opens in a new tab)</span>
  </a>
)

export default ExternalLink
