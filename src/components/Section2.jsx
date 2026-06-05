import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import section2Img from '../assets/mockup.png'

export default function Section2() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Teks dari kiri
      gsap.fromTo('.s2-text',
        { opacity: 0, x: -60 },
        { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: '.s2-section', start: 'top 80%' } }
      )
      // Mockup dari kanan
      gsap.fromTo('.s2-img',
        { opacity: 0, x: 80 },
        { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out', delay: 0.15,
          scrollTrigger: { trigger: '.s2-section', start: 'top 80%' } }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section className="s2-section" ref={sectionRef}>
      <div className="s2-inner">
        <div className="s2-text">
          <h2 className="s2-heading">Chats for your<br />distributed teams</h2>
          <p className="s2-desc">
            Team combines the immediacy of real-time chat
            with an email threading model. With Team, you can
            catch up on important conversations while ignoring
            irrelevant ones.
          </p>
          <a href="#" className="s2-link">Learn more →</a>
        </div>
        <div className="s2-img">
          <img src={section2Img} alt="mockup" />
        </div>
      </div>
    </section>
  )
}