import React from 'react'
import './App.css'
import { DarkModeProvider } from './context/DarkModeContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

const App = () => {
  return (
    <DarkModeProvider>
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Contact />
      <Footer />
    </DarkModeProvider>
  )
}

export default App