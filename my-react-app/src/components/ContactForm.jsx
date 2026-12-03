/*
Program name: ContactForm.jsx
Description: Contact form with text, select, radio, textarea and checkbox inputs, a
   forwardRef input and a useRef focus button.
Author: Exanes, Evan Prens
Date Compiled: 12/03/2026
======================================================================
Date           Description                      Programmer name
======================================================================
12/03/2026     Initial Implementation           EPPE
12/03/2026     Added Step 6 form code           EPPE
======================================================================
*/


import React, { useState, useRef, forwardRef } from 'react'

// forwardRef: lets the parent hand a ref down to the real <input> inside.
const CustomInput = forwardRef((props, ref) => (
  <input ref={ref} {...props} style={{ width: '100%', padding: '8px', marginBottom: '10px' }} />
))

// Contact form. One state object holds every field (multiple input fields).
const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    inquiryType: 'Internship', // select
    message: '', // textarea
    subscribe: false, // checkbox
    contactMethod: 'Email' // radio
  })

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

  // Submit: stop the page reload and show a thank-you message.
  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Salamat, ${formData.name}! Your ${formData.inquiryType} message was sent.`)
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: '2rem', maxWidth: '500px' }}>
      <h3 style={{ marginBottom: '10px' }}>Connect with Me (Makati / Hybrid)</h3>

      <button type="button" onClick={() => nameInputRef.current.focus()} style={{ marginBottom: '10px' }}>
        Focus Name Input
      </button>

      {/* Text input through forwardRef */}
      <CustomInput
        ref={nameInputRef}
        type="text"
        name="name"
        placeholder="Recruiter / Classmate Name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      {/* Select dropdown */}
      <label>Purpose: </label>
      <select name="inquiryType" value={formData.inquiryType} onChange={handleChange}>
        <option value="Internship">OJT / Internship Opportunity</option>
        <option value="Collab">APC Hackathon / Org Collab</option>
        <option value="Freelance">Freelance Web Project</option>
      </select>

      {/* Radio buttons */}
      <div style={{ margin: '10px 0' }}>
        <span>Preferred Reply: </span>
        <label>
          <input type="radio" name="contactMethod" value="Email" checked={formData.contactMethod === 'Email'} onChange={handleChange} /> Email
        </label>
        <label style={{ marginLeft: '10px' }}>
          <input type="radio" name="contactMethod" value="LinkedIn" checked={formData.contactMethod === 'LinkedIn'} onChange={handleChange} /> LinkedIn
        </label>
      </div>

      {/* Textarea */}
      <textarea
        name="message"
        rows="4"
        placeholder="Write your message here..."
        value={formData.message}
        onChange={handleChange}
        style={{ width: '100%', padding: '8px' }}
      />

      {/* Checkbox */}
      <div style={{ margin: '10px 0' }}>
        <label>
          <input type="checkbox" name="subscribe" checked={formData.subscribe} onChange={handleChange} />
          {' '}Send me a copy of your APC Resume (PDF)
        </label>
      </div>

      <button type="submit">Send Message</button>
    </form>
  )
}

export default ContactForm
