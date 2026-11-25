export default function Heading({tag,title,children}){return <section className="pagehead"><div className="wrap"><div className="eyebrow">{tag}</div><h1>{title}</h1><p>{children}</p></div></section>}
