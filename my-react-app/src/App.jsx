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
12/03/2026     Restyled in APC blue and gold    EPPE
12/03/2026     Footer links, segmented filter   EPPE
======================================================================
*/

import { useState, useEffect, useMemo, useCallback, useTransition, useContext, Suspense, lazy } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { ThemeProvider, ThemeContext } from './context/ThemeContext'
import Header from './components/Header'
import LegacyBadge from './components/LegacyBadge'
import ProjectCard from './components/ProjectCard'
import Modal from './components/Modal'
import ExternalLink from './components/ExternalLink'
import { socialLinks } from './data/links'
import withLogger from './hoc/withLogger'
import Home from './pages/Home'
import Projects, { projects } from './pages/Projects'
import NotFound from './pages/NotFound'
import './styles/global.css'
import './styles/variables.scss'

// Suspense: the contact form is loaded only when the Contact page is opened.
const ContactForm = lazy(() => import('./components/ContactForm'))

// HOC-wrapped versions that log when they are shown.
const LoggedHome = withLogger(Home, 'Home')
const LoggedProjectCard = withLogger(ProjectCard, 'ProjectCard')

// Tab title for each page, so every page has its own title.
const pageTitles = {
  '/': 'Home',
  '/projects': 'Projects',
  '/contact': 'Contact'
}

// Page content. It reads the theme from context, so it sits inside ThemeProvider.
const PortfolioContent = () => {
  const { state, dispatch } = useContext(ThemeContext) // useContext
  const location = useLocation()
  const [selectedProject, setSelectedProject] = useState(null) // useState
  const [filter, setFilter] = useState('ALL')
  const [isPending, startTransition] = useTransition() // React Transitions

  // useEffect: update the browser tab title when the page changes.
  useEffect(() => {
    const page = pageTitles[location.pathname] || 'Page not found'
    document.title = `${page} | Evan Exanes, APC Portfolio`
  }, [location.pathname])

  // useMemo: recompute the filtered list only when the filter changes.
  const filteredProjects = useMemo(() => {
    return projects.filter(p => filter === 'ALL' ? true : p.isCompleted)
  }, [filter])

  // useCallback: keep the same handlers between renders.
  const handleSelectProject = useCallback((title) => {
    setSelectedProject(title)
  }, [])
  const handleCloseModal = useCallback(() => {
    setSelectedProject(null)
  }, [])

  // useTransition: mark the filter change as non-urgent.
  const handleFilterChange = (newFilter) => {
    startTransition(() => {
      setFilter(newFilter)
    })
  }

  // The project whose popup is open, found by its title.
  const openProject = projects.find(p => p.title === selectedProject)

  return (
    <div className="app" data-theme={state.darkMode ? 'dark' : 'light'}>
      <a className="skip-link" href="#main">Skip to main content</a>

      <header>
        <LegacyBadge />
        <Header darkMode={state.darkMode} onToggleTheme={() => dispatch({ type: 'TOGGLE_THEME' })} />
      </header>

      <main id="main" tabIndex={-1} className="container">
        <Routes>
          <Route path="/" element={<LoggedHome />} />

          <Route path="/projects" element={
            <Projects list={filteredProjects} total={projects.length} onSelect={handleSelectProject} CardComponent={LoggedProjectCard}>
              <div className="filter-row">
                <div className="segmented" role="group" aria-label="Filter projects">
                  <button type="button" className="btn btn-secondary" aria-pressed={filter === 'ALL'} onClick={() => handleFilterChange('ALL')}>
                    All projects
                  </button>
                  <button type="button" className="btn btn-secondary" aria-pressed={filter === 'COMPLETED'} onClick={() => handleFilterChange('COMPLETED')}>
                    Completed only
                  </button>
                </div>
                {isPending && <span className="filter-count">Filtering...</span>}
              </div>
            </Projects>
          } />

          <Route path="/contact" element={
            <Suspense fallback={<p className="notice" role="status">Loading the contact form...</p>}>
              <ContactForm />
            </Suspense>
          } />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <p>Built with React for Mobile Programming (IT-252) at Asia Pacific College.</p>
        <ul className="footer-links">
          {socialLinks.map((link) => (
            <li key={link.label}><ExternalLink {...link} /></li>
          ))}
          <li>
            <ExternalLink label="Source code" icon="code" href="https://github.com/evanexanes/MOBPROG-IT252-react-w3schools" />
          </li>
        </ul>
      </footer>

      {/* Portal popup; the project is null until a card is chosen */}
      <Modal isOpen={!!openProject} onClose={handleCloseModal} project={openProject} />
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
