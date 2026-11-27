import Heading from '../components/Heading.jsx'
import Inquiry from '../components/Inquiry.jsx'
import {useEffect,useRef,useState} from 'react'
import QuoteForm from '../components/QuoteForm.jsx'
import ContactInfoCard from '../components/ContactInfoCard.jsx'
import ContactMap from '../components/ContactMap.jsx'
import {CoverageNetwork} from './Home.jsx'
import './Contact.css'
import './contact-map-overrides.css'

function modeFromHash(){
  return new URLSearchParams(window.location.hash.split('?')[1]||'').get('form')==='quote'?'quote':'enquiry'
}
function revealForm(panel){
  panel?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'})
}
export default function Contact(){
  const [formMode,setFormMode]=useState(modeFromHash)
  const formRef=useRef(null)
  useEffect(()=>{
    let frame=0
    function revealQuote(){
      cancelAnimationFrame(frame)
      frame=requestAnimationFrame(()=>revealForm(formRef.current))
    }
    function syncMode(){
      const mode=modeFromHash()
      setFormMode(mode)
      if(mode==='quote')revealQuote()
    }
    if(modeFromHash()==='quote')revealQuote()
    window.addEventListener('hashchange',syncMode)
    return()=>{cancelAnimationFrame(frame);window.removeEventListener('hashchange',syncMode)}
  },[])
  function selectForm(mode){
    setFormMode(mode)
    window.history.replaceState(window.history.state,'',mode==='quote'?'#/contact-us?form=quote':'#/contact-us')
    requestAnimationFrame(()=>revealForm(formRef.current))
  }
  return <div className="contact-page-shell">
    <Heading tag="Contact / Start a conversation" title="Let’s talk freight.">Connect with our transportation team to discuss your cargo requirements, destination and preferred delivery schedule.</Heading>
    <section className="section contactSection">
      <div className={'wrap contactStack'+(formMode==='quote'?' contactQuoteLayout':'')}>
        <div className="contactIntro">
          <div className="eyebrow">Get in touch</div>
          <h2>Start with a conversation.</h2>
          <p>For freight enquiries, please include the shipment origin and destination, cargo specifications, preferred dates and any special handling requirements to help our team assess suitable transportation options.</p>
          <div className="actions contactFormChoices" role="group" aria-label="Choose a contact form">
            <button type="button" className={'btn'+(formMode==='enquiry'?'':' outline')} aria-pressed={formMode==='enquiry'} aria-controls="contact-enquiry-panel" onClick={()=>selectForm('enquiry')}>Enquiry →</button>
            <button type="button" className={'btn'+(formMode==='quote'?'':' outline')} aria-pressed={formMode==='quote'} aria-controls="contact-quote-panel" onClick={()=>selectForm('quote')}>Request a Quote →</button>
          </div>
        </div>
        <div className="contactMapForm"><CoverageNetwork/><div className="contactForm" id="contact-form-panel" ref={formRef}>
          <div className="contactFormPanel" id="contact-enquiry-panel" hidden={formMode!=='enquiry'}><Inquiry/></div>
          <div className="contactFormPanel" id="contact-quote-panel" hidden={formMode!=='quote'}><QuoteForm/></div>
        </div></div>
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
