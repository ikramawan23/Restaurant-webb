import { useState } from 'react'

function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <section className="contact-intro section-pad">
        <div className="container">
          <p className="eyebrow"><span /> Let's make a plan</p>
          <h1>We saved you <em>a seat.</em></h1>
          <p className="body-copy">Planning a visit, a celebration, or just have a question? We'd love to hear from you.</p>
        </div>
      </section>

      <section className="contact-section">
        <div className="container contact-grid">
          <div className="contact-details">
            <div className="contact-detail-block">
              <span className="contact-label">Come find us</span>
              <h2>Right here in<br /><em>the neighborhood.</em></h2>
              <p>214 Willow Street<br />Brooklyn, NY 11201</p>
              <a className="text-link" href="https://maps.google.com/?q=214+Willow+Street+Brooklyn+NY+11201" target="_blank" rel="noreferrer">Get directions <span aria-hidden="true">↗</span></a>
            </div>
            <div className="contact-detail-block contact-meta">
              <span className="contact-label">Give us a ring</span>
              <a href="tel:+17185550142">(718) 555-0142</a>
              <a href="mailto:hello@oliveandember.com">hello@oliveandember.com</a>
            </div>
            <div className="contact-detail-block contact-meta">
              <span className="contact-label">When the lights are on</span>
              <p>Tue–Thu · 4pm–10pm<br />Fri–Sun · 11am–11pm<br />Monday · Closed</p>
            </div>
            <div className="contact-map" role="img" aria-label="Map showing the Brooklyn neighborhood around Willow Street">
              <div className="map-card"><span className="map-pin">O&E</span><strong>Olive & Ember</strong><span>214 Willow Street</span></div>
              <span className="map-label map-label-one">WILLOW ST</span>
              <span className="map-label map-label-two">BROOKLYN</span>
            </div>
          </div>

          <div className="contact-form-wrap">
            <p className="eyebrow"><span /> Book a table</p>
            <h2>Tell us a little <em>about it.</em></h2>
            <p className="form-intro">For same-day reservations, please call us directly.</p>
            {submitted ? (
              <div className="form-success" role="status">
                <span className="success-check" aria-hidden="true">✓</span>
                <h3>Thanks for reaching out.</h3>
                <p>Your request is ready. This demo doesn't send messages yet, so please call us to confirm your reservation.</p>
                <button className="text-link form-reset" type="button" onClick={() => setSubmitted(false)}>Send another request <span aria-hidden="true">→</span></button>
              </div>
            ) : (
              <form className="reservation-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <label>Your name<input name="name" type="text" placeholder="How should we address you?" autoComplete="name" required /></label>
                  <label>Email address<input name="email" type="email" placeholder="you@example.com" autoComplete="email" required /></label>
                </div>
                <div className="form-row">
                  <label>Phone number<input name="phone" type="tel" placeholder="(555) 000-0000" autoComplete="tel" required /></label>
                  <label>Number of guests
                    <select name="guests" defaultValue="" required>
                      <option value="" disabled>Select guests</option>
                      <option>1 guest</option><option>2 guests</option><option>3 guests</option><option>4 guests</option><option>5 guests</option><option>6 guests</option><option>7+ guests</option>
                    </select>
                  </label>
                </div>
                <div className="form-row">
                  <label>Preferred date<input name="date" type="date" required /></label>
                  <label>Preferred time
                    <select name="time" defaultValue="" required>
                      <option value="" disabled>Select a time</option>
                      <option>11:00 am</option><option>12:00 pm</option><option>1:00 pm</option><option>4:00 pm</option><option>5:00 pm</option><option>6:00 pm</option><option>7:00 pm</option><option>8:00 pm</option><option>9:00 pm</option>
                    </select>
                  </label>
                </div>
                <label>Anything else we should know?<textarea name="message" rows="3" placeholder="A special occasion, dietary needs, or just say hello..." /></label>
                <button className="button form-submit" type="submit">Send reservation request <span aria-hidden="true">↗</span></button>
                <p className="form-disclaimer">We'll do our best to make it work and follow up to confirm your table.</p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact