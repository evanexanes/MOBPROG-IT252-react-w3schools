/*
Program name: ContactForm.jsx
Description: Contact page: a form card with text, select, radio, textarea and checkbox inputs,
   a forwardRef input and a useRef focus button, plus a side panel with who can write and
   my profile links. It checks the fields, then shows what was entered. Nothing is sent yet.
Author: Exanes, Evan Prens
Date Compiled: 12/03/2026
======================================================================
Date           Description                      Programmer name
======================================================================
12/03/2026     Initial Implementation           EPPE
12/03/2026     Added Step 6 form code           EPPE
12/03/2026     Labels and submit message        EPPE
12/03/2026     Contact page redesign            EPPE
12/03/2026     Validation, tiles, success view  EPPE
======================================================================
*/

import React, { useState, useRef, useEffect, forwardRef } from 'react'
import Icon from './Icon'
import ExternalLink from './ExternalLink'
import { socialLinks } from '../data/links'

// Topics for the select. The value is stored, the label is shown.
const topics = [
  { value: 'Internship', label: 'OJT / Internship Opportunity' },
  { value: 'Collab', label: 'APC Hackathon / Org Collab' },
  { value: 'Freelance', label: 'Freelance Web Project' }
]

const MESSAGE_MIN = 10
const MESSAGE_MAX = 500

// A blank form, used at the start and when "Write another message" is chosen.
const emptyForm = {
  name: '',
  contact: '',
  inquiryType: '', // select, empty until a topic is chosen
  message: '', // textarea
  urgent: false, // checkbox
  contactMethod: 'Email' // radio
}

// The order the fields appear in, used to focus the first one with a problem.
const fieldOrder = ['name', 'inquiryType', 'contact', 'message']

// forwardRef: lets the parent hand a ref down to the real <input> inside.
const CustomInput = forwardRef((props, ref) => (
  <input ref={ref} className="input" {...props} />
))

// Checks every field and returns an object with one message per problem.
const validate = (data) => {
  const errors = {}
  if (!data.name.trim()) errors.name = 'Enter your full name so I know who to reply to.'
  if (!data.inquiryType) errors.inquiryType = 'Choose what your message is about.'
  const contact = data.contact.trim()
  if (!contact) {
    errors.contact = data.contactMethod === 'Email'
      ? 'Enter the email address I should reply to.'
      : 'Enter the link to your LinkedIn profile.'
  } else if (data.contactMethod === 'Email' && !/^\S+@\S+\.\S+$/.test(contact)) {
    errors.contact = 'This email address looks incomplete. Use the form name@example.com.'
  }
  if (data.message.trim().length < MESSAGE_MIN) {
    errors.message = `Write at least ${MESSAGE_MIN} characters so I understand the request.`
  }
  return errors
}

// Error line under a field: an icon plus text, so it is not shown by colour alone.
const FieldError = ({ id, message }) =>
  message ? (
    <p id={id} className="field-error">
      <Icon name="alert" size={18} />
      <span>{message}</span>
    </p>
  ) : null

// Side panel: who can write, what to include, and where else to find me.
const ContactAside = () => (
  <aside className="contact-aside" aria-labelledby="aside-title">
    <h3 id="aside-title">Who can write</h3>
    <ul className="aside-list">
      {topics.map((topic) => (
        <li key={topic.value}>
          <Icon name="check" size={18} />
          <span>{topic.label}</span>
        </li>
      ))}
    </ul>

    <h3>What to include</h3>
    <ul className="aside-list">
      <li><Icon name="check" size={18} /><span>Your name and where I can reply</span></li>
      <li><Icon name="check" size={18} /><span>The role, project or event</span></li>
      <li><Icon name="check" size={18} /><span>When you need an answer</span></li>
    </ul>

    <h3>Find me online</h3>
    <ul className="aside-links">
      {socialLinks.map((link) => (
        <li key={link.label}><ExternalLink {...link} /></li>
      ))}
    </ul>
  </aside>
)

