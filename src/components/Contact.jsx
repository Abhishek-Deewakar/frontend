import React, { useState } from 'react'
import '../styles/Contact.css'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Placeholder for form submission logic
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">Have a project in mind? Feel free to reach out!</p>
        
        <div className="contact-content">
          <div className="contact-info">
            <div className="info-item">
              <h3>📧 Email</h3>
              <p>abhishek@example.com</p>
            </div>
            <div className="info-item">
              <h3>💼 LinkedIn</h3>
              <a href="https://www.linkedin.com/feed/" target="_blank" rel="noopener noreferrer">
                Connect with me
              </a>
            </div>
            <div className="info-item">
              <h3>🐙 GitHub</h3>
              <a href="https://github.com/" target="_blank" rel="noopener noreferrer">
                Check my repositories
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <button type="submit" className="submit-btn">Send Message</button>
            {submitted && <p className="success-message">Message sent successfully! ✓</p>}
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
