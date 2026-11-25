import Link from '../components/Link.jsx'

import ServiceGrid from '../components/ServiceGrid.jsx'

export default function Home(){return <><section className="fleetHero" aria-labelledby="fleet-title">
  <div className="wrap fleetHeroCopy">
    <div className="fleetEyebrow">Freight · Transportation · Logistics</div>
    <h1 id="fleet-title">Delivering More.<br/><span>Moving Forward.</span></h1>
    <p>Reliable freight and transportation solutions across Canada and the United States.</p>
    <div className="fleetActions">
      <Link to="/contact-us" className="fleetPrimary">Get a Quote <span aria-hidden="true">›</span></Link>
      <Link to="/careers" className="fleetSecondary">Explore Careers <span aria-hidden="true">›</span></Link>
    </div>
  </div>
  <div className="fleetPhoto">
    <img src={import.meta.env.BASE_URL + 'images/pillars-fleet-hero.webp'} width="1672" height="303" alt="Illustrative view of Pillars Transport trailers and a truck at a freight terminal" fetchPriority="high" decoding="async"/>
  </div>
</section><div className="band"><div className="wrap"><span>01 / PLAN WITH PURPOSE</span><span>02 / MOVE WITH CARE</span><span>03 / STAY CONNECTED</span></div></div><section className="section wrap"><div className="eyebrow">What we do</div><h2>Freight made straightforward.</h2><p className="lead">Explore transportation solutions designed around the needs of your business.</p><ServiceGrid/></section><section className="section dark"><div className="wrap split"><div><div className="eyebrow">Your next mile</div><h2>A career with direction.</h2></div><div><p>Interested in driving, dispatch or logistics operations? Tell us about your experience and the role you are looking for.</p><div className="actions"><Link to="/careers" className="btn">Explore careers ↗</Link></div></div></div></section></>}
