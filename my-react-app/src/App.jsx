/*
Program name: App.jsx
Description: Root component of my APC personal profile website. At Step 2 it shows the
   LegacyBadge class component and the Home page wrapped by the withLogger HOC.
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
12/03/2026     Step 2 class component and HOC   EPPE
======================================================================
*/

import headerStyles from './components/Header.module.css' // CSS Modules
import LegacyBadge from './components/LegacyBadge' // ES6 class component
import withLogger from './hoc/withLogger' // higher order component
import Home from './pages/Home' // ES6 module import
import './styles/global.css'
import './styles/variables.scss'

// Wrap Home with the HOC so the console logs when the page is shown.
const LoggedHome = withLogger(Home, 'Home')

// Step 2 page: banner, navbar and the logged Home page.
const App = () => {
  return (
    <div>
      <LegacyBadge />

      <nav className={headerStyles.navbar}>
        <h2>Evan Exanes | APC</h2>
      </nav>

      <main className="container">
        <LoggedHome />
      </main>
    </div>
  )
}

export default App
