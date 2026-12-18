import { useState } from 'react'
import { Link } from 'react-router-dom'

const photos = [
  { title: 'The long-table supper', category: 'At the table', image: 'photo-1414235077428-338989a2e8c0', shape: 'tall' },
  { title: 'A little something sweet', category: 'From the kitchen', image: 'photo-1488477181946-6428a0291777', shape: 'wide' },
  { title: 'Good things growing', category: 'From the kitchen', image: 'photo-1540420773420-3366772f4999', shape: 'square' },
  { title: 'The evening glow', category: 'Around the room', image: 'photo-1517248135467-4c7edcad34c4', shape: 'wide' },
  { title: 'Pasta, made by hand', category: 'From the kitchen', image: 'photo-1473093295043-cdd812d0e601', shape: 'tall' },
  { title: 'A place for your people', category: 'At the table', image: 'photo-1514933651103-005eec06c04b', shape: 'square' },
  { title: 'A toast to tonight', category: 'Around the room', image: 'photo-1510812431401-41d2bd2722f3', shape: 'tall' },
  { title: 'Straight from the garden', category: 'From the kitchen', image: 'photo-1490645935967-10de6ba17061', shape: 'wide' },
  { title: 'The neighborhood table', category: 'At the table', image: 'photo-1528605248644-14dd04022da1', shape: 'square' },
]

const filters = ['Everything', 'At the table', 'From the kitchen', 'Around the room']
const imageUrl = (id, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

function Gallery() {
  const [activeFilter, setActiveFilter] = useState('Everything')
  const visiblePhotos = activeFilter === 'Everything'
    ? photos
    : photos.filter((photo) => photo.category === activeFilter)

  return (
    <>
      <section className="gallery-intro section-pad">
        <div className="container">
          <p className="eyebrow"><span /> Little moments, well spent</p>
          <h1>A glimpse of <em>our place.</em></h1>
          <p className="body-copy">The plates we pass, the room we love, and the people who make it feel like home.</p>
        </div>
      </section>
      <section className="gallery-section">
        <div className="container">
          <div className="gallery-toolbar">
            <div className="category-tabs" role="group" aria-label="Filter gallery">
              {filters.map((filter) => (
                <button
                  type="button"
                  key={filter}
                  className={`category-tab${activeFilter === filter ? ' selected' : ''}`}
                  aria-pressed={activeFilter === filter}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
            <span className="gallery-count">{visiblePhotos.length} little moments</span>
          </div>
          <div className="gallery-grid" aria-live="polite">
            {visiblePhotos.map((photo, index) => (
              <figure className={`gallery-item ${photo.shape} reveal`} key={photo.title} style={{ '--delay': `${index * 55}ms` }}>
                <img src={imageUrl(photo.image, 950)} alt={photo.title} loading="lazy" />
                <figcaption><span>{photo.category}</span><strong>{photo.title}</strong></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <section className="gallery-cta">
        <div className="container gallery-cta-inner">
          <div><p className="eyebrow"><span /> Better in person</p><h2>Come make a <em>memory.</em></h2></div>
          <Link className="button" to="/contact">Find your seat <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  )
}

export default Gallery