export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-logo">
        team<span className="dot">.</span>
      </div>

      <div className="nav-right">
        <ul className="nav-links">
          <li><a href="#">Product</a></li>
          <li><a href="#">Blog</a></li>
          <li><a href="#">Support</a></li>
          <li><a href="#">Log In</a></li>
        </ul>

        <button className="nav-cta">
          Get Access
        </button>
      </div>
    </nav>
  )
}