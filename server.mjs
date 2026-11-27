import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {extname, join, normalize} from 'node:path'
import {fileURLToPath} from 'node:url'

const root=process.cwd()
const port=Number(process.env.PORT||8787)
const recipient=process.env.CONTACT_TO||'service@pillartransport.com'
const from=process.env.CONTACT_FROM||'Pillars Transport <onboarding@resend.dev>'

function sendJson(res,status,payload){res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(payload))}
async function readBody(req){let body='';for await(const chunk of req)body+=chunk;if(body.length>10000000)throw new Error('Payload too large');return JSON.parse(body||'{}')}
async function sendEmail(data,attachment){
  const key=process.env.RESEND_API_KEY
  if(!key)throw new Error('RESEND_API_KEY is not configured')
  const subject=data._subject||'New Pillars Transport enquiry'
  const rows=Object.entries(data).filter(([key])=>!key.startsWith('_')).map(([key,value])=>`<p><strong>${key}</strong><br>${String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}</p>`).join('')
  const email={from,to:[recipient],reply_to:data.email,subject,html:`<div>${rows}</div>`}
  if(attachment)email.attachments=[{filename:attachment.name,content:attachment.data}]
  const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json'},body:JSON.stringify(email)})
  if(!response.ok)throw new Error(await response.text())
}

const server=createServer(async(req,res)=>{
  try{
    if(req.method==='POST'&&req.url==='/api/contact'){
      const data=await readBody(req)
      if(!data.firstName||!data.lastName||!data.email)return sendJson(res,400,{error:'Please complete the required fields.'})
      await sendEmail(data)
      return sendJson(res,200,{success:true})
    }
    if(req.method==='POST'&&req.url==='/api/quote'){
      const data=await readBody(req)
      const fields=['shipper','receiver','consignmentDescription','serviceLevel','email']
      if(fields.some(field=>typeof data[field]!=='string'||!data[field].trim()||data[field].length>(field==='email'?254:3000))||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()))
        return sendJson(res,400,{error:'Please complete all quote fields and provide a valid email address.'})
      const quote=Object.fromEntries(fields.map(field=>[field,data[field].trim()]))
      quote._subject='New freight quote request — Pillars Transport'
      await sendEmail(quote)
      return sendJson(res,200,{success:true})
    }
    if(req.method==='POST'&&req.url==='/api/applications'){
      const data=await readBody(req)
      const resume=data.resume
      const allowed=['application/pdf','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document']
      const size=resume?.data?Buffer.byteLength(resume.data,'base64'):0
      if(!data.firstName||!data.lastName||!data.email||!resume?.name||!allowed.includes(resume.type)||size>5*1024*1024)return sendJson(res,400,{error:'Please provide the required fields and a PDF, DOC or DOCX resume up to 5 MB.'})
      delete data.resume
      await sendEmail(data,{name:resume.name,type:resume.type,data:resume.data})
      return sendJson(res,200,{success:true})
    }
    if(req.method==='GET'){
      const requested=req.url==='/'?'index.html':req.url.split('?')[0]
      const safe=normalize(requested).replace(/^([.][.][/\\])+/, '')
      const file=join(root,'dist',safe)
      const content=await readFile(file)
      const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.mp4':'video/mp4'}
      res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream'});return res.end(content)
    }
    sendJson(res,404,{error:'Not found'})
  }catch(error){console.error(error);sendJson(res,500,{error:'Unable to send the enquiry right now.'})}
})
server.listen(port,()=>console.log(`Pillars Transport backend listening on http://localhost:${port}`))
