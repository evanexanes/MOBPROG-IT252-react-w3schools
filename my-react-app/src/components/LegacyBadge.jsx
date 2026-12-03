/*
Program name: LegacyBadge.jsx
Description: Class component that shows my program, section and campus in the APC banner.
Author: Exanes, Evan Prens
Date Compiled: 12/03/2026
======================================================================
Date           Description                      Programmer name
======================================================================
12/03/2026     Initial Implementation           EPPE
12/03/2026     Added Step 2 class component     EPPE
======================================================================
*/


import React, { Component } from 'react'

// ES6 class component: keeps the campus in state and shows it in the APC banner.
class LegacyBadge extends Component {
  // The constructor passes props to Component and sets the starting state.
  constructor(props) {
    super(props)
    this.state = { campus: 'Magallanes, Makati City' }
  }

  // render() returns the banner; title is a JSX attribute (tooltip on hover).
  render() {
    return (
      <div className="apc-banner" title="Official Student Status">
        <p>BSIT Sophomore • IT-252 • Asia Pacific College ({this.state.campus})</p>
      </div>
    )
  }
}

export default LegacyBadge
