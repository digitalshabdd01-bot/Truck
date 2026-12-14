import Link from './Link.jsx'
import './Footer.css'

export default function Footer() {
  function backToTop() {
    const target = document.getElementById('main-content')
    target?.focus({preventScroll: true})
    window.scrollTo({top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'})
  }

  return <footer className="ptx-footer">
    <div className="wrap ptx-footer-heading">
      <div><span className="ptx-eyebrow">Your next shipment starts here</span><h2>Let’s keep your business moving.</h2></div>
      <a href="#/contact-us" className="btn">Discuss your shipment <span aria-hidden="true">→</span></a>
    </div>
    <div className="wrap ptx-footer-grid">
      <div className="ptx-footer-brand">
        <Link to="/" className="brand"><img className="pt-brand-image" src={import.meta.env.BASE_URL + 'images/pillars-transport-logo.webp'} alt="Pillars Transport" width="1600" height="852" /></Link>
        <p>Transportation and logistics support, built around your freight needs.</p>
        <Link to="/careers" className="ptx-careers">Explore careers <span aria-hidden="true">→</span></Link>
      </div>
      <nav aria-label="Footer navigation"><h3>Explore</h3><Link to="/">Home</Link><Link to="/about">About us</Link><Link to="/careers">Careers</Link><Link to="/contact-us">Contact &amp; quotes</Link><Link to="/terms">Terms &amp; Conditions</Link><Link to="/privacy">Privacy Policy</Link></nav>
      <div className="ptx-contact"><h3>Connect with us</h3><address>
        <a href="tel:+16047772904"><span className="ptx-contact-label">Call our team</span>(604) 777-2904</a>
        <a href="mailto:service@pillartransport.com"><span className="ptx-contact-label">Email us</span>service@pillartransport.com</a>
        <a href="https://www.google.com/maps/search/?api=1&query=1425+Derwent+Wy+Delta+BC+V3M+6N3" target="_blank" rel="noopener noreferrer"><span className="ptx-contact-label">Find us · Get directions ↗</span>1425 Derwent Wy<br/>Delta, BC V3M 6N3<br/>Province: British Columbia</a>
      </address></div>
    </div>
    <div className="ptx-footer-bottom">
      <div className="wrap">
        <small className="ptx-footer-credit"> <a href="https://shabddinnovations.in/" target="_blank" rel="noopener noreferrer"> powered by shabdd innoavtions LLP</a></small>
        <small>© {new Date().getFullYear()} PT Logistics Inc. All rights reserved.</small>
        <button type="button" onClick={backToTop}>Back to top <span aria-hidden="true">↑</span></button>
      </div>
    </div>
  </footer>
}
