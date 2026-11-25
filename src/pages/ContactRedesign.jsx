import Heading from '../components/Heading.jsx'
import Inquiry from '../components/Inquiry.jsx'
import Link from '../components/Link.jsx'
import ContactInfoCard from '../components/ContactInfoCard.jsx'
import ContactMap from '../components/ContactMap.jsx'
import './Contact.css'
import './contact-map-overrides.css'

export default function Contact(){
  return <>
    <Heading tag="Contact / Start a conversation" title="Let’s talk freight.">Tell us what you need to move, where it is going, and how we can help.</Heading>
    <section className="section contactSection">
      <div className="wrap contactStack">
        <div className="contactIntro">
          <div className="eyebrow">Get in touch</div>
          <h2>Start with a conversation.</h2>
          <p>For shipment enquiries, include origin, destination, timing and cargo details in your message.</p>
          <div className="actions"><Link className="btn outline" to="/careers">Looking for a career? ↗</Link></div>
        </div>
        <div className="contactForm"><Inquiry/></div>
        <div className="contactCards">
          <ContactInfoCard title="Email Us"><a href="mailto:service@pillarsnetwork.com">service@pillarsnetwork.com</a></ContactInfoCard>
          <ContactInfoCard title="Call Us"><a href="tel:+16042454033">+1 (604) 245-4033</a></ContactInfoCard>
          <ContactInfoCard title="Visit Us">2nd Floor, 1425 Derwent Way, Delta, British Columbia V3M 6N3, Canada.</ContactInfoCard>
          <ContactInfoCard title="Quick Response">This preview validates the form locally; it does not send or save submissions.</ContactInfoCard>
        </div>
      </div>
    </section>
    <ContactMap/>
  </>
}
