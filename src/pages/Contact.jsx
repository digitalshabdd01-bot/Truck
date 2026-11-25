import Heading from '../components/Heading.jsx'
import Inquiry from '../components/Inquiry.jsx'
import Link from '../components/Link.jsx'

export default function Contact(){return <><Heading tag="Contact / Start a conversation" title="Let’s talk freight.">Tell us what you need to move, where it is going, and how we can help.</Heading><section className="section wrap split"><div><div className="eyebrow">Get in touch</div><h2>Start with a conversation.</h2><p>For shipment enquiries, include origin, destination, timing and cargo details in your message.</p><div className="actions"><Link className="btn outline" to="/careers">Looking for a career? ↗</Link></div></div><Inquiry/></section></>}
