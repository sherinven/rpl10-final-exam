import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'

import reviewImg from '../assets/Review-Carousel.png'
import titleImg from '../assets/What people say about Team.png'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const reviews = [
  {
    stars: 5,
    name: 'Chealsea Morgan',
    role: 'CEO at Subway',
    img: reviewImg,
    text: 'Vestibulum eu quam nec neque pellentesque efficitur id eget nisl. Proin porta est convallis lacus blandit pretium sed non enim.',
  },
  {
    stars: 5,
    name: 'Nick Cave',
    role: 'CMO at Nokia',
    img: reviewImg,
    text: 'In a laoreet purus. Integer turpis quam, laoreet id orci nec, ultrices lacinia nunc.',
  },
  {
    stars: 5,
    name: 'Lana Rosenfeld',
    role: 'Senior VP of Pinterest',
    img: reviewImg,
    text: 'Aliquam pulvinar vestibulum blandit. Donec sed nisl libero.',
  },
  {
    stars: 5,
    name: 'Marco Silva',
    role: 'CTO at Spotify',
    img: reviewImg,
    text: 'Porta pellentesque Morbi ullamcorper tincidunt.',
  },
]

export default function Section6() {
  return (
    <section className="s6-section">
      <div className="container">

        <img
          src={titleImg}
          alt="What people say about Team"
          className="s6-top-img"
        />

        <h2 className="s6-heading">
          What people say about Team
        </h2>

        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={24}
          slidesPerView={3}
          navigation={{
            prevEl: '.s6-prev',
            nextEl: '.s6-next',
          }}
          pagination={{ clickable: true }}
          className="s6-swiper"
        >
          {reviews.map((r, i) => (
            <SwiperSlide key={i}>
              <div className="s6-card">

                <div className="s6-stars">
                  {'★'.repeat(r.stars)}
                </div>

                <p className="s6-text">
                  {r.text}
                </p>

                <div className="s6-author">

                  <div className="s6-ava">
                    <img
                      src={r.img}
                      alt={r.name}
                    />
                  </div>

                  <div>
                    <div className="s6-name">
                      {r.name}
                    </div>

                    <div className="s6-role">
                      {r.role}
                    </div>
                  </div>

                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="s6-nav">
          <button className="s6-prev s6-nav-btn">←</button>
          <button className="s6-next s6-nav-btn">→</button>
        </div>

      </div>
    </section>
  )
}