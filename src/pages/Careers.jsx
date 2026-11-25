import CareersHub from './CareersHub.jsx'
import JobBoard from './JobBoard.jsx'
import JobDetails from './JobDetails.jsx'

export default function Careers(){
  const path=window.location.hash.slice(1)||window.location.pathname
  if(path==='/careers/jobs')return <JobBoard/>
  if(path.startsWith('/careers/jobs/'))return <JobDetails slug={path.split('/').pop()}/>
  return <CareersHub/>
}
