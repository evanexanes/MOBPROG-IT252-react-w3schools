/*
Program name: main.jsx
Description: Entry point for Wk05 Day 01 Task 01, the W3Schools React JSX Attributes demo. The Car
   component styles its heading with a JavaScript style object passed to the style attribute.
Author: Exanes, Evan Prens
Date Compiled: 11/05/2026
======================================================================
Date           Description                      Programmer name
======================================================================
11/05/2026     Initial Implementation           EPPE
11/09/2026     Added header and comments        EPPE
11/24/2026     Added JSX attributes demo        EPPE
======================================================================
*/

import { createRoot } from 'react-dom/client'

// Car shows a heading styled by the mystyles object through the JSX style attribute.
function Car() {
  const mystyles = {
    color: "red",
    fontSize: "20px",
    backgroundColor: "lightyellow",
  };
  return (
    <>
      <h1 style={mystyles}>My car</h1>
    </>
  );
}

// Mount the Car component into the #root element of index.html.
createRoot(document.getElementById('root')).render(
  <Car />
);
