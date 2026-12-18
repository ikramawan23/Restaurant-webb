import { useState } from 'react'
import { Link } from 'react-router-dom'
import menuItems from '../menuItems.js'

const categories = ['Everything', 'Small plates', 'From the kitchen', 'Something sweet']

const imageUrl = (id, width = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

function Menu() {
  const [activeCategory, setActiveCategory] = useState('Everything')
  const shownItems = activeCategory === 'Everything'
    ? menuItems
    : menuItems.filter((item) => item.category === activeCategory)

  return (
    <>
      <section className="menu-intro section-pad">
        <div className="container menu-intro-inner">
          <p className="eyebrow"><span /> Good things, made with care</p>
          <h1>Our <em>seasonal menu.</em></h1>
          <p className="body-copy">A little something to share, a favorite for yourself, and always room for dessert. Our menu changes with the seasons.</p>
          <span className="menu-season">SPRING / SUMMER · BROOKLYN, NY</span>
        </div>
      </section>

      <section className="menu-section section-pad">
        <div className="container">
          <div className="menu-toolbar">
            <div className="category-tabs" role="group" aria-label="Filter menu by category">
              {categories.map((category) => (
                <button
                  type="button"
                  key={category}
                  className={`category-tab${activeCategory === category ? ' selected' : ''}`}
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            <p className="menu-note">Please let us know about any allergies.</p>
          </div>
          <div className="menu-grid" aria-live="polite">
            {shownItems.map((item, index) => (
              <article className="menu-card reveal" key={item.name} style={{ '--delay': `${index * 60}ms` }}>
                <div className="menu-card-image">
                  <img src={imageUrl(item.image)} alt={item.name} loading="lazy" />
                  {item.tag && <span className="dish-tag">{item.tag}</span>}
                </div>
                <div className="menu-card-content">
                  <p className="dish-category">{item.category}</p>
                  <div className="menu-item-heading"><h2>{item.name}</h2><span>${item.price}</span></div>
                  <p className="dish-description">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="menu-bottom-cta">
        <div className="container menu-bottom-inner">
          <div><p className="eyebrow"><span /> Make it a date</p><h2>Save a seat <em>for yourself.</em></h2></div>
          <Link className="button" to="/contact">Book a table <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  )
}

export default Menu