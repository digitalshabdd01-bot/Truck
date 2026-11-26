import {useRef,useState} from 'react'
import CareerOpenings from '../components/CareerOpenings.jsx'
import JobApplicationForm from '../components/JobApplicationForm.jsx'
import './Careers.css'
import './careers-application.css'

export default function JobBoard(){const [selectedJob,setSelectedJob]=useState(null);const applicationRef=useRef(null);function applyTo(job){setSelectedJob(job);requestAnimationFrame(()=>applicationRef.current?.scrollIntoView({behavior:'smooth',block:'start'}))}return <><CareerOpenings onApply={applyTo}/><section className="careerApplySection" ref={applicationRef}><div className="careerApplyContainer"><div className="careerApplyIntro"><img src="/images/pillars-truck.webp" alt="PT Logistics truck on the road" loading="lazy"/><div className="eyebrow">Join our team</div><h2>Take the next step in your career with PT Logistics.</h2><p>Tell us about your experience, the position that interests you and how you could contribute. General applications are welcome even when a specific vacancy is not the right fit.</p><div className="careerContact"><strong>Recruitment contact</strong><a href="mailto:service@pillartransport.com">service@pillartransport.com</a><a href="tel:+16047772904">(604) 777-2904</a></div></div><div className="careerApplyForm"><JobApplicationForm key={selectedJob?.slug||'general'} job={selectedJob}/></div></div></section></>}
