import Heading from '../components/Heading.jsx'

export default function About(){return <><Heading tag="About / Our approach" title="Built for the road ahead.">A transportation website focused on clear communication, careful planning and people.</Heading><section className="section wrap"><h2>Our guiding principles</h2><div className="grid">{['Safety first','Clear communication','Accountability'].map(t=><article className="tile" key={t}><h3>{t}</h3><p>A principle that guides the way freight should be handled.</p></article>)}</div></section></>}
