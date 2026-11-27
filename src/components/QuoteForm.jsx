import {useState} from 'react'

const serviceLevels=['Dry Van','Refrigerated','Dedicated','Logistics','Expedited']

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
      <label className="field">Shipper *<textarea name="shipper" required maxLength={3000} placeholder="Shipper name, company and pickup address"/></label>
      <label className="field">Receiver *<textarea name="receiver" required maxLength={3000} placeholder="Receiver name, company and delivery address"/></label>
      <label className="field wide">Description of Consignment *<textarea name="consignmentDescription" required maxLength={3000} placeholder="Cargo type, quantity, weight, dimensions and any special handling requirements"/></label>
      <label className="field">Level of Service *<select name="serviceLevel" required defaultValue=""><option value="">Select a service</option>{serviceLevels.map(service=><option key={service} value={service}>{service}</option>)}</select></label>
      <label className="field">Contact email *<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="Email for your quotation"/></label>
      <label className="check wide"><input type="checkbox" required/>I agree to send this information to Pillars Transport.</label>
    </div>
    <div className="actions"><button className="btn" type="submit" disabled={sending}>{sending?'Sending…':'Submit quote request →'}</button></div>
    {status&&<p className="status" role="status" aria-live="polite">{status}</p>}
  </form>
}
