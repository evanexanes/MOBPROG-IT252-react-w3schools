/*
Program name: Home.jsx
Description: Home page: a short introduction about me and my skills.
Author: Exanes, Evan Prens
Date Compiled: 12/03/2026
======================================================================
Date           Description                      Programmer name
======================================================================
12/03/2026     Initial Implementation           EPPE
12/03/2026     Added About Me content           EPPE
12/03/2026     Restyled in APC blue and gold    EPPE
======================================================================
*/

import { Link } from 'react-router-dom'

// ES6 array of skill groups, each with its own list shown with .map() below.
const skillGroups = [
  { title: 'Building websites', skills: ['HTML', 'CSS', 'JavaScript', 'React', 'WordPress'] },
  { title: 'Search and data', skills: ['Technical SEO', 'Structured data (JSON-LD)', 'Analytics'] },
  { title: 'Still learning', skills: ['Python (beginner)', 'Java (beginner)', 'Mobile programming'] }
]

// Home page: who I am and what I work with. Arrow function component.
const Home = () => {
  return (
    <>
      <section className="hero">
        <h1>Evan Prens P. Exanes</h1>
        <p>
          BSIT sophomore at Asia Pacific College in Makati City. I build websites with
          HTML, CSS and WordPress, and this term I am learning React in Mobile
          Programming (IT-252).
        </p>
        <p>
          I took the ICT track in senior high school and want to turn that into a
          career in software development.
        </p>
        <div className="cta-row">
          <Link to="/projects" className="btn btn-primary">See my projects</Link>
          <Link to="/contact" className="btn btn-secondary">Send a message</Link>
        </div>
      </section>

      <section className="section">
        <h2>What I work with</h2>
        <div className="skill-groups">
          {/* React list: one group per entry, one chip per skill */}
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3>{group.title}</h3>
              <ul className="chips">
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default Home
