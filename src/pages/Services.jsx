import Heading from '../components/Heading.jsx'
import ServiceGrid from '../components/ServiceGrid.jsx'
import Link from '../components/Link.jsx'

export default function Services(){return <><Heading tag="Services / Transportation" title="Solutions that move.">Find the right approach for your freight requirements.</Heading><section className="section wrap"><ServiceGrid/><div className="actions"><Link to="/contact-us" className="btn">Request information →</Link></div></section></>}
