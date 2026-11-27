export const freightServices=[
 ['Dry Van','Secure, dependable enclosed-trailer transportation for general freight, retail inventory and scheduled commercial shipments.','dry'],
 ['Refrigerated','Temperature-controlled transportation for sensitive freight, with equipment and handling aligned to cold-chain requirements.','cold'],
 ['Dedicated','Consistent equipment and route support for businesses requiring dependable freight capacity and scheduled deliveries.','dedicated'],
 ['Port Services','Coordinated port and container transportation, supporting drayage, terminal transfers and onward freight movement.','port'],
 ['Logistics','Integrated logistics coordination aligning route planning, equipment and shipment communication with your supply chain priorities.','logistics'],
 ['Expedited','Time-sensitive freight transportation designed around urgent delivery requirements, responsive planning and priority coordination.','expedited']
]
export function FreightServiceIcon({kind}){
 return <svg viewBox="0 0 112 112" width="112" height="112" fill="none" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
 <circle cx="56" cy="56" r="54" fill="#d60000"/>
 <circle cx="56" cy="56" r="49" stroke="white" strokeOpacity=".22"/>
 <g stroke="white" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round">
 <path d="M19 69H57V43Q57 40 61 41L77 45L88 58Q96 60 97 70V79H91M19 69V79H23M45 79H75"/>
 <path d="M70 48L77 50L84 59H70Z"/>
 <circle cx="28" cy="79" r="7" fill="#d60000"/><circle cx="44" cy="79" r="7" fill="#d60000"/><circle cx="83" cy="79" r="7" fill="#d60000"/>
 <circle cx="28" cy="79" r="2.5"/><circle cx="44" cy="79" r="2.5"/><circle cx="83" cy="79" r="2.5"/>
 {kind==='dry'?<><path d="M20 44L35 36L50 44V59L35 66L20 59Z M20 44L35 52L50 44M35 52V66M28 40L43 48"/></>:kind==='cold'?<><path d="M30 52V29A5 5 0 0 1 40 29V52A9 9 0 1 1 30 52Z M35 35V57"/><circle cx="35" cy="58" r="3" fill="white"/><path d="M40 34H46M40 42H46"/></>:kind==='dedicated'?<><path d="M49 44A17 17 0 1 0 49 57M49 44L40 40M49 44L46 35M20 56L27 63M20 56L19 65M29 51L35 57L44 45"/></>:kind==='port'?<><path d="M18 43L35 33L52 43V64H18Z M18 44H52M25 48V60M32 48V60M39 48V60M46 48V60M35 33V29Q40 29 40 25Q40 21 36 21"/></>:kind==='logistics'?<><path d="M24 44L36 38L48 44V58L36 64L24 58Z M24 44L36 51L48 44M36 51V64M22 30C19 30 17 33 17 35C17 39 22 45 22 45S27 39 27 35C27 32 25 30 22 30Z M34 28Q46 28 51 38M34 28L39 23M34 28L39 33M16 48Q12 57 19 65M19 65L19 58M19 65L12 62"/></>:<><path d="M26 42V36H52V65H26V59M17 43H40M13 50H35M17 57H40"/></>}
 </g></svg>
}
export default function ServiceGrid(){return <div className="grid pt-service-catalog"><style>{`
.pt-service-catalog .tile{text-align:center;border:1px solid #e1e6ef;border-radius:16px;padding:26px 20px;box-shadow:0 8px 24px #00000012}
.pt-service-catalog .tile svg{display:block;width:100px;height:100px;margin:0 auto 18px;transition:transform .25s ease}
.pt-service-catalog .tile h3{color:#071764;margin:0 0 10px}
.pt-service-catalog .tile p{margin:0;line-height:1.6}
@media(prefers-reduced-motion:no-preference){.pt-service-catalog .tile:hover svg{transform:translateY(-3px)}}
`}</style>{freightServices.map(([title,description,kind])=><article className="tile" key={kind}><FreightServiceIcon kind={kind}/><h3>{title}</h3><p>{description}</p></article>)}</div>}
