/*
Program name: ContactForm.jsx
Description: Contact form with text, select, radio, textarea and checkbox inputs, a
   forwardRef input and a useRef focus button. It shows a message on submit but does not
   send anything yet.
Author: Exanes, Evan Prens
Date Compiled: 12/03/2026
======================================================================
Date           Description                      Programmer name
======================================================================
12/03/2026     Initial Implementation           EPPE
12/03/2026     Added Step 6 form code           EPPE
12/03/2026     Labels and submit message        EPPE
======================================================================
*/

import React, { useState, useRef, forwardRef } from 'react'

// forwardRef: lets the parent hand a ref down to the real <input> inside.
const CustomInput = forwardRef((props, ref) => (
  <input ref={ref} className="input" {...props} />
))

// Contact form. One state object holds every field (multiple input fields).
const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    inquiryType: 'Internship', // select
    message: '', // textarea
    urgent: false, // checkbox
    contactMethod: 'Email' // radio
  })
  const [submittedName, setSubmittedName] = useState(null)

  // useRef: points at the name input so a button can focus it.
  const nameInputRef = useRef(null)

  // One change handler for all fields; checkboxes use checked, others use value.
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  // Submit: stop the page reload and show a message on the page.
  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmittedName(formData.name)
  }

  return (
    <section className="section">
      <h2>Send me a message</h2>
      <p className="lead">
        Recruiters, classmates and org mates are welcome. This form is a class demo: it
        shows a confirmation here but does not send anything yet.
      </p>

      <form onSubmit={handleSubmit} className="form">
        <div className="field">
          <div className="name-row">
            <label htmlFor="name">Your name (required)</label>
            <button type="button" className="btn btn-secondary" onClick={() => nameInputRef.current.focus()}>
              Focus the name field
            </button>
          </div>
          {/* Text input through forwardRef */}
          <CustomInput
            ref={nameInputRef}
            id="name"
            type="text"
            name="name"
            autoComplete="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        {/* Select dropdown */}
        <div className="field">
          <label htmlFor="inquiryType">What is this about?</label>
          <select id="inquiryType" name="inquiryType" value={formData.inquiryType} onChange={handleChange}>
            <option value="Internship">OJT / Internship Opportunity</option>
            <option value="Collab">APC Hackathon / Org Collab</option>
            <option value="Freelance">Freelance Web Project</option>
          </select>
        </div>

        {/* Radio buttons */}
        <div className="field">
          <fieldset>
            <legend>How should I reply?</legend>
            <label className="choice">
              <input type="radio" name="contactMethod" value="Email" checked={formData.contactMethod === 'Email'} onChange={handleChange} />
              Email
            </label>
            <label className="choice">
              <input type="radio" name="contactMethod" value="LinkedIn" checked={formData.contactMethod === 'LinkedIn'} onChange={handleChange} />
              LinkedIn
            </label>
          </fieldset>
        </div>

        {/* Textarea */}
        <div className="field">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="4" value={formData.message} onChange={handleChange} />
        </div>

        {/* Checkbox */}
        <label className="choice">
          <input type="checkbox" name="urgent" checked={formData.urgent} onChange={handleChange} />
          This message is time-sensitive
        </label>

        <button type="submit" className="btn btn-primary">Send message</button>

        {/* Submit feedback, announced to screen readers */}
        {submittedName !== null && (
          <p className="notice" role="status">
            Thanks, {submittedName}. Your {formData.inquiryType} message was received by this
            page only. Nothing was sent, because this class demo has no mail service yet.
          </p>
        )}
      </form>
    </section>
  )
}

export default ContactForm
