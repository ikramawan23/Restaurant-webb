import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link className="brand footer-logo" to="/">
              <span className="brand-mark" aria-hidden="true">O<span>&</span>E</span>
              <span className="brand-name">OLIVE <span>&</span> EMBER<small>NEIGHBORHOOD KITCHEN</small></span>
            </Link>
            <p>Good food, good company, and a seat waiting for you.</p>
          </div>
          <div className="footer-column">
            <h3>Explore</h3>
            <Link to="/about">About</Link>
            <Link to="/menu">Seasonal menu</Link>
            <Link to="/gallery">Gallery</Link>
          </div>
          <div className="footer-column">
            <h3>Come by</h3>
            <p>214 Willow Street<br />Brooklyn, NY 11201</p>
            <a href="tel:+17185550142">(718) 555-0142</a>
            <a href="mailto:hello@oliveandember.com">hello@oliveandember.com</a>
          </div>
          <div className="footer-column">
            <h3>Hours</h3>
            <p>Tue–Thu · 4pm–10pm<br />Fri–Sun · 11am–11pm<br />Monday · Closed</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Olive & Ember. Made with care.</span>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram ↗</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer