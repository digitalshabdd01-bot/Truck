import {useEffect, useRef} from 'react'
import Heading from '../components/Heading.jsx'

const freightServices = [
  ['FTL', 'Full truckload moves, including dry, temperature-controlled and flatbed shipments.'],
  ['LTL', 'Less-than-truckload shipping across most major Canadian cities and surrounding areas, and various states in the US.'],
  ['Container drayage', 'We can help arrange container pickups at ports.'],
  ['Intermodal', 'LTL and FTL service coast to coast in Canada.'],
  ['Special deliveries', 'White glove service, tailgates, lumpers and other special delivery requirements.'],
]

export default function About() {
  const pageRef = useRef(null)

  useEffect(() => {
    const page = pageRef.current
    if (!page || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const elements = page.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('reveal-pending')
          observer.unobserve(entry.target)
        }
      })
    }, {threshold: 0.1})
    elements.forEach(element => {
      if (element.getBoundingClientRect().top >= window.innerHeight) element.classList.add('reveal-pending')
      observer.observe(element)
    })
    return () => observer.disconnect()
  }, [])

  return <div ref={pageRef} className="about-page">
    <Heading tag="About / Our approach" title="Built for the road ahead.">A transportation company focused on clear communication, careful planning and people.</Heading>

    <section className="section wrap about-capabilities" aria-labelledby="about-capabilities-title">
      <div className="about-intro" data-reveal>
        <div><div className="eyebrow">Our capabilities</div><h2 id="about-capabilities-title">More ways to keep freight moving.</h2></div>
        <p>From the road to the warehouse, we bring transportation and distribution together.</p>
      </div>
      <div className="about-feature" data-reveal>
        <div className="about-photo about-photo-truck"><img src="/images/pillars-truck.webp" alt="Pillars Transport truck on the road" /></div>
        <div className="about-copy">
          <span className="about-index">01 / ON THE ROAD</span>
          <div className="eyebrow">Transportation</div>
          <h3>Asset-Based Logistics</h3>
          <p>We have a robust network of carriers alongside our own fleet of trucks, ready to serve your transportation needs. From dry vans and reefers to specialized equipment such as flatbeds, container chassis and smaller trucks for residential deliveries, we serve Canada coast to coast and various states in the US.</p>
        </div>
      </div>
      <div className="about-feature about-feature-reverse" data-reveal>
        <div className="about-photo about-photo-warehouse"><img src="/images/warehouse-distribution.webp" alt="Warehouse and distribution center with loading docks" /></div>
        <div className="about-copy">
          <span className="about-index">02 / BEYOND THE ROAD</span>
          <div className="eyebrow">Storage &amp; distribution</div>
          <h3>Warehouse and Distribution Centers</h3>
          <p>Our network of warehousing and distribution facilities throughout Canada can help with reworking, storing, cross-docking and rebuilding shipments. When logistics become unpredictable, we can also help deal with pushed appointments and rejected shipments.</p>
          <div className="warehouse-steps" aria-label="Warehousing services">
            <span>Storage</span><span>Cross-docking</span><span>Distribution</span>
          </div>
        </div>
      </div>
    </section>

    <section className="about-services" aria-labelledby="about-services-title">
      <div className="wrap">
        <div className="eyebrow">Freight solutions</div>
        <h2 id="about-services-title">The right solution for every load.</h2>
        <div className="about-services-grid">{freightServices.map(([name, description], index) =>
          <article className="about-service" data-reveal key={name}>
            <span className="about-service-number">{String(index + 1).padStart(2, '0')}</span>
            <h3>{name}</h3><p>{description}</p>
          </article>
        )}</div>
      </div>
    </section>

    <section className="section wrap about-principles" data-reveal><div className="eyebrow">The way we work</div><h2>Our guiding principles</h2><div className="grid">{['Safety first','Clear communication','Accountability'].map(t=><article className="tile" key={t}><h3>{t}</h3><p>A principle that guides the way freight should be handled.</p></article>)}</div></section>
    <style>{`
      .about-photo { position: relative; overflow: hidden; width: 100%; border-radius: 4px; box-shadow: 0 12px 30px #07176420; }
      .about-photo img { display: block; width: 100%; height: auto; }
      .about-capabilities > h2 { max-width: 760px; margin-bottom: 48px; }
      .about-feature { display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: clamp(28px, 6vw, 78px); margin: 0 0 68px; }
      .about-feature:last-child { margin-bottom: 0; }
      .about-feature-reverse .about-photo { order: 2; }
      .about-copy p { color: var(--muted); line-height: 1.8; max-width: 560px; }
      .about-copy h3 { color: var(--ink); font-size: clamp(26px, 3vw, 38px); }
      .about-graphic { min-height: 280px; display: flex; flex-direction: column; justify-content: center; align-items: flex-start; padding: clamp(28px, 5vw, 60px); background: linear-gradient(130deg,#050e43,#1a3287); color: white; overflow: hidden; }
      .about-graphic span { color: #ff9c9c; font-weight: 800; letter-spacing: .12em; }
      .about-graphic strong { font-size: clamp(30px, 4vw, 50px); line-height: 1.1; margin: 16px 0; }
      .about-graphic small { font-weight: 700; letter-spacing: .16em; }
      .about-rule { width: 75%; height: 5px; background: #d60000; margin: 8px 0 22px; }
      .warehouse-steps { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 28px; padding-top: 22px; border-top: 1px solid #dce2ef; }
      .warehouse-steps span { display: inline-flex; align-items: center; gap: 8px; color: #071764; background: #f2f5fb; border: 1px solid #e1e6f2; padding: 9px 13px; border-radius: 4px; font-size: 13px; font-weight: 700; transition: transform .25s ease, border-color .25s ease; }
      .warehouse-steps span::before { content: ''; width: 7px; height: 7px; border-radius: 50%; background: #d60000; }
      .warehouse-steps span:hover { transform: translateY(-3px); border-color: #d60000; }
      .about-services { padding: 88px 0; background: #f2f5fb; color: #071764; }
      .about-services .eyebrow { color: #c90000; }
      .about-services h2 { max-width: 760px; }
      .about-services-grid { display: grid; grid-template-columns: repeat(6,minmax(0,1fr)); gap: 18px; margin-top: 42px; }
      .about-service { grid-column: span 2; position: relative; min-height: 220px; padding: 28px; background: #fff; border: 1px solid #dce2ef; border-radius: 6px; box-shadow: 0 12px 32px #0717640b; overflow: hidden; transition: opacity .65s ease, transform .4s ease, box-shadow .4s ease; }
      .about-service::before { content: ''; position: absolute; top: 0; left: 0; width: 54px; height: 4px; background: #d60000; transition: width .4s ease; }
      .about-service:hover { transform: translateY(-6px); box-shadow: 0 18px 38px #0717641a; }
      .about-service:hover::before { width: 100%; }
      .about-service-number { display: inline-flex; align-items: center; justify-content: center; width: 38px; height: 38px; color: #fff; background: #071764; border-radius: 50%; font-size: 12px; font-weight: 800; }
      .about-service h3 { margin: 22px 0 10px; color: #071764; font-size: 21px; }
      .about-service p { color: #536079; font-size: 15px; line-height: 1.7; }
      @media (prefers-reduced-motion: no-preference) {
        [data-reveal] { transition: opacity .65s ease, transform .65s ease; }
        [data-reveal].reveal-pending { opacity: 0; transform: translateY(28px); }
      }
      @media (max-width: 900px) { .about-services-grid { grid-template-columns: repeat(2,minmax(0,1fr)); } .about-service { grid-column: auto; } }
      @media (max-width: 700px) {
        .about-feature { grid-template-columns: 1fr; gap: 24px; margin-bottom: 48px; }
        .about-feature-reverse .about-photo { order: 0; }
        .about-graphic { min-height: 220px; }
        .about-services { padding: 48px 0; }
      }
      @media (max-width: 450px) { .about-services-grid { grid-template-columns: 1fr; } }
      @media (prefers-reduced-motion: reduce) { .about-service, .about-service::before, .warehouse-steps span { transition: none; } .warehouse-steps span:hover { transform: none; } .about-service:hover { transform: none; } }
      .about-page .pagehead { position: relative; overflow: hidden; padding: 86px 0; }
      .about-page .pagehead::after { content: ''; position: absolute; right: 6%; bottom: 0; width: min(28vw, 300px); height: 5px; background: #d60000; }
      .about-page .pagehead h1 { max-width: 800px; }
      .about-intro { display: flex; align-items: end; justify-content: space-between; gap: 36px; margin-bottom: 58px; }
      .about-intro h2 { max-width: 650px; margin-bottom: 0; }
      .about-intro > p { max-width: 290px; color: #536079; line-height: 1.7; padding-left: 20px; border-left: 3px solid #d60000; }
      .about-capabilities .about-feature { gap: clamp(35px, 6vw, 85px); margin-bottom: 76px; }
      .about-capabilities .about-photo { border-radius: 2px 36px 2px 2px; box-shadow: 12px 12px 0 #e8ecf6; }
      .about-capabilities .about-feature-reverse .about-photo { border-radius: 36px 2px 2px 2px; box-shadow: -12px 12px 0 #e8ecf6; }
      .about-photo img { transition: transform .7s ease; }
      .about-feature:hover .about-photo img { transform: scale(1.035); }
      .about-copy { padding: 16px 0; }
      .about-index { display: inline-block; margin-bottom: 25px; color: #8993a8; font-size: 11px; font-weight: 800; letter-spacing: .16em; }
      .about-copy h3 { margin-bottom: 18px; }
      .about-services { position: relative; border-top: 1px solid #e0e5f0; }
      .about-services h2 { margin-bottom: 0; }
      .about-service { border-radius: 2px 18px 2px 2px; }
      .about-principles .tile { border-top: 0; border-left: 3px solid #071764; box-shadow: 0 10px 30px #0717640c; }
      .about-principles .tile:hover { border-left-color: #d60000; }
      @media (max-width: 700px) {
        .about-page .pagehead { padding: 55px 0; }
        .about-intro { display: block; margin-bottom: 42px; }
        .about-intro > p { margin-top: 20px; }
        .about-capabilities .about-feature { gap: 28px; margin-bottom: 55px; }
        .about-capabilities .about-photo, .about-capabilities .about-feature-reverse .about-photo { border-radius: 2px 25px 2px 2px; box-shadow: 8px 8px 0 #e8ecf6; }
      }
      @media (prefers-reduced-motion: reduce) { .about-photo img { transition: none; } .about-feature:hover .about-photo img { transform: none; } }
    `}</style>
  </div>
}
