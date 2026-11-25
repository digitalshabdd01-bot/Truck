import {useEffect,useRef} from 'react'
import Link from '../components/Link.jsx'
import './About.css'

const highlights=['Asset-based capacity you can count on','Integrated warehousing and distribution','A customer-first, people-focused approach','Canadian expertise and coast-to-coast reach']
const solutions=[['truck','Truckload (TL)'],['boxes','Less-Than-Truckload (LTL)'],['warehouse','Warehousing & Distribution'],['arrows','Supply Chain & Logistics Support']]
const img=name=>import.meta.env.BASE_URL+'images/'+name
function Symbol({kind}){return <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{kind==='truck'?<><path d="M3 9h28v26H3zM31 15h8l6 9v11H31M34 18h4l4 6h-8z"/><circle cx="11" cy="36" r="4" fill="white"/><circle cx="37" cy="36" r="4" fill="white"/></>:kind==='boxes'?<><path d="M15 7h17v17H15zM5 24h19v17H5zM24 24h19v17H24zM23 7v7m-9 10v7m19-7v7"/></>:kind==='warehouse'?<><path d="M4 42V19L24 7l20 12v23H4zM12 42V25h24v17M17 42V32h14v10"/></>:<><path d="M4 15h38m-10-9 10 9-10 9M44 33H6m10-9L6 33l10 9"/></>}</svg>}
function Feature({number,title,description,image,alt,reverse=false}){return <article className={'pta-feature'+(reverse?' pta-reverse':'')} data-reveal><div className="pta-feature-copy"><div className="pta-number">{number}<i/></div><h2>{title}</h2><p>{description}</p></div><div className="pta-photo"><img src={img(image)} alt={alt} loading="lazy" decoding="async"/></div></article>}
export default function About(){const ref=useRef(null);useEffect(()=>{if(!ref.current||!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('pta-pending');observer.unobserve(e.target)}}),{threshold:.08});const items=ref.current.querySelectorAll('[data-reveal]');items.forEach(el=>{if(el.getBoundingClientRect().top>window.innerHeight){el.classList.add('pta-pending');observer.observe(el)}});return()=>{observer.disconnect();items.forEach(el=>el.classList.remove('pta-pending'))}},[]);
return <div className="pta-page" ref={ref}>
<section className="pta-hero" aria-labelledby="pta-title"><img className="pta-hero-image" src={img('about-mountain-truck.webp')} alt="Illustrative white freight truck on a Canadian mountain road" fetchPriority="high"/><div className="pta-hero-shade"/><div className="pta-wrap pta-hero-content"><div className="pta-kicker">ABOUT US<i/></div><h1 id="pta-title">Driven to deliver.<br/>Built around people.</h1><p>A Canadian transportation and logistics partner providing reliable, asset-based freight solutions and end-to-end distribution support.</p></div></section>
<section className="pta-intro pta-wrap" data-reveal><div className="pta-line"/><h2>About Pillars Transport</h2><div className="pta-intro-grid"><p>Pillars Transport is a Canadian transportation and logistics company, built on a simple foundation: move our customers’ freight safely, efficiently and with care. We combine an asset-based fleet with flexible logistics and distribution support to keep your supply chain moving across Canada and beyond.</p><ul>{highlights.map(item=><li key={item}>{item}</li>)}</ul></div></section>
<div className="pta-features"><Feature number="01" title={<>Asset-Based<br/>Logistics</>} description="Our modern, company-owned fleet gives you reliable, consistent capacity and greater control over your freight. From regional lanes to cross-country moves, we deliver with a focus on safety, service and on-time performance." image="about-road-truck.webp" alt="Illustrative truck travelling on a highway at sunset"/><Feature number="02" title={<>Warehouse &amp;<br/>Distribution</>} description="More than transportation, we offer flexible warehouse and distribution solutions to help you store, manage and move inventory with confidence. Our facilities and experienced team provide the visibility, accuracy and responsiveness your business needs." image="about-warehouse.webp" alt="Illustrative warehouse with pallet racks and forklift" reverse/></div>
<section className="pta-solutions pta-wrap" data-reveal><div className="pta-line"/><div className="pta-solutions-heading"><h2>Our Freight Solutions</h2><p>A comprehensive set of transportation and logistics services, built to fit your supply chain.</p></div><div className="pta-solutions-grid">{solutions.map(([kind,title])=><div key={kind} className="pta-solution"><Symbol kind={kind}/><h3>{title}</h3></div>)}</div></section>

