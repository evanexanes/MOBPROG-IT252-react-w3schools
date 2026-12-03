/*
Program name: Projects.jsx
Description: Projects page: my school projects as a responsive list of cards, with an
   empty message when a filter matches nothing.
Author: Exanes, Evan Prens
Date Compiled: 12/03/2026
======================================================================
Date           Description                      Programmer name
======================================================================
12/03/2026     Initial Implementation           EPPE
12/03/2026     Added project list and cards     EPPE
12/03/2026     Real summaries, empty message    EPPE
12/03/2026     Added build steps data           EPPE
======================================================================
*/

import ProjectCard from '../components/ProjectCard'

// My real school projects (ES6 array of objects). The current project comes first.
export const projects = [
  {
    id: 1,
    title: 'APC Personal Profile Website',
    course: 'MOBPROG',
    summary: 'This site, built one step at a time in Mobile Programming from the professor\'s React reference.',
    techStack: ['React', 'Sass', 'React Router'],
    isCompleted: false,
    // One entry per commit of the task, in the order it was built.
    buildSteps: [
      'Folder structure',
      'Sass styling',
      'ES6, class components and HOCs',
      'Context, cards and portal',
      'Router, form and hooks'
    ]
  },
  {
    id: 2,
    title: 'Term by Term: Mobile CSS Grid Blog',
    course: 'WEBPROG',
    summary: 'A 13-page mobile-first blog laid out with CSS Grid and published on GitHub Pages.',
    techStack: ['HTML', 'CSS Grid', 'GitHub Pages'],
    isCompleted: true
  },
  {
    id: 3,
    title: 'UI/UX Website Prototype',
    course: 'USERDES',
    summary: 'A multi-page website prototype, checked for responsive layout and color contrast.',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    isCompleted: true
  },
  {
    id: 4,
    title: 'Photoresistor Light Sensor',
    course: 'PEMBEDS',
    summary: 'An Arduino UNO R4 WiFi circuit where a light sensor lights two LEDs depending on the light level.',
    techStack: ['Arduino', 'C++'],
    isCompleted: true
  }
]

// Projects page: renders one card per project with .map() (a React list).
// props.children holds the filter buttons the parent puts above the grid.
const Projects = ({ list = projects, total = projects.length, onSelect, CardComponent = ProjectCard, children }) => {
  return (
    <section className="section">
      <h2>My APC projects</h2>
      <p className="lead">
        School projects from my second year. The profile site you are viewing is the
        one still in progress.
      </p>

      {children}
      <p className="filter-count" aria-live="polite" style={{ marginTop: '0.75rem' }}>
        Showing {list.length} of {total} projects
      </p>

      {/* Conditional rendering: a message when the filter matches nothing */}
      {list.length === 0 ? (
        <p className="notice">No projects match this filter. Choose All projects to see the full list.</p>
      ) : (
        <div className="project-grid">
          {list.map((proj) => (
            <CardComponent key={proj.id} {...proj} onSelect={onSelect} />
          ))}
        </div>
      )}
    </section>
  )
}

export default Projects
