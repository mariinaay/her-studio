import image5 from '../assets/img/image5.jpg'
import image8 from '../assets/img/image8.jpg'

function About() {
  return (
    <main className="about-container">
      <section className="creator-section">
        <div className="creator-image">
          <img src={image5} alt="Créateur" />
        </div>
        <div className="creator-text">
          <span className="section-subtitle">THE VISIONARY</span>
          <h2>ABOUT THE CREATOR</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
          <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
        </div>
      </section>

      <section className="creator-section reverse">
        <div className="creator-image">
          <img src={image8} alt="Créateur" />
        </div>
        <div className="creator-text">
          <span className="section-subtitle">BOTANICAL CARE</span>
          <h2>THE PERFECT BLEND</h2>
          <p>Our story began with a quest for absolute purity. We wanted to reinvent haircare by stripping away the superfluous and keeping only the essential: precious botanical oils, organic plant extracts, and a divine texture that respects the natural integrity of your hair.</p>
          <p>Every formula is crafted like skincare for your scalp. Responsibly sourced and thoughtfully blended, our signature shampoos gently cleanse, deeply hydrate, and restore your hair's natural weightless shine and movement without ever weighing it down.</p>
        </div>
      </section>
    </main>
  )
}

export default About