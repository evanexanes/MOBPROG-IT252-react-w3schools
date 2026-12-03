/*
Program name: withLogger.jsx
Description: Higher order component that wraps another component and logs to the console
   when it is shown.
Author: Exanes, Evan Prens
Date Compiled: 12/03/2026
======================================================================
Date           Description                      Programmer name
======================================================================
12/03/2026     Initial Implementation           EPPE
12/03/2026     Added Step 2 HOC code            EPPE
======================================================================
*/


import React, { useEffect } from 'react'

// Higher order component: takes a component and returns a new one that logs
// to the console once when it is first shown, then renders the original.
const withLogger = (WrappedComponent, componentName) => {
  return (props) => {
    // Runs once after the first render ([] means no dependencies).
    useEffect(() => {
      console.log(`Recruiter viewed: ${componentName}`)
    }, [])

    // Spread operator passes every prop through unchanged.
    return <WrappedComponent {...props} />
  }
}

export default withLogger
