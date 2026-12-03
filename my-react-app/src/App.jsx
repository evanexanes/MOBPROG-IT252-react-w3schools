/*
Program name: App.jsx
Description: Root component of my APC personal profile website. At Steps 3 to 5 it adds
   the theme context with useReducer, the project cards and the portal popup.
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
12/03/2026     Steps 3-5 theme, cards, modal    EPPE
======================================================================
*/

import { useContext, useState } from 'react'
import { ThemeProvider, ThemeContext } from './context/ThemeContext'
import headerStyles from './components/Header.module.css'
import LegacyBadge from './components/LegacyBadge'
import ProjectCard from './components/ProjectCard'
import Modal from './components/Modal'
import withLogger from './hoc/withLogger'
import Home from './pages/Home'
import Projects from './pages/Projects'
import './styles/global.css'
import './styles/variables.scss'

// HOC-wrapped versions that log when they are shown.
const LoggedHome = withLogger(Home, 'Home')
const LoggedProjectCard = withLogger(ProjectCard, 'ProjectCard')

// Page content. It reads the theme from context, so it sits inside ThemeProvider.
const PortfolioContent = () => {
  const { state, dispatch } = useContext(ThemeContext)
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <div style={{
      backgroundColor: state.darkMode ? '#121212' : '#f9f9f9',
      color: state.darkMode ? '#ffffff' : '#121212',
      minHeight: '100vh'
    }}>
      <LegacyBadge />

      <nav className={headerStyles.navbar}>
        <h2>Evan Exanes | APC</h2>
        {/* Dispatch an action to the reducer; the label is a ternary */}
        <button onClick={() => dispatch({ type: 'TOGGLE_THEME' })}>
          {state.darkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
      </nav>

      <main className="container">
        <LoggedHome />
        <Projects onSelect={setSelectedProject} CardComponent={LoggedProjectCard} />
      </main>

      {/* Portal popup; !! turns the title into true or false */}
      <Modal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        projectTitle={selectedProject}
      />
    </div>
  )
}

// The provider passes the theme down to everything inside it (props.children).
const App = () => {
  return (
    <ThemeProvider>
      <PortfolioContent />
    </ThemeProvider>
  )
}

export default App
