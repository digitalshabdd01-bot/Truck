import {useEffect, useRef} from 'react'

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
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('reveal-pending')
          observer.unobserve(entry.target)
        }
      })
    }, {threshold: 0.1})
    page.querySelectorAll('[data-reveal]').forEach(element => {
      if (element.getBoundingClientRect().top >= window.innerHeight) element.classList.add('reveal-pending')
      observer.observe(element)
    })
    return () => observer.disconnect()
  }, [])

  return <div className="about-page" ref={pageRef}>
    <section className="about-hero" aria-labelledby="about-title">
      <div className="about-hero-image" role="img" aria-label="Pillars Transport truck on the road" />
      <div className="wrap about-hero-inner">
        <div className="about-hero-copy">
          <div className="about-kicker light">About us</div>
          <h1 id="about-title">Driven to deliver.<br />Built around people.</h1>
          <p>A transportation and logistics company focused on clear communication, careful planning and people.</p>
        </div>
      </div>
    </section>

    <section className="about-introduction wrap" data-reveal>
      <div className="about-section-label">About Pillars Transport</div>
      <h2>Moving freight forward, together.</h2>
      <div className="about-intro-grid">
        <p>We bring together our fleet, a network of carriers and warehousing support to help move freight across Canada and into various states in the US. Our approach is built on communication, careful planning and service that responds to your needs.</p>
        <ul className="about-highlights">
          <li>Asset-based transportation and carrier network</li>
          <li>Warehousing and distribution support</li>
          <li>A focus on safety and communication</li>
          <li>Service across Canada and into the US</li>
        </ul>
      </div>
    </section>

    <section className="about-features" aria-label="Our capabilities">
      <article className="about-feature" data-reveal>
        <div className="about-feature-copy">
          <span className="about-feature-number">01 <span /></span>
          <h2>Asset-Based<br />Logistics</h2>
          <p>We have a robust network of carriers alongside our own fleet of trucks, ready to serve your transportation needs. From dry vans and reefers to flatbeds, container chassis and smaller trucks for residential deliveries, we serve Canada coast to coast and various states in the US.</p>
        </div>
        <div className="about-feature-image about-truck-image"><img src="/images/pillars-truck.webp" alt="Pillars Transport truck on the road" /></div>
      </article>
      <article className="about-feature about-feature-reverse" data-reveal>
        <div className="about-feature-copy">
          <span className="about-feature-number">02 <span /></span>
          <h2>Warehouse &amp;<br />Distribution</h2>
          <p>Our network of warehousing and distribution facilities throughout Canada can help with reworking, storing, cross-docking and rebuilding shipments. When logistics become unpredictable, we can also help deal with pushed appointments and rejected shipments.</p>
          <div className="about-tags" aria-label="Warehouse services"><span>Storage</span><span>Cross-docking</span><span>Distribution</span></div>
        </div>
        <div className="about-feature-image about-warehouse-image"><img src="/images/warehouse-distribution.webp" alt="Warehouse and distribution center with loading docks" /></div>
      </article>
    </section>

    <section className="about-freight wrap" aria-labelledby="about-freight-title">
      <div className="about-freight-heading" data-reveal>
        <div><div className="about-section-label">Our services</div><h2 id="about-freight-title">Our Freight Solutions</h2></div>
        <p>Transportation and logistics support for a range of freight requirements.</p>
      </div>
      <div className="about-freight-grid">
        {freightServices.map(([name, description], index) => <article className="about-freight-item" key={name} data-reveal>
          <span className="about-freight-number">{String(index + 1).padStart(2, '0')}</span>
          <h3>{name}</h3><p>{description}</p>
        </article>)}
      </div>
    </section>

    <section className="about-cta">
      <div className="wrap about-cta-inner">
        <div><h2>Let’s move your business forward.</h2><p>Get in touch to discuss your transportation and logistics needs.</p></div>
        <a className="btn" href="#/contact-us">Get a quote <span aria-hidden="true">→</span></a>
      </div>
    </section>

    <style>{`
      .about-page { color: #071764; overflow: hidden; }
      .about-page h1, .about-page h2, .about-page h3 { color: inherit; }
      .about-hero { position: relative; isolation: isolate; background: #071a3c; color: #fff; overflow: hidden; }
      .about-hero-image { position: absolute; z-index: -2; inset: 0 0 0 38%; background: url('/images/pillars-truck.webp') center 54% / cover no-repeat; }
      .about-hero::before { content: ''; position: absolute; inset: 0; z-index: -1; background: linear-gradient(110deg,#061633 0%,#061633 38%,#061633dd 52%,transparent 75%); }
      .about-hero::after { content: ''; position: absolute; bottom: 0; left: 34%; width: 50px; height: 64px; background: #d60000; transform: skewX(-28deg); }
      .about-hero-inner { min-height: 480px; display: flex; align-items: center; padding-top: 70px; padding-bottom: 70px; }
      .about-hero-copy { max-width: 650px; }
      .about-kicker, .about-section-label { display: flex; align-items: center; gap: 15px; text-transform: uppercase; font-size: 12px; font-weight: 800; letter-spacing: .18em; color: #c90000; margin-bottom: 18px; }
      .about-kicker::after, .about-section-label::before { content: ''; display: block; width: 45px; height: 3px; background: #d60000; }
      .about-kicker.light { color: white; }
      .about-hero h1 { font-size: clamp(43px, 5.5vw, 76px); line-height: 1.05; margin-bottom: 22px; }
      .about-hero p { color: #e8eef9; max-width: 470px; font-size: 18px; line-height: 1.6; }
      .about-introduction { padding-top: 88px; padding-bottom: 88px; }
      .about-introduction h2, .about-freight h2 { font-size: clamp(32px, 4vw, 54px); margin-bottom: 28px; }
      .about-intro-grid { display: grid; grid-template-columns: 1.05fr 1fr; gap: clamp(40px, 8vw, 100px); }
      .about-intro-grid > p { max-width: 620px; color: #536079; font-size: 17px; line-height: 1.8; }
      .about-highlights { list-style: none; border-left: 1px solid #cbd4e6; margin: 0; padding: 0 0 0 32px; }
      .about-highlights li { position: relative; padding: 8px 0 8px 24px; font-weight: 700; }
      .about-highlights li::before { content: '/'; position: absolute; left: 0; color: #d60000; font-weight: 900; }
      .about-features { max-width: 1600px; margin: auto; }
      .about-feature { display: grid; grid-template-columns: 42% 58%; align-items: stretch; min-height: 390px; }
      .about-feature-copy { align-self: center; padding: clamp(40px, 6vw, 90px) clamp(28px, 5vw, 80px); }
      .about-feature-number { display: flex; align-items: center; gap: 14px; color: #d60000; font-size: 22px; font-weight: 900; margin-bottom: 18px; }
      .about-feature-number span { display: block; width: min(190px, 45%); height: 2px; background: #d60000; }
      .about-feature h2 { font-size: clamp(32px, 4vw, 52px); line-height: 1.08; }
      .about-feature p { max-width: 520px; color: #536079; line-height: 1.8; }
      .about-feature-image { position: relative; overflow: hidden; min-height: 390px; background: #e4e9f3; }
      .about-feature-image img { width: 100%; height: 100%; position: absolute; inset: 0; object-fit: cover; transition: transform .7s ease; }
      .about-feature:hover .about-feature-image img { transform: scale(1.035); }
      .about-feature-image::after { content: ''; position: absolute; left: 0; bottom: 0; width: 12px; height: 72px; background: #d60000; transform: skewX(-24deg); transform-origin: bottom; }
      .about-feature-reverse { grid-template-columns: 58% 42%; background: #f4f6fa; }
      .about-feature-reverse .about-feature-image { grid-column: 1; grid-row: 1; }
      .about-feature-reverse .about-feature-copy { grid-column: 2; grid-row: 1; }
      .about-tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 24px; }
      .about-tags span { color: #071764; border: 1px solid #cbd4e6; background: white; padding: 7px 10px; font-size: 12px; font-weight: 700; }
      .about-freight { padding-top: 92px; padding-bottom: 92px; }
      .about-freight-heading { display: flex; justify-content: space-between; align-items: end; gap: 35px; }
      .about-freight-heading p { max-width: 360px; color: #536079; line-height: 1.7; margin-bottom: 30px; }
      .about-freight-grid { display: grid; grid-template-columns: repeat(5,minmax(0,1fr)); border-top: 1px solid #dce2ef; }
      .about-freight-item { padding: 25px 22px 10px; border-right: 1px solid #dce2ef; }
      .about-freight-item:first-child { padding-left: 0; }
      .about-freight-item:last-child { border-right: 0; }
      .about-freight-number { color: #d60000; font-size: 14px; font-weight: 900; }
      .about-freight-item h3 { margin: 15px 0 10px; font-size: 18px; }
      .about-freight-item p { color: #536079; font-size: 14px; line-height: 1.7; }
      .about-cta { color: white; background: linear-gradient(110deg,#061633,#17316a); border-left: 12px solid #d60000; }
      .about-cta-inner { display: flex; align-items: center; justify-content: space-between; gap: 30px; padding-top: 55px; padding-bottom: 55px; }
      .about-cta h2 { font-size: clamp(28px, 3vw, 42px); margin-bottom: 10px; }
      .about-cta p { color: #e8eef9; }
      .about-cta .btn { flex-shrink: 0; }
      @media (prefers-reduced-motion: no-preference) {
        .about-page [data-reveal] { transition: opacity .65s ease, transform .65s ease; }
        .about-page [data-reveal].reveal-pending { opacity: 0; transform: translateY(26px); }
      }
      @media (max-width: 900px) {
        .about-feature, .about-feature-reverse { grid-template-columns: 1fr 1fr; }
        .about-freight-grid { grid-template-columns: repeat(2,minmax(0,1fr)); }
        .about-freight-item, .about-freight-item:first-child { padding: 22px; border-bottom: 1px solid #dce2ef; }
        .about-freight-item:nth-child(even) { border-right: 0; }
      }
      @media (max-width: 700px) {
        .about-hero-image { inset: 0; opacity: .55; }
        .about-hero::before { background: linear-gradient(90deg,#061633f2,#061633a8); }
        .about-hero-inner { min-height: 420px; padding-top: 60px; padding-bottom: 60px; }
        .about-hero::after { left: 70%; }
        .about-introduction, .about-freight { padding-top: 60px; padding-bottom: 60px; }
        .about-intro-grid { grid-template-columns: 1fr; gap: 25px; }
        .about-highlights { padding-left: 20px; }
        .about-feature, .about-feature-reverse { display: flex; flex-direction: column; }
        .about-feature-copy { padding: 45px 5%; }
        .about-feature-image { min-height: 270px; }
        .about-feature-reverse .about-feature-image { order: 0; }
        .about-feature-reverse .about-feature-copy { order: 1; }
        .about-freight-heading { display: block; }
        .about-cta-inner { align-items: flex-start; flex-direction: column; }
      }
      @media (max-width: 450px) { .about-freight-grid { grid-template-columns: 1fr; } .about-freight-item { border-right: 0; } }
      @media (prefers-reduced-motion: reduce) { .about-feature-image img { transition: none; } .about-feature:hover .about-feature-image img { transform: none; } }
    `}</style>
  </div>
}
