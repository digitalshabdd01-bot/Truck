import Heading from '../components/Heading.jsx'
import Inquiry from '../components/Inquiry.jsx'

export default function Careers(){return <><Heading tag="Careers / Join the team" title="Find your next mile.">Build a future in transportation. Explore career areas and express your interest.</Heading><section className="section wrap split"><div><div className="eyebrow">Career opportunities</div><h2>People keep freight moving.</h2><p className="lead">We welcome interest from people who value safety, communication and responsibility.</p>{['Company drivers','Owner operators','Dispatch & operations'].map(t=><article className="tile" key={t}><h3>{t}</h3><p>Choose this area in the application form to express interest.</p></article>)}</div><Inquiry career/></section></>}
