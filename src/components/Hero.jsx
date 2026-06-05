import { useEffect } from 'react'
import { gsap } from 'gsap'
import heroBg from '../assets/hero-bg.jpg'

export default function Hero() {

  useEffect(() => {

    gsap.fromTo(
      '.hero-content',
      {
        opacity: 0,
        y: 50
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out'
      }
    )

    gsap.fromTo(
      '.hero-bg-img',
      {
        scale: 1.1
      },
      {
        scale: 1,
        duration: 2,
        ease: 'power2.out'
      }
    )

  }, [])

  return (
    <section className="hero-section">

      <img
        src={heroBg}
        alt=""
        className="hero-bg-img"
      />

      <div className="hero-overlay"></div>

      <div className="hero-content">

        <h1 className="hero-title">
          Instant collaboration
          <br />
          for remote teams
        </h1>

        <p className="hero-desc">
          All-in-one place for your remote team to chat,
          collaborate and track project progress.
        </p>

        <div className="hero-form">

          <div className="email-wrap">
            <input
              type="email"
              placeholder="Email"
              className="email-input"
            />
            <span className="arrow-icon">→</span>
          </div>

          <button className="btn-blue">
            Get Early Access
          </button>

        </div>

      </div>

    </section>
  )
}