const icons = {
  email: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></>,
  phone: <path d="m7 3-4 2c0 8.84 7.16 16 16 16l2-4-5-3-2 2a12 12 0 0 1-6-6l2-2-3-5Z"/>,
  location: <><path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
}

export default function ContactInfoCard({title, icon = 'email', children}){
  return <article className="contactInfoCard"><div className="contactInfoIcon" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" focusable="false">{icons[icon]}</svg></div><h3>{title}</h3><p>{children}</p></article>
}
