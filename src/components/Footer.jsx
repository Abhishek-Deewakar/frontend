import React from 'react'
import '../styles/Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>Abhishek Deewakar</h3>
            <p>Full Stack Developer & React Enthusiast</p>
          </div>
          <div className="footer-links">
            <a href="https://www.linkedin.com/feed/" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href="https://github.com/" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href="mailto:abhishek@example.com">Email</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {currentYear} Abhishek Deewakar. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
