import { useState } from 'react'

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.id]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', phone: '', subject: '', message: '' })
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <>
      <header className="contact-header">
        <h1>Contact Us</h1>
      </header>

      <main className="main-wrapper">
        <section className="content-section">
          <div className="form-container">

            {sent && (
              <div style={{
                backgroundColor: '#e8f5e9',
                color: '#2e7d32',
                padding: '14px 20px',
                borderRadius: '6px',
                marginBottom: '20px',
                fontFamily: 'inherit',
                fontSize: '0.95rem',
                border: '1px solid #a5d6a7'
              }}>
                 Votre message a bien été envoyé !
              </div>
            )}

            <form className="grid-form" onSubmit={handleSubmit}>
              <div className="input-box">
                <label htmlFor="name">Full Name:</label>
                <input type="text" id="name" placeholder="Name" value={form.name} onChange={handleChange} required />
              </div>
              <div className="input-box">
                <label htmlFor="email">Email Address:</label>
                <input type="email" id="email" placeholder="Email" value={form.email} onChange={handleChange} required />
              </div>
              <div className="input-box">
                <label htmlFor="phone">Phone Numbers:</label>
                <input type="text" id="phone" placeholder="ex: 012345678" value={form.phone} onChange={handleChange} />
              </div>
              <div className="input-box">
                <label htmlFor="subject">Subject:</label>
                <input type="text" id="subject" placeholder="Enter Keyword" value={form.subject} onChange={handleChange} />
              </div>
              <div className="input-box full-width">
                <label htmlFor="message">Your Message:</label>
                <textarea id="message" rows="6" placeholder="Message" value={form.message} onChange={handleChange} required></textarea>
              </div>
              <div className="full-width">
                <button type="submit" className="btn-send">Send Message</button>
              </div>
            </form>
          </div>

          <aside className="info-sidebar">
            <h3>Contact Us</h3>

            <div className="info-block">
              <h4>Address:</h4>
              <p>Place d'Italie, 75013 Paris<br />France</p>
            </div>

            <div className="info-block">
              <h4>Information:</h4>
              <p>1-333-345-6666</p>
              <p>hi.themesflat@gmail.com</p>
            </div>

            <div className="info-block">
              <h4>Open time:</h4>
              <p>Monday - Friday: 08:00 - 20:00</p>
              <p>Saturday - Sunday: 10:00 - 18:00</p>
            </div>

            <div className="info-block">
              <h4>Follow Us:</h4>
              <div className="social-icons">
                <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
                <a href="#"><i className="fa-brands fa-instagram"></i></a>
                <a href="#"><i className="fa-brands fa-youtube"></i></a>
                <a href="#"><i className="fa-brands fa-x-twitter"></i></a>
                <a href="#"><i className="fa-brands fa-pinterest-p"></i></a>
              </div>
            </div>
          </aside>
        </section>
      </main>
    </>
  )
}

export default Contact