import {useState} from 'react'

const submitEndpoint='/api/contact'

function Field({label,name,type='text',required=true,options,wide=false}){
  const numeric=type==='number'||type==='tel'
  const clean=event=>{event.currentTarget.value=type==='number'?event.currentTarget.value.replace(/[^0-9]/g,''):event.currentTarget.value.replace(/[^0-9+()\\s-]/g,'')}
  return <label className={'field'+(wide?' wide':'')}>{label}{required?' *':''}{options?<select name={name} required={required} defaultValue=""><option value="">Select an option</option>{options.map(o=><option key={o}>{o}</option>)}</select>:type==='textarea'?<textarea name={name} required={required} maxLength={3000}/>:<input name={name} type={type} required={required} maxLength={type==='number'?undefined:150} min={type==='number'?0:undefined} step={type==='number'?1:undefined} pattern={type==='tel'?'[0-9+()\\s-]{7,20}':undefined} inputMode={numeric?(type==='number'?'numeric':'tel'):undefined} onInput={numeric?clean:undefined}/>}</label>
}

export default function Inquiry({career=false}){
  const [status,setStatus]=useState('')
  const [sending,setSending]=useState(false)

  async function submit(e){
    e.preventDefault()
    setSending(true)
    setStatus('Sending your enquiry…')
    const form=e.currentTarget
    const payload=Object.fromEntries(new FormData(form).entries())
    payload._subject=career?'New career application — Pillars Transport':'New transport enquiry — Pillars Transport'
    payload._template='table'
    payload._captcha='false'
    try{
      const response=await fetch(submitEndpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(payload)})
      const result=await response.json().catch(()=>({}))
      if(!response.ok||result.success===false) throw new Error('Submission failed')
      form.reset()
      setStatus('Thank you. Your message has been sent successfully.')
    }catch{
      setStatus('We could not send your message right now. Please email service@pillartransport.com directly or try again later.')
    }finally{
      setSending(false)
    }
  }

  return <form className="form" onSubmit={submit} onChange={()=>{if(!sending)setStatus('')}}><h3>{career?'Tell us about yourself':'Send an enquiry'}</h3><p className="notice">Your information will be sent securely to service@pillartransport.com.</p><div className="fields"><Field name="firstName" label="First name"/><Field name="lastName" label="Last name"/><Field name="email" label="Email address" type="email"/><Field name="phone" label="Phone number" type="tel"/>{career?<><Field name="position" label="Area of interest" options={['Truck driver','Owner operator','Dispatch','Operations','Other']}/><Field name="experience" label="Years of experience" type="number"/><Field name="location" label="City / region" wide/><Field name="message" label="Tell us about your experience" type="textarea" wide required={false}/></>:<><Field name="company" label="Company" required={false}/><Field name="subject" label="Enquiry type" options={['Freight quote','General enquiry','Partnership','Other']}/><Field name="message" label="How can we help?" type="textarea" wide/></>}<label className="check wide"><input type="checkbox" required/>I agree to send this information to Pillars Transport.</label></div><div className="actions"><button className="btn" type="submit" disabled={sending}>{sending?'Sending…':career?'Send application ↗':'Send enquiry ↗'}</button></div>{status&&<p className="status" role="status" aria-live="polite">{status}</p>}</form>
}
