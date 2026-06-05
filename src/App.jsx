import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar      from './components/Navbar'
import Hero        from './components/Hero'
import Section2    from './components/Section2'
import Section3to5 from './components/Section3to5'
import Section6    from './components/Section6'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Section2 />
      <Section3to5 />
      <Section6 />
    </div>
  )
}