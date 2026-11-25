import {useEffect,useRef,useState} from 'react'
import Link from './Link.jsx'
import './TruckVideoSection.css'

export default function TruckVideoSection(){
  const sectionRef=useRef(null)
  const videoRef=useRef(null)
  const [wantsPlayback,setWantsPlayback]=useState(false)
  const [playing,setPlaying]=useState(false)
  const [failed,setFailed]=useState(false)

  useEffect(()=>{
    const media=window.matchMedia('(prefers-reduced-motion: reduce)')
    setWantsPlayback(!media.matches)
    const change=()=>setWantsPlayback(!media.matches)
    media.addEventListener('change',change)
    return()=>media.removeEventListener('change',change)
  },[])

  useEffect(()=>{
    const video=videoRef.current
    const section=sectionRef.current
    if(!video||!section||failed)return
    let visible=false
    const update=()=>{
      if(visible&&wantsPlayback&&!document.hidden)video.play().catch(()=>setPlaying(false))
      else video.pause()
    }
    const observer=new IntersectionObserver(entries=>{
      visible=entries[0].isIntersecting
      update()
    },{threshold:0})
    observer.observe(section)
    document.addEventListener('visibilitychange',update)
    return()=>{observer.disconnect();document.removeEventListener('visibilitychange',update);video.pause()}
  },[wantsPlayback,failed])

  return <section ref={sectionRef} className="pt-video-story" aria-labelledby="pt-video-title">
    <div className="pt-video-sticky">
      <img className="pt-video-poster" src={import.meta.env.BASE_URL+'images/about-road-truck.webp'} alt="" />
      {!failed&&<video ref={videoRef} className="pt-video-film" src={import.meta.env.BASE_URL+'videos/truck-moving-side.mp4'} muted loop playsInline preload="none" aria-hidden="true" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onError={()=>{setFailed(true);setPlaying(false)}}/>}
      <div className="pt-video-shade"/>
      {!failed&&<button className="pt-video-control" type="button" onClick={()=>setWantsPlayback(playing?false:true)}>{playing?'Pause background video':'Play background video'} <span aria-hidden="true">{playing?'Ⅱ':'▶'}</span></button>}
    </div>
    <div className="pt-video-story-content wrap">
      <div className="pt-video-panel"><span className="pt-video-eyebrow">PT · On the move</span><h2 id="pt-video-title">Every mile.<br/>A way forward.</h2><p>Freight transportation built around your cargo, your route and your next delivery.</p><Link to="/contact-us" className="btn">Plan your shipment <span aria-hidden="true">→</span></Link></div>
      <div className="pt-video-panel pt-video-panel-last"><span className="pt-video-eyebrow">From pickup to destination</span><h3>Keep your business moving.</h3><p>Talk with our team about truckload, logistics and distribution support across Canada and into the US.</p><a href="tel:+16047772904" className="pt-video-phone">Call (604) 777-2904 <span aria-hidden="true">↗</span></a></div>
    </div>
  </section>
}
