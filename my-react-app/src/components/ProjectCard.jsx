/*
Program name: ProjectCard.jsx
Description: One card for one school project: title, subject, summary, tech stack and
   status. Gets its data through props.
Author: Exanes, Evan Prens
Date Compiled: 12/03/2026
======================================================================
Date           Description                      Programmer name
======================================================================
12/03/2026     Initial Implementation           EPPE
12/03/2026     Added Step 4 card code           EPPE
12/03/2026     Restyled in APC blue and gold    EPPE
======================================================================
*/

import React from 'react'

// One project card. Props are destructured in the parameter list.
const ProjectCard = ({ title, course, summary, techStack, isCompleted, onSelect }) => {
  // CSS-in-JS: a style object. The colour and width depend on the status (ternary).
  const cardStyle = {
    border: '1px solid var(--border)',
    borderRadius: '8px',
    padding: '1.25rem',
    backgroundColor: isCompleted ? 'var(--surface)' : 'var(--surface-current)',
    color: 'var(--text)',
    gridColumn: isCompleted ? 'auto' : '1 / -1' // the current project spans the grid
  }

  // JSX if statement: pick the badge in plain JavaScript before the return.
  let statusBadge
  if (isCompleted) {
    statusBadge = <span className="badge badge-done">Completed</span>
  } else {
    statusBadge = <span className="badge badge-current">In progress</span>
  }

  return (
    <article style={cardStyle}>
      <div className="card-body">
        <div className="card-top">
          <span className="card-course">{course}</span>
          {statusBadge}
        </div>
        <h3>{title}</h3>
        <p>{summary}</p>
        <ul className="chips" aria-label="Tech stack">
          {techStack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        {/* React event: tell the parent which card was clicked */}
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => onSelect(title)}
          aria-label={`View details for ${title}`}
        >
          View details
        </button>
      </div>
    </article>
  )
}

export default ProjectCard
