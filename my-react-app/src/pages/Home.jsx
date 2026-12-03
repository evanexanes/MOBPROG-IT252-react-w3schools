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
======================================================================
*/


// ES6 const array of skills, shown with .map() below.
const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'WordPress', 'SEO', 'Python', 'Java']

// Home page: who I am and what I work with. Arrow function component.
const Home = () => {
  return (
    <section style={{ margin: '1.5rem 0' }}>
      <h1>Hi, I'm Evan Prens P. Exanes</h1>
      <p style={{ marginTop: '0.75rem', lineHeight: 1.6 }}>
        I am a BSIT sophomore at Asia Pacific College in Makati City. I took the ICT
        track in senior high school and enjoyed building things for the web, so I want
        to take that further into a career in software development. I build websites
        with WordPress, HTML and CSS, I do technical SEO, and I am now learning React
        in Mobile Programming.
      </p>
      <h3 style={{ marginTop: '1rem' }}>Skills</h3>
      {/* React list: one item per skill, keyed by its name */}
      <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', listStyle: 'none', marginTop: '0.5rem' }}>
        {skills.map((skill) => (
          <li key={skill} style={{ border: '1px solid #f2a900', borderRadius: '999px', padding: '0.25rem 0.75rem' }}>
            {skill}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Home