// Contact page. One state object holds every field (multiple input fields).
const ContactForm = () => {
  const [formData, setFormData] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(null) // a copy of the form after sending

  // useRef: the name input (for the focus button) and the success heading.
  const nameInputRef = useRef(null)
  const successRef = useRef(null)
  const wantsFreshForm = useRef(false)

  // After sending, move focus to the success message. After "Write another", back to the name.
  useEffect(() => {
    if (submitted) {
      successRef.current.focus()
    } else if (wantsFreshForm.current) {
      wantsFreshForm.current = false
      nameInputRef.current.focus()
    }
  }, [submitted])

  // One change handler for all fields; checkboxes use checked, others use value.
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    // A field's message goes away as soon as the person edits it.
    setErrors((prev) => {
      const next = { ...prev }
      delete next[name]
      if (name === 'contactMethod') delete next.contact
      return next
    })
  }

  // Submit: stop the page reload, check the fields, then show the result or the problems.
  const handleSubmit = (e) => {
    e.preventDefault()
    const found = validate(formData)
    setErrors(found)
    const firstProblem = fieldOrder.find((field) => found[field])
    if (firstProblem) {
      document.getElementById(firstProblem).focus()
      return
    }
    setSubmitted({ ...formData, name: formData.name.trim(), message: formData.message.trim() })
  }

  // Start again with a blank form.
  const handleReset = () => {
    wantsFreshForm.current = true
    setFormData(emptyForm)
    setErrors({})
    setSubmitted(null)
  }

  const isEmail = formData.contactMethod === 'Email'
  const topicLabel = submitted ? topics.find((t) => t.value === submitted.inquiryType).label : ''

  return (
    <section className="section">
      <h2>Send me a message</h2>
      <p className="lead">
        Recruiters, classmates and org mates are welcome. This form is a class demo, so it
        shows a confirmation here but sends nothing yet.
      </p>

      <div className="contact-grid">
        <div className="form-card">
          {submitted ? (
            <div className="success" role="status">
              <span className="success-mark"><Icon name="check" size={26} /></span>
              <h3 ref={successRef} tabIndex={-1}>Thanks, {submitted.name}</h3>
              <p>
                Nothing was sent, because this class demo has no mail service yet. This is
                what the form collected:
              </p>
              <dl>
                <div><dt>Topic</dt><dd>{topicLabel}</dd></div>
                <div><dt>Reply by</dt><dd>{submitted.contactMethod}: {submitted.contact.trim()}</dd></div>
                <div><dt>Time-sensitive</dt><dd>{submitted.urgent ? 'Yes' : 'No'}</dd></div>
                <div><dt>Message</dt><dd>{submitted.message}</dd></div>
              </dl>
              <button type="button" className="btn btn-secondary" onClick={handleReset}>
                Write another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="form" noValidate>
              <div className="field">
                <div className="name-row">
                  <label htmlFor="name">Full name</label>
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
                  placeholder="Your full name"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  aria-required="true"
                  aria-invalid={errors.name ? 'true' : undefined}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                <FieldError id="name-error" message={errors.name} />
              </div>

              {/* Select dropdown, with a placeholder option */}
              <div className="field">
                <label htmlFor="inquiryType">What is this about?</label>
                <select
                  id="inquiryType"
                  name="inquiryType"
                  value={formData.inquiryType}
                  onChange={handleChange}
                  aria-required="true"
                  aria-invalid={errors.inquiryType ? 'true' : undefined}
                  aria-describedby={errors.inquiryType ? 'inquiryType-error' : undefined}
                >
                  <option value="" disabled>Choose a topic</option>
                  {topics.map((topic) => (
                    <option key={topic.value} value={topic.value}>{topic.label}</option>
                  ))}
                </select>
                <FieldError id="inquiryType-error" message={errors.inquiryType} />
              </div>

              {/* Radio buttons shown as two selectable tiles */}
              <div className="field">
                <fieldset>
                  <legend>How should I reply?</legend>
                  <div className="tiles">
                    <label className="tile">
                      <input type="radio" name="contactMethod" value="Email" checked={isEmail} onChange={handleChange} />
                      <Icon name="mail" size={18} />
                      Email
                    </label>
                    <label className="tile">
                      <input type="radio" name="contactMethod" value="LinkedIn" checked={!isEmail} onChange={handleChange} />
                      <Icon name="linkedin" size={18} />
                      LinkedIn
                    </label>
                  </div>
                </fieldset>
              </div>

              {/* The reply address; its label and example follow the radio choice */}
              <div className="field">
                <label htmlFor="contact">{isEmail ? 'Your email' : 'Your LinkedIn profile link'}</label>
                <CustomInput
                  id="contact"
                  type={isEmail ? 'email' : 'text'}
                  inputMode={isEmail ? 'email' : 'url'}
                  name="contact"
                  placeholder={isEmail ? 'name@example.com' : 'linkedin.com/in/your-name'}
                  autoComplete={isEmail ? 'email' : 'off'}
                  value={formData.contact}
                  onChange={handleChange}
                  aria-required="true"
                  aria-invalid={errors.contact ? 'true' : undefined}
                  aria-describedby={errors.contact ? 'contact-error' : undefined}
                />
                <FieldError id="contact-error" message={errors.contact} />
              </div>

              {/* Textarea with a live character count */}
              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  maxLength={MESSAGE_MAX}
                  placeholder="Tell me about the role, project or event, and when you need a reply."
                  value={formData.message}
                  onChange={handleChange}
                  aria-required="true"
                  aria-invalid={errors.message ? 'true' : undefined}
                  aria-describedby={errors.message ? 'message-error message-count' : 'message-count'}
                />
                <FieldError id="message-error" message={errors.message} />
                <p id="message-count" className="counter">{formData.message.length} of {MESSAGE_MAX}</p>
              </div>

              {/* Checkbox */}
              <label className="tile">
                <input type="checkbox" name="urgent" checked={formData.urgent} onChange={handleChange} />
                This message is time-sensitive
              </label>

              <button type="submit" className="btn btn-primary">
                <Icon name="send" size={18} />
                Send message
              </button>
            </form>
          )}
        </div>

        <ContactAside />
      </div>
    </section>
  )
}

export default ContactForm
