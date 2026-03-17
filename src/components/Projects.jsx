import React from 'react'
import '../styles/Projects.css'

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-featured e-commerce application with product catalog, shopping cart, and secure payment integration using Stripe. Features include inventory management and order tracking.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      liveLink: 'https://github.com/',
      codeLink: 'https://github.com/'
    },
    {
      id: 2,
      title: 'Task Management System',
      description: 'A collaborative task management tool with real-time updates, team collaboration features, task prioritization, and progress tracking. Includes beautiful UI with drag-and-drop functionality.',
      technologies: ['React', 'Firebase', 'Tailwind CSS'],
      liveLink: 'https://github.com/',
      codeLink: 'https://github.com/'
    },
    {
      id: 3,
      title: 'Weather Intelligence App',
      description: 'Real-time weather forecasting application with interactive maps, detailed analytics, 7-day forecast, and weather alerts. Fully responsive design for all devices.',
      technologies: ['React', 'OpenWeather API', 'Chart.js'],
      liveLink: 'https://github.com/',
      codeLink: 'https://github.com/'
    },
    {
      id: 4,
      title: 'Social Connection Platform',
      description: 'A responsive social media platform with user profiles, post creation, real-time notifications, likes, comments, and user search functionality built with modern best practices.',
      technologies: ['React', 'REST API', 'CSS Grid'],
      liveLink: 'https://github.com/',
      codeLink: 'https://github.com/'
    }
  ]

  return (
    <section id="projects" className="projects">
      <div className="projects-container">
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">Showcase of my latest and most impactful work</p>
        <div className="projects-grid">
          {projects.map(project => (
            <div key={project.id} className="project-card">
              <div className="project-header">
                <h3>{project.title}</h3>
              </div>
              <p className="project-description">{project.description}</p>
              <div className="project-tech">
                {project.technologies.map((tech, idx) => (
                  <span key={idx} className="tech-tag">{tech}</span>
                ))}
              </div>
              <div className="project-links">
                <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="link-btn">
                  Live Demo
                </a>
                <a href={project.codeLink} target="_blank" rel="noopener noreferrer" className="link-btn code">
                  View Code
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
