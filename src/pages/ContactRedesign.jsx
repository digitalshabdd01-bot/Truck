import Heading from '../components/Heading.jsx'
import Inquiry from '../components/Inquiry.jsx'
import Link from '../components/Link.jsx'
import ContactInfoCard from '../components/ContactInfoCard.jsx'
import ContactMap from '../components/ContactMap.jsx'
import {CoverageNetwork} from './Home.jsx'
import './Contact.css'
import './contact-map-overrides.css'

export default function Contact(){
  return <div className="contact-page-shell">
    <Heading tag="Contact / Start a conversation" title="Let’s talk freight.">Connect with our transportation team to discuss your cargo requirements, destination and preferred delivery schedule.</Heading>
    <section className="section contactSection">
      <div className="wrap contactStack">
        <div className="contactIntro">
          <div className="eyebrow">Get in touch</div>
          <h2>Start with a conversation.</h2>
          <p>For freight enquiries, please include the shipment origin and destination, cargo specifications, preferred dates and any special handling requirements to help our team assess suitable transportation options.</p>
          <div className="actions"><Link className="btn outline" to="/careers">Looking for a career? →</Link></div>
        </div>
        <div className="contactMapForm"><CoverageNetwork/><div className="contactForm"><Inquiry/></div></div>
        <div className="contactCards">
          <ContactInfoCard title="Email Us" icon="email"><a href="mailto:service@pillartransport.com">service@pillartransport.com</a></ContactInfoCard>
          <ContactInfoCard title="Call Us" icon="phone"><a href="tel:+16047772904">(604) 777-2904</a></ContactInfoCard>
          <ContactInfoCard title="Visit Us" icon="location">1425 Derwent Wy, Delta, BC V3M 6N3<br/>Province: British Columbia</ContactInfoCard>
          <ContactInfoCard title="Quick Response" icon="clock">This preview validates the form locally; it does not send or save submissions.</ContactInfoCard>
        </div>
      </div>
    </section>
    <ContactMap/>
  </div>
}
