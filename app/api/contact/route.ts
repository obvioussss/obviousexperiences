import {parseForm,formatEnquiry} from '@/lib/experience/form';
export async function POST(request:Request){
 const origin=request.headers.get('origin');if(origin){try{if(new URL(origin).host!==(request.headers.get('host')??new URL(request.url).host))return Response.json({ok:false},{status:403})}catch{return Response.json({ok:false},{status:403})}}
 if(!request.headers.get('content-type')?.startsWith('application/json'))return Response.json({ok:false},{status:415});
 const reader=request.body?.getReader();if(!reader)return Response.json({ok:false},{status:400});let body='';let size=0;const decoder=new TextDecoder();let payload:unknown;
 try{while(true){const {value,done}=await reader.read();if(done)break;size+=value.byteLength;if(size>32000){await reader.cancel();return Response.json({ok:false},{status:413})}body+=decoder.decode(value,{stream:true})}body+=decoder.decode();payload=JSON.parse(body)}catch{return Response.json({ok:false},{status:400})}finally{reader.releaseLock()}
 const data=parseForm(payload);if(!data)return Response.json({ok:false},{status:400});
 const apiKey=process.env.RESEND_API_KEY;const from=process.env.CONTACT_FROM_EMAIL;if(!apiKey||!from)return Response.json({ok:false,code:'unavailable'},{status:503});
 const email={from,to:['hello.obvious@gmail.com'],reply_to:data.contact,subject:`Obvious Experiences — ${data.language==='fr'?'Demande de projet':'Project enquiry'} — ${data.name}`,text:formatEnquiry(data)};
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(email)));const key=Array.from(new Uint8Array(bytes)).map(b=>b.toString(16).padStart(2,'0')).join('');
 try{const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${apiKey}`,'Content-Type':'application/json','Idempotency-Key':`obvious-experiences/${key}`},body:JSON.stringify(email),signal:AbortSignal.timeout(15000)});if(!response.ok)return Response.json({ok:false},{status:502});const result=await response.json() as {id?:string};if(typeof result.id!=='string'||!result.id)return Response.json({ok:false},{status:502});return Response.json({ok:true})}catch{return Response.json({ok:false},{status:502})}
}
