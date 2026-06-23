import { Link } from 'react-router-dom'
import heroImg from '../assets/img/image.jpg'
import stephImg from '../assets/img/image_acceuil3.jpg'
import diversityImg from '../assets/img/image_acceuil_2.jpg'

function Home() {
  return (
    <main>
      <section className="hero-section">
        <div className="image-hero-container">
          <h1 className="main-title">WELCOME</h1>
          <img src={heroImg} alt="Image d'accueil" />
        </div>
      </section>

      <section className="about-section">
        <div className="about-image-container">
          <img src={stephImg} alt="Stephanie Bell MUA" />
        </div>
        <div className="about-text-container">
          <span className="about-subtitle">The Artist Behind Your Crown</span>
          <h2 className="about-title">Meet Steph</h2>
          <p className="about-paragraph">
            Throughout the almost nine years working with hair aesthetics,
            Stephanie has learned to prioritize quality over quantity. She dedicates
            ample time to work closely with each client to understand their exact vision,
            ensuring everyone leaves completely satisfied.
          </p>
          <p className="about-paragraph">
            Known for her friendly personality, Stephanie ensures that every person
            who sits in her chair feels comfortable, guaranteeing an enjoyable and
            luxurious experience.
          </p>
          <Link to="/about" className="about-button">My Story</Link>
        </div>
      </section>

      <section className="about-section">
        <div className="about-text-container">
          <span className="about-subtitle">A Celebration of Sisterhood &amp; Textures</span>
          <h2 className="about-title">The Power of Diverse Beauty</h2>
          <p className="about-paragraph">
            True beauty lies in individuality, and nothing exemplifies this more than the stunning variety of hair textures that women carry as their natural crowns. Our mission is deeply rooted in honoring this rich diversity, creating an inclusive sanctuary where every texture, from the tightest coily patterns to the smoothest silken strands, is understood, celebrated, and elevated to its highest potential.
          </p>
          <p className="about-paragraph">
            When women come together, their shared energy creates a powerful statement of sisterhood and confidence. Whether it is the intricate artistry of protective braids, the rich and bold volume of natural curls, the effortless flow of soft beach waves, or the sharp elegance of a sleek look, we see every single hair type as a unique canvas that deserves bespoke expertise and premium care.
          </p>
          <p className="about-paragraph">
            We don't believe in a one-size-fits-all approach to hair aesthetics. Instead, we dive deep into the science and art of all hair textures to ensure your crown is perfectly protected, deeply nourished, and flawlessly styled. Every woman who steps into our world is invited to embrace her authentic self, leaving our chair feeling deeply seen, uniquely empowered, and radiantly beautiful.
          </p>
        </div>
        <div className="about-image-container">
          <img src={diversityImg} alt="Diversity and Hair Styles" />
        </div>
      </section>
    </main>
  )
}

export default Home