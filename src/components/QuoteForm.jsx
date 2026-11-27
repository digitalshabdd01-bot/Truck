import {useState} from 'react'

const serviceLevels=['Dry Van','Refrigerated','Dedicated','Logistics','Expedited']

function ShipmentParty({prefix,title,addressHint}){
  return <fieldset className="quote-party wide">
    <legend>{title}</legend>
    <div className="quote-party-grid">
      <label className="field">Name *<input name={prefix+'Name'} required maxLength={150} placeholder="Person or company name"/></label>
      <label className="field">Ref #<input name={prefix+'Ref'} maxLength={150} placeholder="Reference number (optional)"/></label>
      <label className="field quote-wide">Address *<textarea name={prefix+'Address'} required maxLength={500} placeholder={addressHint}/></label>
      <label className="field">City / Province *<input name={prefix+'CityProvince'} required maxLength={150} placeholder="City, province or state"/></label>
      <label className="field">Postal Code *<input name={prefix+'PostalCode'} required maxLength={20} placeholder="Postal / ZIP code"/></label>
      <label className="field quote-wide">Reference #<input name={prefix+'Reference'} maxLength={150} placeholder="Additional reference (optional)"/></label>
    </div>
  </fieldset>
}

export default function QuoteForm(){
  const [status,setStatus]=useState('')
  const [sending,setSending]=useState(false)

  async function submit(event){
    event.preventDefault()
    if(sending)return
    const form=event.currentTarget
    const payload=Object.fromEntries(new FormData(form).entries())
    setSending(true)
    setStatus('Sending your quote request…')
    try{
      const response=await fetch('/api/quote',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(payload)})
      const result=await response.json()
      if(!response.ok||result.success!==true)throw new Error('Quote request failed')
      form.reset()
      setStatus('Thank you. Your freight quote request has been sent successfully.')
    }catch{
      setStatus('We could not send your quote request. Please try again or email service@pillartransport.com directly.')
    }finally{
      setSending(false)
    }
  }

  return <form className="form" onSubmit={submit} onChange={()=>{if(!sending)setStatus('')}} aria-labelledby="quote-form-title">
    <h3 id="quote-form-title">Request a freight quote</h3>
    <p className="notice">Provide your shipment details so our team can review your transportation requirements and respond with a quotation.</p>
    <div className="fields">
      <ShipmentParty prefix="shipper" title="Shipper / Expéditeur" addressHint="Pickup street address"/>
      <ShipmentParty prefix="receiver" title="Consignee / Destinataire (Receiver)" addressHint="Delivery street address"/>
      <label className="field wide">Description of Consignment *<textarea name="consignmentDescription" required maxLength={3000} placeholder="Cargo type, quantity, weight, dimensions and any special handling requirements"/></label>
      <label className="field">Level of Service *<select name="serviceLevel" required defaultValue=""><option value="">Select a service</option>{serviceLevels.map(service=><option key={service} value={service}>{service}</option>)}</select></label>
      <label className="field">Contact email *<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="Email for your quotation"/></label>
      <label className="check wide"><input type="checkbox" required/>I agree to send this information to Pillars Transport.</label>
    </div>
    <div className="actions"><button className="btn" type="submit" disabled={sending}>{sending?'Sending…':'Submit quote request →'}</button></div>
    {status&&<p className="status" role="status" aria-live="polite">{status}</p>}
  </form>
}
