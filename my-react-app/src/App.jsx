/*
Program name: App.jsx
Description: Root component of my APC personal profile website. It ties everything
   together: React Router pages, Suspense lazy loading, the theme context and the
   useState, useEffect, useMemo, useCallback and useTransition hooks.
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
12/03/2026     Steps 6-7 router, form, hooks    EPPE
======================================================================
*/

import { useState, useEffect, useMemo, useCallback, useTransition, useContext, Suspense, lazy } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ThemeProvider, ThemeContext } from './context/ThemeContext'
import Header from './components/Header'
import LegacyBadge from './components/LegacyBadge'
import ProjectCard from './components/ProjectCard'
import Modal from './components/Modal'
import withLogger from './hoc/withLogger'
import Home from './pages/Home'
import Projects, { projects } from './pages/Projects'
import './styles/global.css'
import './styles/variables.scss'

// Suspense: the contact form is loaded only when the Contact page is opened.
const ContactForm = lazy(() => import('./components/ContactForm'))

// HOC-wrapped versions that log when they are shown.
const LoggedHome = withLogger(Home, 'Home')
const LoggedProjectCard = withLogger(ProjectCard, 'ProjectCard')

// Page content. It reads the theme from context, so it sits inside ThemeProvider.
const PortfolioContent = () => {
  const { state, dispatch } = useContext(ThemeContext) // useContext
  const [selectedProject, setSelectedProject] = useState(null) // useState
  const [filter, setFilter] = useState('ALL')
  const [isPending, startTransition] = useTransition() // React Transitions

  // useEffect: update the browser tab title when the theme changes.
  useEffect(() => {
    document.title = state.darkMode ? 'Evan Exanes | APC Portfolio (Dark)' : 'Evan Exanes | APC Portfolio (Light)'
  }, [state.darkMode])

  // useMemo: recompute the filtered list only when the filter changes.
  const filteredProjects = useMemo(() => {
    return projects.filter(p => filter === 'ALL' ? true : p.isCompleted)
  }, [filter])

  // useCallback: keep the same handler between renders.
  const handleSelectProject = useCallback((title) => {
    setSelectedProject(title)
  }, [])

  // useTransition: mark the filter change as non-urgent.
  const handleFilterChange = (newFilter) => {
    startTransition(() => {
      setFilter(newFilter)
    })
  }

  return (
    <div style={{
      backgroundColor: state.darkMode ? '#121212' : '#f9f9f9',
      color: state.darkMode ? '#ffffff' : '#121212',
      minHeight: '100vh'
    }}>
      <LegacyBadge />

      <Header darkMode={state.darkMode} onToggleTheme={() => dispatch({ type: 'TOGGLE_THEME' })} />

      <main className="container">
        <Routes>
          <Route path="/" element={<LoggedHome />} />

          <Route path="/projects" element={
            <>
              <div style={{ marginTop: '1.5rem' }}>
                <button onClick={() => handleFilterChange('ALL')}>All Projects</button>
                <button onClick={() => handleFilterChange('COMPLETED')} style={{ marginLeft: '10px' }}>Completed Only</button>
                {isPending && <span> Filtering...</span>}
              </div>
              <Projects list={filteredProjects} onSelect={handleSelectProject} CardComponent={LoggedProjectCard} />
            </>
          } />

          <Route path="/contact" element={
            <Suspense fallback={<div>Loading Contact Form...</div>}>
              <ContactForm />
            </Suspense>
          } />
        </Routes>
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

// ThemeProvider shares the theme; Router enables the page links (props.children).
export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <PortfolioContent />
      </Router>
    </ThemeProvider>
  )
}
