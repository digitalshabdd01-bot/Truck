import {useEffect,useState} from 'react'
import './App.css'
import Footer from './components/Footer.jsx'
import './logo.css'
import MotionEffects from './components/MotionEffects.jsx'
import SocialLinks from './components/SocialLinks.jsx'
import './social.css'
import './mobile.css'
import './site-motion.css'
const pages=[['/','Home'],['/about','About'],['/services','Services'],['/careers','Careers'],['/contact-us','Contact'],['/terms','Terms & Conditions'],['/privacy','Privacy Policy']]
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Services from './pages/Services.jsx'
import Careers from './pages/Careers.jsx'
import Contact from './pages/ContactRedesign.jsx'
import Terms from './pages/Terms.jsx'
import Privacy from './pages/Privacy.jsx'
import Link from './components/Link.jsx'
function current(){const p=window.location.hash.slice(1)||window.location.pathname;return p.startsWith('/careers/jobs')?'/careers':pages.some(([url])=>url===p)?p:'/' }
function ScrollSyncedTruck(){useEffect(()=>{const truck=document.querySelector('.site-road-truck');if(!truck)return;let frame=0;const sync=()=>{frame=0;const doc=document.documentElement;const scrollRange=Math.max(0,doc.scrollHeight-window.innerHeight);const scrollbarWidth=Math.max(0,window.innerWidth-doc.clientWidth);const thumbHeight=scrollRange?Math.min(window.innerHeight,window.innerHeight*window.innerHeight/doc.scrollHeight):window.innerHeight;const trackRange=Math.max(0,window.innerHeight-thumbHeight);const thumbTop=scrollRange?window.scrollY/scrollRange*trackRange:0;const truckHeight=truck.getBoundingClientRect().height;truck.style.right=`${scrollbarWidth+3}px`;truck.style.top=`${Math.max(0,thumbTop+(thumbHeight-truckHeight)/2)}px`};const onScroll=()=>{if(!frame)frame=requestAnimationFrame(sync)};sync();window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',sync);return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',sync)}},[]);return <div className="site-road-truck" aria-hidden="true"><svg viewBox="0 0 72 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10h39v24H4zM43 18h12l9 9v7H43z"/><path d="M51 21h4l5 5h-9z"/><circle cx="16" cy="38" r="5" fill="white"/><circle cx="54" cy="38" r="5" fill="white"/></svg></div>}
export default function App(){const [page,setPage]=useState(current);const [menu,setMenu]=useState(false);useEffect(()=>{function change(){setPage(current());setMenu(false);window.scrollTo(0,0)}window.addEventListener('hashchange',change);return()=>window.removeEventListener('hashchange',change)},[]);useEffect(()=>{document.title=(pages.find(([p])=>p===page)?.[1]||'Home')+' | Pillars Transport'},[page]);const View=({'/':Home,'/about':About,'/services':Services,'/careers':Careers,'/contact-us':Contact,'/terms':Terms,'/privacy':Privacy})[page]||Home;return <><a className="skip" href="#main-content" onClick={e=>{e.preventDefault();document.getElementById('main-content').focus()}}>Skip to content</a><div className="top"><div className="wrap top-inner"><span>TRANSPORTATION / LOGISTICS / CAREERS</span><SocialLinks/></div></div><header className="wrap nav"><Link to="/" className="brand"><img className="pt-brand-image" src={import.meta.env.BASE_URL + 'images/pillars-transport-logo.webp'} alt="Pillars Transport" width="1600" height="852" /></Link><button type="button" className="menu" aria-expanded={menu} aria-controls="navigation" onClick={()=>setMenu(!menu)}>Menu</button><nav id="navigation" aria-label="Main navigation" className={'links'+(menu?' open':'')}>{pages.filter(([url])=>!['/services','/terms','/privacy'].includes(url)).map(([url,label])=><a key={url} href={'#'+url} aria-current={page===url?'page':undefined}>{label}</a>)}<Link to="/contact-us" className="btn">Get a quote ↗</Link></nav></header><ScrollSyncedTruck/><main id="main-content" tabIndex={-1}><View key={page}/></main><Footer/><MotionEffects page={page}/></>}
