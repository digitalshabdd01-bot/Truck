import Link from '../components/Link.jsx'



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
</section>
<Values/><Coverage/></>}
const values=[
['truck','True Professionals.','Over 20 years of experience moving freight across Canada and into the US.'],
['clock','We do it well, and we do it fast.','Living in the age of instant results, we understand the need for a sense of urgency. We waste no time getting your quotes, updates and arranging transport.'],
['hands','Relationships First.','The supply chain moves better when we all work together. We believe in treating our partners and our clients with respect and fairness.']
]
function ValueIcon({kind}){return <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{kind==='truck'?<><path d="M18 18h26v25H18m26-17h9l7 10v7H44M22 43h-4"/><circle cx="28" cy="45" r="5"/><circle cx="51" cy="45" r="5"/><path stroke="#d60000" d="M5 23h13M2 31h16M8 39h10"/></>:kind==='clock'?<><circle cx="36" cy="35" r="19"/><path d="M36 16V8m-6 0h12m8 12 5-5"/><path stroke="#d60000" d="M36 35l9-9M4 25h12M2 34h12M6 43h10"/></>:<><path d="m4 28 10-14 12 7-10 17zm56 0L50 14l-12 7 10 17zM24 24l8-5 10 5m-23 12 16 14c3 2 6-2 4-4l-7-6m7 6c4 3 8-1 5-4l-7-6m7 6c4 2 7-2 4-5L34 25l-7 6c-4 3-7-2-4-5l5-5"/><path stroke="#d60000" d="M32 3v7M20 5l4 7M44 5l-4 7"/></>}</svg>}
function Values(){return <section className="ptValues" aria-labelledby="values-title"><div className="wrap"><h2 id="values-title">Freight experts that move with a sense of urgency.<span>Solutions for every load, as fast as possible.</span></h2><div className="ptRule"/><div className="ptValueGrid">{values.map(([kind,title,body],i)=><article className="ptValueCard" key={kind} style={{'--delay':i*100+'ms'}}><ValueIcon kind={kind}/><h3>{title}</h3><p>{body}</p></article>)}</div></div></section>}
const regions=[{name:'Canada',flag:'🇨🇦',description:'We service every major city and towns in surrounding areas from Vancouver to Montreal.',places:['Vancouver','Calgary','Edmonton','Regina','Saskatoon','Winnipeg','Toronto','Montreal']},{name:'US States',flag:'🇺🇸',description:'We service most states on the West and East coasts.',places:['Washington','Oregon','California','Texas','Idaho','Utah','Florida','Pennsylvania','North Carolina','South Carolina','Illinois','Colorado','Montana']}]
function Coverage(){return <section className="ptCoverage" aria-labelledby="coverage-title"><div className="wrap"><div className="ptRule"/><h2 id="coverage-title">Coverage</h2><div className="ptCoverageGrid">{regions.map((region,i)=><article key={region.name} className="ptRegion" style={{'--delay':i*130+'ms'}}><h3><span aria-hidden="true">{region.flag}</span>{region.name}</h3><p>{region.description}</p><ul>{region.places.map(place=><li key={place}>{place}</li>)}</ul></article>)}</div></div></section>}
