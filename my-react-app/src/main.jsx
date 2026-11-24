/*
Program name: main.jsx
Description: Entry point for Wk05 Day 01 Task 02, the W3Schools React Destructuring Props demo. The
   Car component reads only the color prop by destructuring its props object.
Author: Exanes, Evan Prens
Date Compiled: 11/05/2026
======================================================================
Date           Description                      Programmer name
======================================================================
11/05/2026     Initial Implementation           EPPE
11/09/2026     Added header and comments        EPPE
11/24/2026     Added destructuring props demo   EPPE
======================================================================
*/

import { createRoot } from 'react-dom/client'

// Car takes the props object and pulls out only color with destructuring.
function Car({color}) {
  return (
    <h2>My car is {color}!</h2>
  );
}

// Mount Car with four props; only color is used inside the component.
createRoot(document.getElementById('root')).render(
  <Car brand="Ford" model="Mustang" color="red" year={1969} />
);
