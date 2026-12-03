/*
Program name: ProjectCard.jsx
Description: One card for one school project: title, subject, tech stack and status. Gets
   its data through props.
Author: Exanes, Evan Prens
Date Compiled: 12/03/2026
======================================================================
Date           Description                      Programmer name
======================================================================
12/03/2026     Initial Implementation           EPPE
12/03/2026     Added Step 4 card code           EPPE
======================================================================
*/


import React from 'react'

// One project card. Props are destructured in the parameter list.
const ProjectCard = ({ title, course, techStack, isCompleted, onSelect }) => {
  // CSS-in-JS: a style object; the background depends on the status (ternary).
  const cardStyle = {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '1.2rem',
    backgroundColor: isCompleted ? '#ffffff' : '#fff8e7',
    color: '#121212', // keeps the card readable when the page is in dark mode
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
  }

  // JSX if statement: pick the badge in plain JavaScript before the return.
  let statusBadge
  if (isCompleted) {
    statusBadge = <span style={{ color: 'green', fontWeight: 'bold' }}>✓ Completed</span>
  } else {
    statusBadge = <span style={{ color: '#b36b00', fontWeight: 'bold' }}>⏳ Ongoing APC Project</span>
  }

  return (
    <div style={cardStyle}>
      <h3>{title}</h3>
      <p><small>Subject: {course}</small></p>
      <p>Tech: {techStack.join(', ')}</p>
      <div style={{ margin: '10px 0' }}>{statusBadge}</div>

      {/* React event: tell the parent which card was clicked */}
      <button onClick={() => onSelect(title)}>View Details</button>
    </div>
  )
}

export default ProjectCard
