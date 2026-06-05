import img from '../assets/section345-img-con.png'

export default function Section3to5() {
  return (
    <section className="section345">

      <div className="section345-img-con">

        <img
          src={img}
          alt=""
          className="section345-img"
        />

      </div>

      <div className="section345-text">

        <h2 className="section-title">
          Manage your tasks
          <br />
          efficiently
        </h2>

        <p className="section-desc">
          Keep track of all your work in one place.
        </p>

      </div>

    </section>
  )
}