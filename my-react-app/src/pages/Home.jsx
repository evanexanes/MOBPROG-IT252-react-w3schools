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
12/03/2026     Hero profile and closing band    EPPE
======================================================================
*/

import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import ExternalLink from '../components/ExternalLink'
import { socialLinks } from '../data/links'
import { projects } from './Projects'

// ES6 array of skill groups, each with its own list shown with .map() below.
const skillGroups = [
  { title: 'Building websites', skills: ['HTML', 'CSS', 'JavaScript', 'React', 'WordPress'] },
  { title: 'Search and data', skills: ['Technical SEO', 'Structured data (JSON-LD)', 'Analytics'] },
  { title: 'Still learning', skills: ['Python (beginner)', 'Java (beginner)', 'Mobile programming'] }
]

// Facts for the profile sheet in the hero: a label and its value.
const profile = [
  { label: 'School', value: 'Asia Pacific College, Makati City' },
  { label: 'Program', value: 'BSIT, second year' },
  { label: 'Section', value: 'IT-252' },
  { label: 'Learning now', value: 'React in Mobile Programming' },
  { label: 'Before APC', value: 'ICT track in senior high school' }
]

// Home page: who I am, what I work with, what I am building and how to reach me.
const Home = () => {
  // The project that is not completed yet is the one shown under "Currently building".
  const current = projects.find((p) => !p.isCompleted)

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div>
          <h1 id="hero-title">Evan Prens P. Exanes</h1>
          <p>
            I build websites with HTML, CSS and WordPress, and this term I am learning
            React. I want to turn the ICT track I took in senior high school into a
            career in software development.
          </p>
          <div className="cta-row">
            <Link to="/projects" className="btn btn-primary">See my projects</Link>
            <Link to="/contact" className="btn btn-secondary">Send a message</Link>
          </div>
        </div>

        {/* Profile sheet: a definition list, one row per fact */}
        <div className="profile">
          <h2>Student profile</h2>
          <dl>
            {profile.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <h2>What I work with</h2>
        <div className="skill-groups">
          {/* React list: one group per entry, one chip per skill */}
          {skillGroups.map((group) => (
            <div key={group.title} className="skill-group">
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

      {/* Conditional rendering: only when a project is still in progress */}
      {current && (
        <section className="now" aria-labelledby="now-title">
          <div>
            <h2 id="now-title">Currently building</h2>
            <h3 className="now-name">{current.title}</h3>
            <p>{current.summary}</p>
            <ul className="chips" aria-label="Tech stack">
              {current.techStack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>
          <Link to="/projects" className="btn btn-secondary">
            See all projects
            <Icon name="chevron" size={18} />
          </Link>
        </section>
      )}

      <section className="closing" aria-labelledby="closing-title">
        <h2 id="closing-title">Open to messages</h2>
        <p>
          OJT and internship offers, APC hackathons and org collaborations, and
          freelance web projects.
        </p>
        <div className="cta-row">
          <Link to="/contact" className="btn btn-primary">
            <Icon name="mail" size={18} />
            Send a message
          </Link>
          {socialLinks.map((link) => (
            <ExternalLink key={link.label} className="btn btn-secondary" {...link} />
          ))}
        </div>
      </section>
    </>
  )
}

export default Home
