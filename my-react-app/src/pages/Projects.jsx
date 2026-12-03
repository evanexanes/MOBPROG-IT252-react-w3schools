/*
Program name: Projects.jsx
Description: Projects page: my school projects as a responsive list of cards.
Author: Exanes, Evan Prens
Date Compiled: 12/03/2026
======================================================================
Date           Description                      Programmer name
======================================================================
12/03/2026     Initial Implementation           EPPE
12/03/2026     Added project list and cards     EPPE
======================================================================
*/


import ProjectCard from '../components/ProjectCard'

// My real school projects (ES6 array of objects).
export const projects = [
  { id: 1, title: 'Term by Term: Mobile CSS Grid Blog', course: 'WEBPROG', techStack: ['HTML', 'CSS Grid', 'GitHub Pages'], isCompleted: true },
  { id: 2, title: 'UI/UX Website Prototype', course: 'USERDES', techStack: ['HTML', 'CSS', 'JavaScript'], isCompleted: true },
  { id: 3, title: 'Photoresistor Light Sensor', course: 'PEMBEDS', techStack: ['Arduino', 'C++'], isCompleted: true },
  { id: 4, title: 'APC Personal Profile Website', course: 'MOBPROG', techStack: ['React', 'Sass', 'React Router'], isCompleted: false }
]

// Projects page: renders one card per project with .map() (a React list).
const Projects = ({ list = projects, onSelect, CardComponent = ProjectCard }) => {
  return (
    <section style={{ margin: '1.5rem 0' }}>
      <h2 style={{ marginBottom: '1rem' }}>My APC Projects</h2>
      <div className="project-grid">
        {list.map((proj) => (
          <CardComponent key={proj.id} {...proj} onSelect={onSelect} />
        ))}
      </div>
    </section>
  )
}

export default Projects