<section className="pta-process pta-wrap" aria-labelledby="pta-process-title" data-reveal>
  <div className="pta-line"/><h2 id="pta-process-title">A clear path from pickup to delivery.</h2>
  <p className="pta-section-lead">Tell us what needs to move. We will help you work through the details.</p>
  <ol className="pta-process-grid">
    <li><span>01</span><h3>Share your requirements</h3><p>Start with the origin, destination, cargo, timing and any special handling needs.</p></li>
    <li><span>02</span><h3>Plan the shipment</h3><p>Discuss equipment, capacity and any storage or distribution support your shipment requires.</p></li>
    <li><span>03</span><h3>Coordinate the journey</h3><p>Confirm pickup and delivery arrangements and keep communication clear as plans progress.</p></li>
  </ol>
</section>
<section className="pta-coverage" aria-labelledby="pta-coverage-title">
  <div className="pta-wrap pta-coverage-inner" data-reveal>
    <div><div className="pta-kicker">Connected by the road<i/></div><h2 id="pta-coverage-title">Across Canada.<br/>Connected to the US.</h2></div>
    <div><p>We support coast-to-coast freight needs in Canada and shipments to various states in the US. Contact our team to discuss availability for your route, equipment and schedule.</p><Link to="/contact-us" className="pta-text-link">Discuss your route <span aria-hidden="true">→</span></Link></div>
  </div>
</section>
<section className="pta-faq pta-wrap" aria-labelledby="pta-faq-title" data-reveal>
  <div><div className="pta-line"/><h2 id="pta-faq-title">Before your next shipment.</h2><p>Answers to help you start a conversation with our team.</p><Link to="/contact-us" className="pta-text-link">Ask us a question <span aria-hidden="true">→</span></Link></div>
  <div className="pta-faq-list">
    <details><summary>What information should I include in a quote request?</summary><p>Include the pickup and delivery locations, shipment date, cargo type, weight, dimensions and any loading or special handling requirements. These details help the team understand your needs.</p></details>
    <details><summary>Can you help with warehousing and distribution?</summary><p>Our services include warehousing and distribution support. Tell us about your storage, cross-docking or shipment reworking requirements so we can discuss the available options.</p></details>
    <details><summary>Do you handle different truckload requirements?</summary><p>Our freight solutions include truckload and less-than-truckload services. Share your cargo and route details with the team to discuss suitable equipment and capacity.</p></details>
    <details><summary>How do I discuss a shipment to the US?</summary><p>Contact us with your Canadian origin, US destination, shipment details and timing. The team can discuss route availability and the information needed to plan the shipment.</p></details>
  </div>
</section>

<section className="pta-testimonials" aria-labelledby="pta-testimonials-title">
  <div className="pta-wrap">
    <div className="pta-line"/><h2 id="pta-testimonials-title">Testimonials</h2>
    <p className="pta-testimonial-note">Illustrative testimonials with fictional names for preview. These are not verified customer reviews.</p>
    <div className="pta-testimonial-grid">
      <figure data-reveal><span className="pta-quote-mark" aria-hidden="true">“</span><blockquote><p>Clear communication made it easier to plan our shipment and keep everyone informed from pickup to delivery.</p></blockquote><figcaption>Alex Morgan <span>Communication</span></figcaption></figure>
      <figure data-reveal><span className="pta-quote-mark" aria-hidden="true">“</span><blockquote><p>Having transportation and warehousing support in one conversation helped us work through our freight requirements with confidence.</p></blockquote><figcaption>Sarah Mitchell <span>Logistics support</span></figcaption></figure>
      <figure data-reveal><span className="pta-quote-mark" aria-hidden="true">“</span><blockquote><p>The team took time to understand our cargo, delivery needs and schedule, making the planning process straightforward.</p></blockquote><figcaption>David Wilson <span>Personal service</span></figcaption></figure>
    </div>
  </div>
</section>

<section className="pta-cta"><div className="pta-wrap pta-cta-inner"><div><h2>Let’s move your business forward.</h2><p>Get a quote and see how Pillars Transport can support your transportation and logistics needs.</p></div><Link to="/contact-us" className="pta-btn">Get a quote <span aria-hidden="true">→</span></Link></div></section>
</div>}
