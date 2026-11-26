import {useState} from 'react'
import CareerOpenings from '../components/CareerOpenings.jsx'
import ApplicationModal from '../components/ApplicationModal.jsx'
import './Careers.css'

export default function JobBoard(){const [selectedJob,setSelectedJob]=useState(null);return <><CareerOpenings onApply={setSelectedJob}/>{selectedJob&&<ApplicationModal job={selectedJob} onClose={()=>setSelectedJob(null)}/>}</>}
