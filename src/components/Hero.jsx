import React from 'react'
import '../styles/Hero.css'

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Hello, I'm Abhishek Deewakar</h1>
        <p className="hero-subtitle">Full Stack Developer & Problem Solver</p>
        <p className="hero-description">
          I create beautiful, responsive, and high-performance web applications. 
          Specialized in React, JavaScript, and modern web technologies. 
          Let's build something amazing together!
        </p>
        <div className="hero-buttons">
          <button className="btn btn-primary" onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}>
            View My Work
          </button>
          <button className="btn btn-secondary" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
            Get In Touch
          </button>
        </div>
      </div>
      <div className="hero-image">
        <div className="avatar">AD</div>
      </div>
    </section>
  )
}

export default Hero
