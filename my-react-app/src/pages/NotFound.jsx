/*
Program name: NotFound.jsx
Description: Page shown when the address matches none of the routes, with a link back home.
Author: Exanes, Evan Prens
Date Compiled: 12/03/2026
======================================================================
Date           Description                      Programmer name
======================================================================
12/03/2026     Initial Implementation           EPPE
======================================================================
*/

import { Link } from 'react-router-dom'

// Not-found page: says what happened and offers the way back.
const NotFound = () => {
  return (
    <section className="section">
      <h2>Page not found</h2>
      <p className="lead">There is no page at this address. It may have been typed wrongly.</p>
      <p style={{ marginTop: '1.25rem' }}>
        <Link to="/" className="btn btn-primary">Go to the home page</Link>
      </p>
    </section>
  )
}

export default NotFound
