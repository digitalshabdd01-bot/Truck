import {useEffect,useRef,useState} from 'react'
import Link from './Link.jsx'
import './HomeExtras.css'
import {freightServices as slides,FreightServiceIcon} from './ServiceGrid.jsx'

const steps=[['01','Share your shipment details','Provide your shipment origin, destination, cargo specifications and preferred transportation schedule.'],['02','Plan the right solution','Align equipment, freight capacity and route planning with your operational requirements.'],['03','Coordinate your delivery','Confirm transportation arrangements and maintain clear communication throughout the shipment journey.']]
export function SolutionsSlider(){
 const rail=useRef(null);
 const resumeAt=useRef(0);
 const [active,setActive]=useState(0);
 useEffect(()=>{
   const el=rail.current;
   const mobile=window.matchMedia('(max-width:650px)');
   const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
   if(!el)return;
   let visible=false;
   const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting},{threshold:.2});
   observer.observe(el);
   const timer=window.setInterval(()=>{
     if(!mobile.matches||reduced.matches||Date.now()<resumeAt.current||!visible||document.hidden)return;
     const cards=Array.from(el.children);
     const nearest=cards.reduce((best,card,i)=>Math.abs(card.offsetLeft-cards[0].offsetLeft-el.scrollLeft)<Math.abs(cards[best].offsetLeft-cards[0].offsetLeft-el.scrollLeft)?i:best,0);
     const next=(nearest+1)%cards.length;
     el.scrollTo({left:cards[next].offsetLeft-cards[0].offsetLeft,behavior:next===0?'instant':'smooth'});
   },1500);
   const resize=()=>{if(!mobile.matches){el.scrollLeft=0;setActive(0)}};
   mobile.addEventListener('change',resize);
   return()=>{window.clearInterval(timer);observer.disconnect();mobile.removeEventListener('change',resize)};
 },[]);
 function syncActive(){const el=rail.current;if(!el)return;const cards=Array.from(el.children);setActive(cards.reduce((best,card,i)=>Math.abs(card.offsetLeft-cards[0].offsetLeft-el.scrollLeft)<Math.abs(cards[best].offsetLeft-cards[0].offsetLeft-el.scrollLeft)?i:best,0))}
 return <section className="pth-solutions pth-services-v2" aria-labelledby="pth-solutions-title"><style>{`
.pth-services-v2 .pth-service-rail{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px;align-items:stretch;overflow:visible;scroll-snap-type:none;padding:12px 0 24px}
.pth-services-v2 .pth-service-card{display:flex;flex-direction:column;align-items:center;text-align:center;min-width:0;width:100%;box-sizing:border-box;gap:0;background:#fff;padding:28px 22px;border:1px solid #e4e8f1;border-radius:16px;box-shadow:0 10px 28px rgba(0,0,0,.10);transition:box-shadow .25s,transform .25s}
.pth-services-v2 .pt-freight-badge{width:112px;height:112px;margin:0 auto 20px;transition:transform .25s ease}
.pth-services-v2 .pt-freight-badge svg{display:block;width:100%;height:100%}
.pth-services-v2 .pth-service-card h3{color:#071764;font-size:clamp(18px,1.7vw,23px);line-height:1.3;margin:0 0 12px;max-width:none;width:100%;text-align:center}
.pth-services-v2 .pth-service-card p{font-size:15px;line-height:1.6;margin:0;width:100%;text-align:center;color:#526079}
@media(prefers-reduced-motion:no-preference){.pth-services-v2 .pth-service-card:hover{transform:translateY(-4px);box-shadow:0 14px 32px rgba(0,0,0,.15)}.pth-services-v2 .pth-service-card:hover .pt-freight-badge{transform:scale(1.06)}}
@media(max-width:850px){.pth-services-v2 .pth-service-rail{grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}}
@media(max-width:650px){.pth-services-v2 .pth-service-rail{display:flex;gap:28px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding:12px 16px 28px;margin:0 -16px;scroll-padding-inline:16px;touch-action:pan-x pan-y}.pth-services-v2 .pth-service-card{flex:0 0 100%;scroll-snap-align:start;scroll-snap-stop:always}.pth-services-v2 .pt-freight-badge{width:100px;height:100px}.pth-services-v2 .pth-mobile-controls{display:flex;justify-content:center;align-items:center;gap:4px}.pth-services-v2 .pth-mobile-controls button{min-height:44px;min-width:40px;border:0;background:transparent;color:#071764}.pth-services-v2 .pth-mobile-dot{display:block;width:9px;height:9px;border-radius:99px;background:#b8c2d6;margin:auto}.pth-services-v2 .pth-mobile-controls button[aria-pressed=true] .pth-mobile-dot{background:#d60000;width:22px}}
@media(min-width:651px){.pth-services-v2 .pth-mobile-controls{display:none}}
@media(prefers-reduced-motion:reduce){.pth-services-v2 .pth-service-card,.pth-services-v2 .pt-freight-badge{transition:none}}
`}</style><div className="pth-wrap"><header className="pth-heading"><span className="pth-service-tag">Our Services</span><h2 id="pth-solutions-title">Freight solutions<span>built around your route.</span></h2></header><div className="pth-service-rail" ref={rail} onScroll={syncActive} onTouchStart={()=>{resumeAt.current=Infinity}} onTouchEnd={()=>{resumeAt.current=Date.now()+1500}} onTouchCancel={()=>{resumeAt.current=Date.now()+1500}}>{slides.map(([title,body,kind])=><article className="pth-service-card" key={title}><div className="pt-freight-badge"><FreightServiceIcon kind={kind}/></div><h3>{title}</h3><p>{body}</p></article>)}</div><div className="pth-mobile-controls" aria-label="Mobile service slides">{slides.map(([title],i)=><button key={title} type="button" aria-label={'Show '+title} aria-pressed={active===i} onClick={()=>{const el=rail.current;if(el){resumeAt.current=Date.now()+1500;el.scrollTo({left:el.children[i].offsetLeft-el.children[0].offsetLeft,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}}}><span className="pth-mobile-dot"/></button>)}</div></div></section>}
export function ShipmentJourney(){return <section className="pth-journey" aria-labelledby="pth-journey-title"><div className="pth-wrap"><header className="pth-heading"><span className="pth-kicker">FROM PICKUP TO DELIVERY</span><h2 id="pth-journey-title">Your freight. A clear plan.</h2><p>A structured approach to planning, coordinating and managing your next freight movement.</p></header><ol className="pth-steps">{steps.map(([n,title,body])=><li key={n}><span className="pth-step-num">{n}</span><h3>{title}</h3><p>{body}</p></li>)}</ol></div></section>}
export function HomeCallouts(){return <section className="pth-callouts" aria-label="Get started with Pillars Transport"><div className="pth-wrap pth-callout-grid"><article className="pth-callout pth-quote"><span className="pth-kicker">LET'S TALK FREIGHT</span><h2>Ready for your next shipment?</h2><p>Share your freight requirements and discuss a solution with our team.</p><Link to="/contact-us" className="pth-button">Get a quote <span aria-hidden="true">→</span></Link></article><article className="pth-callout pth-career"><span className="pth-kicker">YOUR NEXT MILE</span><h2>Build your career with us.</h2><p>Explore career opportunities in transportation and logistics.</p><Link to="/careers" className="pth-button">Explore careers <span aria-hidden="true">→</span></Link></article></div></section>}
