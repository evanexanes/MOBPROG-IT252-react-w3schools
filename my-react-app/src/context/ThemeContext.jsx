/*
Program name: ThemeContext.jsx
Description: Shares the light or dark theme with every component through createContext and
   useReducer. The first theme follows the visitor's system setting.
Author: Exanes, Evan Prens
Date Compiled: 12/03/2026
======================================================================
Date           Description                      Programmer name
======================================================================
12/03/2026     Initial Implementation           EPPE
12/03/2026     Added Step 3 context, reducer    EPPE
12/03/2026     Start from system theme          EPPE
======================================================================
*/

import React, { createContext, useReducer } from 'react'

// The context object other components read with useContext(ThemeContext).
export const ThemeContext = createContext()

// Reducer: gets the current state and an action, returns the next state.
const themeReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_THEME':
      return { darkMode: !state.darkMode }
    default:
      return state
  }
}

// Starting state: dark when the visitor's device is set to a dark theme.
const getInitialState = () => ({
  darkMode: window.matchMedia('(prefers-color-scheme: dark)').matches
})

// Provider: wraps the app (props.children) and shares state and dispatch.
export const ThemeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(themeReducer, undefined, getInitialState)

  return (
    <ThemeContext.Provider value={{ state, dispatch }}>
      {children}
    </ThemeContext.Provider>
  )
}
