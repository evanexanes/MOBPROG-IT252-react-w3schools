/*
Program name: NotFound.jsx
Description: Page shown when the address matches none of the routes, with a link back home.
Author: Exanes, Evan Prens
Date Compiled: 12/03/2026
======================================================================
Date           Description                      Programmer name
======================================================================
12/03/2026     Initial Implementation           EPPE
12/03/2026     Show the path and page links     EPPE
======================================================================
*/

import { Link, useLocation } from 'react-router-dom'

// Not-found page: names the address that failed and offers every page.
const NotFound = () => {
  const location = useLocation()

  return (
    <section className="section">
      <h2>Page not found</h2>
      <p className="lead">
        There is no page at <code className="path">{location.pathname}</code>. The address may
        have been typed wrongly. These pages exist:
      </p>
      <div className="cta-row nf-links">
        <Link to="/" className="btn btn-primary">Home</Link>
        <Link to="/projects" className="btn btn-secondary">Projects</Link>
        <Link to="/contact" className="btn btn-secondary">Contact</Link>
      </div>
    </section>
  )
}

export default NotFound
