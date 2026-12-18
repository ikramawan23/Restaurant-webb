import { Link } from 'react-router-dom'
import menuItems from '../menuItems.js'

const imageUrl = (id, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

function Home() {
  const favorites = menuItems.slice(0, 3)

  return (
    <>
      <section className="hero-section">
        <div className="hero-image" role="img" aria-label="A table set for a cozy dinner" />
        <div className="hero-shade" />
        <div className="hero-content container">
          <p className="eyebrow light-eyebrow"><span /> A little neighborhood, a lot of heart</p>
          <h1>Gather around.<br /><em>Stay a while.</em></h1>
          <p className="hero-copy">Seasonal plates, slow evenings, and the kind of welcome that feels like coming home.</p>
          <div className="hero-actions">
            <Link className="button" to="/menu">Explore our menu <span aria-hidden="true">↗</span></Link>
            <Link className="text-link light-link" to="/contact">Find your seat <span aria-hidden="true">→</span></Link>
          </div>
          <div className="hero-note"><span className="note-line" /> Brooklyn, NY <span className="note-dot">·</span> Est. 2018</div>
        </div>
        <a className="scroll-cue" href="#welcome"><span /> Scroll to explore</a>
      </section>

      <section className="welcome-section section-pad" id="welcome">
        <div className="container welcome-grid">
          <div className="welcome-copy reveal">
            <p className="eyebrow"><span /> Welcome to our table</p>
            <h2>Food tastes better<br />when <em>we share it.</em></h2>
            <p className="body-copy">Olive & Ember is a neighborhood restaurant built around the simple things: ingredients grown with care, food made by hand, and a table with room for one more.</p>
            <Link className="text-link" to="/about">A little about us <span aria-hidden="true">→</span></Link>
          </div>
          <div className="welcome-photo-wrap reveal">
            <img className="welcome-photo" src={imageUrl('photo-1414235077428-338989a2e8c0', 1100)} alt="Friends sharing a meal around a candlelit table" />
            <div className="photo-caption"><span className="caption-mark">O<span>&</span>E</span><span>Made for lingering.</span></div>
          </div>
          <div className="welcome-stamp" aria-hidden="true">GOOD<br />FOOD<br /><span>GOOD</span><br />PEOPLE</div>
        </div>
      </section>

      <section className="favorites-section section-pad">
        <div className="container">
          <div className="section-heading reveal">
            <div>
              <p className="eyebrow"><span /> From our kitchen</p>
              <h2>A few house <em>favorites.</em></h2>
            </div>
            <Link className="text-link desktop-link" to="/menu">See the full menu <span aria-hidden="true">→</span></Link>
          </div>
          <div className="dish-grid">
            {favorites.map((dish, index) => (
              <article className="dish-card reveal" key={dish.name} style={{ '--delay': `${index * 100}ms` }}>
                <Link className="dish-image-link" to="/menu" aria-label={`See ${dish.name} on the menu`}>
                  <img src={imageUrl(dish.image, 850)} alt={dish.name} loading="lazy" />
                  {dish.tag && <span className="dish-tag">{dish.tag}</span>}
                  <span className="dish-arrow" aria-hidden="true">↗</span>
                </Link>
                <div className="dish-info">
                  <div><p className="dish-category">{dish.category}</p><h3>{dish.name}</h3></div>
                  <span className="dish-price">${dish.price}</span>
                </div>
                <p className="dish-description">{dish.description}</p>
              </article>
            ))}
          </div>
          <Link className="text-link mobile-link" to="/menu">See the full menu <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="quote-band">
        <div className="container quote-inner reveal">
          <span className="quote-mark" aria-hidden="true">“</span>
          <blockquote>Our kind of place is the one where<br /> dinner turns into <em>one more story.</em></blockquote>
          <span className="quote-credit">— The Olive & Ember promise</span>
        </div>
      </section>

      <section className="visit-section section-pad">
        <div className="container visit-grid">
          <div className="visit-photo reveal">
            <img src={imageUrl('photo-1517248135467-4c7edcad34c4', 1000)} alt="Warm, welcoming dining room at Olive & Ember" loading="lazy" />
            <span className="visit-photo-label">Your table is waiting</span>
          </div>
          <div className="visit-copy reveal">
            <p className="eyebrow"><span /> Make an evening of it</p>
            <h2>Come hungry.<br /><em>Leave happy.</em></h2>
            <p className="body-copy">Whether it's a weeknight catch-up or a reason worth celebrating, we'd love to have you at our table.</p>
            <div className="hours-list">
              <div><span>Tuesday – Thursday</span><strong>4:00 – 10:00 pm</strong></div>
              <div><span>Friday – Sunday</span><strong>11:00 am – 11:00 pm</strong></div>
              <div><span>Monday</span><strong>Taking a little rest</strong></div>
            </div>
            <Link className="button" to="/contact">Plan your visit <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home