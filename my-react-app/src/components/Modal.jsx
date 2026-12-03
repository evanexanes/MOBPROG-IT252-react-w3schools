/*
Program name: Modal.jsx
Description: Popup with a project's details, drawn outside the app's root through a React
   portal into #modal-root.
Author: Exanes, Evan Prens
Date Compiled: 12/03/2026
======================================================================
Date           Description                      Programmer name
======================================================================
12/03/2026     Initial Implementation           EPPE
12/03/2026     Added Step 5 portal code         EPPE
======================================================================
*/


import React from 'react'
import ReactDOM from 'react-dom'

// Popup for one project. createPortal draws it into #modal-root in index.html.
const Modal = ({ isOpen, onClose, projectTitle }) => {
  // Conditional rendering: nothing at all when the popup is closed.
  if (!isOpen) return null

  return ReactDOM.createPortal(
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex',
      justifyContent: 'center', alignItems: 'center', zIndex: 1000, padding: '1rem'
    }}>
      <div style={{ background: 'white', color: '#121212', padding: '2rem', borderRadius: '8px', maxWidth: '400px' }}>
        <h2>{projectTitle}</h2>
        <p>Built during my 2nd year at Asia Pacific College.</p>
        <button onClick={onClose} style={{ marginTop: '1rem' }}>Close</button>
      </div>
    </div>,
    document.getElementById('modal-root')
  )
}

export default Modal
