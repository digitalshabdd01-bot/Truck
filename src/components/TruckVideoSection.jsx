import {useEffect,useRef,useState} from 'react'
import Link from './Link.jsx'
import './TruckVideoSection.css'

export default function TruckVideoSection(){
  const sectionRef=useRef(null)
  const videoRef=useRef(null)
  const [wantsPlayback,setWantsPlayback]=useState(false)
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
      if(visible&&wantsPlayback&&!document.hidden)video.play().catch(()=>{})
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
      {!failed&&<video ref={videoRef} className="pt-video-film" src={import.meta.env.BASE_URL+'videos/gemini-generated-truck.mp4'} muted loop playsInline preload="none" aria-hidden="true" onError={()=>setFailed(true)}/>}
      <div className="pt-video-shade"/>

    </div>
    <div className="pt-video-story-content wrap">
      <div className="pt-video-panel"><span className="pt-video-eyebrow">PT · On the move</span><h2 id="pt-video-title">Every mile.<br/>A way forward.</h2><p>Dependable freight transportation supported by disciplined planning, responsive communication and a commitment to your delivery requirements.</p><Link to="/contact-us" className="btn">Plan your shipment <span aria-hidden="true">→</span></Link></div>

    </div>
  </section>
}
