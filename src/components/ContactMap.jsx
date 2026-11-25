const address='2nd Floor, 1425 Derwent Way, Delta, British Columbia V3M 6N3, Canada'
const mapUrl='https://www.google.com/maps?q='+encodeURIComponent(address)+'&output=embed'

export default function ContactMap(){
  return <section className="contactMap" aria-label="Pillars Transport location map"><iframe src={mapUrl} title="Pillars Transport location on Google Maps" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/></section>
}
