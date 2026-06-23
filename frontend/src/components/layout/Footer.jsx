import logo from '../../assets/img/logo2.jpg'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <img src={logo} alt="Logo" className="footer-logo" />
        </div>
        <div>
          <p className="col-title">Information</p>
          <ul className="col-links">
            <li><a href="#">About Us</a></li>
            <li><a href="#">More Search</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Testimonials</a></li>
            <li><a href="#">Events</a></li>
          </ul>
        </div>
        <div>
          <p className="col-title">Helpful Links</p>
          <ul className="col-links">
            <li><a href="#">Services</a></li>
            <li><a href="#">Supports</a></li>
            <li><a href="#">Terms & Condition</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>
        <div>
          <p className="col-title">Our Services</p>
          <ul className="col-links">
            <li><a href="#">Beauty list</a></li>
            <li><a href="#">Order</a></li>
            <li><a href="#">Return & Exchange</a></li>
            <li><a href="#">Fashion list</a></li>
            <li><a href="#">Blog</a></li>
          </ul>
        </div>
        <div>
          <p className="col-title">Contact Us</p>
          <div className="contact-item">📞 +91 9999 999 999</div>
          <div className="contact-item">✉️ your@email.com</div>
          <div className="social-row">
            <a href="#" className="social-icon"><i className="fab fa-facebook-f"></i></a>
            <a href="#" className="social-icon"><i className="fab fa-instagram"></i></a>
            <a href="#" className="social-icon"><i className="fab fa-youtube"></i></a>
            <a href="#" className="social-icon"><i className="fab fa-tiktok"></i></a>
            <a href="#" className="social-icon"><i className="fab fa-pinterest"></i></a>
            <a href="#" className="social-icon"><i className="fab fa-x-twitter"></i></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>2026 © company Ltd. | All Right Reserved</span>
        <div className="footer-bottom-links">
          <a href="#">FAQ</a>
          <a href="#">Privacy</a>
          <a href="#">Terms & Condition</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer