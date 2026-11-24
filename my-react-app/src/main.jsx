/*
Program name: main.jsx
Description: Entry point for Wk05 Day 01 Task 03, the W3Schools React Props Children demo. Parent
   writes content between the Son and Daughter tags and each child shows it as props.children.
Author: Exanes, Evan Prens
Date Compiled: 11/05/2026
======================================================================
Date           Description                      Programmer name
======================================================================
11/05/2026     Initial Implementation           EPPE
11/09/2026     Added header and comments        EPPE
11/24/2026     Added props children demo        EPPE
======================================================================
*/

import { createRoot } from 'react-dom/client'

// Son shows whatever the Parent writes between the Son tags, on a light green background.
function Son(props) {
  return (
    <div style={{background: 'lightgreen'}}>
      <h2>Son</h2>
      <div>{props.children}</div>
    </div>
  );
}

// Daughter does the same on a light blue background.
function Daughter(props) {
  const {brand, model} = props;
  return (
    <div style={{background: 'lightblue'}}>
      <h2>Daughter</h2>
      <div>{props.children}</div>
    </div>
  );
}

// Parent writes the text once; Son and Daughter each display it through props.children.
function Parent() {
  return (
    <div>
      <h1>My two Children</h1>
      <Son>
        <p>
          This was written in the Parent component,
          but displayed as a part of the Son component
        </p>
      </Son>
      <Daughter>
        <p>
          This was written in the Parent component,
          but displayed as a part of the Daughter component
        </p>
      </Daughter>
    </div>
  );
}

// Mount the Parent component into the #root element of index.html.
createRoot(document.getElementById('root')).render(
  <Parent />
);
