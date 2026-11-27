import './FreightServiceIcons.css'
export const freightServices=[
 ['Dry Van','Secure, dependable enclosed-trailer transportation for general freight, retail inventory and scheduled commercial shipments.','dry'],
 ['Refrigerated','Temperature-controlled transportation for sensitive freight, with equipment and handling aligned to cold-chain requirements.','cold'],
 ['Dedicated','Consistent equipment and route support for businesses requiring dependable freight capacity and scheduled deliveries.','dedicated'],
 ['Logistics','Integrated logistics coordination aligning route planning, equipment and shipment communication with your supply chain priorities.','logistics'],
 ['Expedited','Time-sensitive freight transportation designed around urgent delivery requirements, responsive planning and priority coordination.','expedited']
]
export function FreightServiceIcon({kind}){
 return <svg className={'pt-service-art pt-art-'+kind} viewBox="0 0 112 112" width="112" height="112" fill="none" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
  <rect className="pt-icon-panel" x="7" y="7" width="98" height="98" rx="27" fill="#f1f4fb" stroke="#dce3f1" strokeWidth="1.5"/>
  <path d="M20 29V24Q20 20 24 20H35M77 92H88Q92 92 92 88V83" stroke="#d60000" strokeWidth="2.5" strokeLinecap="round"/>
  <g strokeLinecap="round" strokeLinejoin="round">
   {kind==='dry'?<>
    <path d="M23 84H88" stroke="#aab9d4" strokeWidth="2"/>
    <g className="pt-icon-motion">
     <rect x="23" y="35" width="44" height="38" rx="4" fill="#071764"/>
     <path d="M27 40H63M27 67H63" stroke="#6074ad" strokeWidth="2"/>
     <path d="M68 47H79L89 60V73H68Z" fill="#d60000"/>
     <path d="M74 51H78L85 60H74Z" fill="white"/>
     <path d="M20 73H90" stroke="#071764" strokeWidth="3"/>
     <circle cx="33" cy="75" r="6" fill="#fff" stroke="#071764" strokeWidth="3"/>
     <circle cx="47" cy="75" r="6" fill="#fff" stroke="#071764" strokeWidth="3"/>
     <circle cx="80" cy="75" r="6" fill="#fff" stroke="#071764" strokeWidth="3"/>
     <path d="M37 51L45 47L53 51V60L45 64L37 60ZM37 51L45 55L53 51M45 55V64" stroke="white" strokeWidth="1.8"/>
    </g>
   </>:kind==='cold'?<>
    <circle cx="48" cy="56" r="25" fill="#071764"/>
    <g className="pt-icon-motion" stroke="white" strokeWidth="2.8">
     <path d="M48 36V76M31 46L65 66M31 66L65 46M42 40L48 46L54 40M42 72L48 66L54 72M34 53L40 51L38 44M58 68L56 61L62 59M34 59L40 61L38 68M58 44L56 51L62 53"/>
    </g>
    <path d="M76 38A7 7 0 0 1 90 38V65A11 11 0 1 1 76 65Z" fill="white" stroke="#d60000" strokeWidth="2.7"/>
    <path d="M83 47V72" stroke="#d60000" strokeWidth="4"/>
    <circle cx="83" cy="73" r="5" fill="#d60000"/>
    <path d="M90 46H95M90 55H95" stroke="#d60000" strokeWidth="2"/>
   </>:kind==='dedicated'?<>
    <path d="M56 27L81 37V57C81 72 71 82 56 89C41 82 31 72 31 57V37Z" fill="#071764"/>
    <path d="M56 33L75 41V57C75 68 68 77 56 83C44 77 37 68 37 57V41Z" stroke="#8999c2" strokeWidth="1.5"/>
    <circle cx="56" cy="56" r="14" fill="white"/>
    <g className="pt-icon-motion"><path d="M48 56L54 62L65 50" stroke="#d60000" strokeWidth="4"/></g>
    <path d="M22 47H27M85 47H90M24 68H29M83 68H88" stroke="#d60000" strokeWidth="2.5"/>
   </>:kind==='logistics'?<>
    <path d="M33 72C48 72 40 48 55 48H65C78 48 76 71 85 71" stroke="#aab9d4" strokeWidth="3" strokeDasharray="4 6"/>
    <path className="pt-icon-route" d="M33 72C48 72 40 48 55 48H65C78 48 76 71 85 71" stroke="#d60000" strokeWidth="3" strokeDasharray="6 6"/>
    <path d="M23 66L33 60L43 66V78L33 84L23 78Z" fill="#071764"/>
    <path d="M23 66L33 72L43 66M33 72V84" stroke="white" strokeWidth="1.7"/>
    <path d="M72 35A12 12 0 0 1 96 35C96 45 84 56 84 56S72 45 72 35Z" fill="#071764"/>
    <circle cx="84" cy="35" r="4" fill="white"/>
    <circle cx="85" cy="71" r="6" fill="white" stroke="#d60000" strokeWidth="3"/>
    <circle cx="55" cy="48" r="4" fill="white" stroke="#071764" strokeWidth="2"/>
   </>:<>
    <path d="M26 77A32 32 0 1 1 86 77" stroke="#071764" strokeWidth="7"/>
    <path d="M56 34V40M36 42L40 47M76 42L72 47M25 60H32M87 60H80" stroke="#071764" strokeWidth="2.4"/>
    <g className="pt-icon-needle" style={{transformOrigin:"56px 65px"}}><path d="M56 65L73 48" stroke="#d60000" strokeWidth="4"/><circle cx="56" cy="65" r="5" fill="#d60000"/></g>
    <path className="pt-icon-flash" d="M52 72L45 85H54L50 95L67 80H58L63 72Z" fill="#d60000"/>
    <path d="M17 43H24M15 52H22" stroke="#d60000" strokeWidth="2.5"/>
   </>}
  </g>
 </svg>
}
export default function ServiceGrid(){return <div className="grid pt-service-catalog"><style>{`
.pt-service-catalog .tile{text-align:center;border:1px solid #e1e6ef;border-radius:16px;padding:26px 20px;box-shadow:0 8px 24px #00000012}
.pt-service-catalog .tile svg{display:block;width:100px;height:100px;margin:0 auto 18px;transition:transform .25s ease}
.pt-service-catalog .tile h3{color:#071764;margin:0 0 10px}
.pt-service-catalog .tile p{margin:0;line-height:1.6}
@media(prefers-reduced-motion:no-preference){.pt-service-catalog .tile:hover svg{transform:translateY(-3px)}}
`}</style>{freightServices.map(([title,description,kind])=><article className="tile" key={kind}><FreightServiceIcon kind={kind}/><h3>{title}</h3><p>{description}</p></article>)}</div>}
