export default function ContactInfoCard({title, children}){
  return <article className="contactInfoCard"><div className="contactInfoIcon" aria-hidden="true">+</div><h3>{title}</h3><p>{children}</p></article>
}
