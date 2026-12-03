/*
Program name: App.jsx
Description: Root component of my APC personal profile website. At Step 1 it shows the
   Sass banner, the CSS Modules navbar and the mobile-first grid from global.css.
Author: Exanes, Evan Prens
Date Compiled: 11/05/2026
======================================================================
Date           Description                      Programmer name
======================================================================
11/05/2026     Initial Implementation           EPPE
11/09/2026     Added header and comments        EPPE
11/12/2026     Updated greeting and tagline     EPPE
11/12/2026     Added and fixed holiday line     EPPE
12/03/2026     Step 0 portfolio placeholder     EPPE
12/03/2026     Step 1 Sass and CSS styling      EPPE
======================================================================
*/

import headerStyles from './components/Header.module.css' // CSS Modules
import './styles/global.css' // plain CSS and media queries
import './styles/variables.scss' // Sass variables and the APC banner

// Step 1 page: one example of each styling method.
function App() {
  return (
    <div>
      {/* Sass: .apc-banner uses $apc-blue and $apc-gold */}
      <div className="apc-banner">
        <p>BSIT Sophomore • IT-252 • Asia Pacific College</p>
      </div>

      {/* CSS Modules: the class name is scoped to this component */}
      <nav className={headerStyles.navbar}>
        <h2>Evan Exanes | APC</h2>
      </nav>

      {/* Plain CSS: one column on phones, two from 768px */}
      <main className="container">
        <div className="project-grid">
          <section>
            <h3>About me</h3>
            <p>BSIT student at Asia Pacific College, Makati City.</p>
          </section>
          <section>
            <h3>Projects</h3>
            <p>My school projects will be listed here.</p>
          </section>
        </div>
      </main>
    </div>
  )
}

export default App
