import React from 'react'
import '../styles/About.css'

const About = () => {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a passionate full-stack developer with a keen interest in creating responsive, 
              user-friendly web applications. With expertise in React, JavaScript, and modern web technologies,
              I bring ideas to life through clean, efficient code.
            </p>
            <p>
              My journey in web development has been driven by a commitment to continuous learning 
              and building solutions that make a real impact. I love working on challenging projects 
              and collaborating with talented teams to deliver exceptional results.
            </p>
            <p>
              When I'm not coding, I enjoy exploring new technologies, contributing to open-source projects,
              and sharing knowledge with the developer community.
            </p>
          </div>
          <div className="skills">
            <h3>Skills & Technologies</h3>
            <div className="skills-grid">
              <div className="skill-item">React</div>
              <div className="skill-item">JavaScript</div>
              <div className="skill-item">CSS/HTML</div>
              <div className="skill-item">Node.js</div>
              <div className="skill-item">Git</div>
              <div className="skill-item">REST APIs</div>
              <div className="skill-item">MongoDB</div>
              <div className="skill-item">Web Design</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
