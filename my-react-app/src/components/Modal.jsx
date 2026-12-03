/*
Program name: Modal.jsx
Description: Popup with a project's details, drawn outside the app's root through a React
   portal into #modal-root. Closes with the button, Escape or a click on the dark area.
Author: Exanes, Evan Prens
Date Compiled: 12/03/2026
======================================================================
Date           Description                      Programmer name
======================================================================
12/03/2026     Initial Implementation           EPPE
12/03/2026     Added Step 5 portal code         EPPE
12/03/2026     Added Escape key and focus       EPPE
======================================================================
*/

import React, { useContext, useEffect, useRef } from 'react'
import ReactDOM from 'react-dom'
import { ThemeContext } from '../context/ThemeContext'

// Popup for one project. createPortal draws it into #modal-root in index.html.
const Modal = ({ isOpen, onClose, project }) => {
  // The popup sits outside the app, so it reads the theme from context itself.
  const { state } = useContext(ThemeContext)
  const closeRef = useRef(null)

  // While open: focus the Close button, close on Escape, give focus back afterwards.
  useEffect(() => {
    if (!isOpen) return undefined
    const opener = document.activeElement
    closeRef.current.focus()

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
      // The popup has one control, so Tab keeps focus on it.
      if (e.key === 'Tab') {
        e.preventDefault()
        closeRef.current.focus()
      }
    }
    document.addEventListener('keydown', handleKey)

    return () => {
      document.removeEventListener('keydown', handleKey)
      if (opener && opener.focus) opener.focus()
    }
  }, [isOpen, onClose])

  // Conditional rendering: nothing at all when the popup is closed.
  if (!isOpen || !project) return null

  return ReactDOM.createPortal(
    <div
      className="modal-backdrop"
      data-theme={state.darkMode ? 'dark' : 'light'}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <h2 id="modal-title">{project.title}</h2>
        <p>Subject: {project.course}. Built with {project.techStack.join(', ')}.</p>
        <p>{project.summary}</p>
        <button type="button" ref={closeRef} className="btn btn-primary" onClick={onClose}>
          Close
        </button>
      </div>
    </div>,
    document.getElementById('modal-root')
  )
}

export default Modal
