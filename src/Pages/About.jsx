import { Link } from 'react-router-dom'

const imageUrl = (id, width = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

function About() {
  return (
    <>
      <section className="page-hero about-hero">
        <img src={imageUrl('photo-1559339352-11d035aa65de', 1800)} alt="The warmly lit dining room" />
        <div className="page-hero-shade" />
        <div className="container page-hero-content">
          <p className="eyebrow light-eyebrow"><span /> A seat at our table</p>
          <h1>A good meal<br /><em>brings us closer.</em></h1>
          <p>We're here for the everyday moments that deserve a little extra care.</p>
        </div>
      </section>

      <section className="section-pad story-section">
        <div className="container story-grid">
          <div className="story-copy reveal">
            <p className="eyebrow"><span /> How it started</p>
            <h2>A neighborhood<br />kind of <em>love story.</em></h2>
            <p className="body-copy">Olive & Ember began with a borrowed kitchen, a well-loved recipe book, and a belief that good food should feel generous. In 2018, we opened our doors on Willow Street and made a promise: keep things seasonal, cook everything with care, and always save a seat for a friend.</p>
            <p className="body-copy">Today, our little dining room is still the same at heart. We work with nearby farms and makers, change our menu with the seasons, and welcome everyone like they belong here—because they do.</p>
            <Link className="text-link" to="/menu">Taste what we're cooking <span aria-hidden="true">→</span></Link>
          </div>
          <div className="story-images reveal">
            <img className="story-image-main" src={imageUrl('photo-1556911220-e15b29be8c8f', 950)} alt="A chef preparing fresh ingredients in the kitchen" />
            <img className="story-image-small" src={imageUrl('photo-1490645935967-10de6ba17061', 500)} alt="Fresh seasonal produce ready for the kitchen" loading="lazy" />
            <span className="story-image-note">Thoughtfully sourced.<br />Lovingly made.</span>
          </div>
        </div>
      </section>

      <section className="values-section section-pad">
        <div className="container">
          <div className="center-heading reveal">
            <p className="eyebrow"><span /> What matters to us</p>
            <h2>Simple things, <em>done well.</em></h2>
          </div>
          <div className="values-grid">
            <article className="value-card reveal"><span className="value-number">01</span><h3>In season, always</h3><p>We cook with what's growing now, partnering with the farmers and makers just down the road.</p></article>
            <article className="value-card reveal"><span className="value-number">02</span><h3>Made by hand</h3><p>From the first chop to the last drizzle, thoughtful cooking is at the heart of every plate.</p></article>
            <article className="value-card reveal"><span className="value-number">03</span><h3>Room for everyone</h3><p>Come as you are. Bring your people. Pull up a chair and let us take care of the rest.</p></article>
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="container about-cta-inner reveal">
          <p className="eyebrow light-eyebrow"><span /> We'd love to meet you</p>
          <h2>There's always room<br />for <em>one more.</em></h2>
          <Link className="button button-light" to="/contact">Come say hello <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  )
}

export default About