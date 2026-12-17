import {parseForm,formatEnquiry} from '@/lib/experience/form';
export async function POST(request:Request){
 const origin=request.headers.get('origin');if(origin){try{if(new URL(origin).host!==(request.headers.get('host')??new URL(request.url).host))return Response.json({ok:false},{status:403})}catch{return Response.json({ok:false},{status:403})}}
 if(!request.headers.get('content-type')?.startsWith('application/json'))return Response.json({ok:false},{status:415});
 const reader=request.body?.getReader();if(!reader)return Response.json({ok:false},{status:400});let body='';let size=0;const decoder=new TextDecoder();let payload:unknown;
 try{while(true){const {value,done}=await reader.read();if(done)break;size+=value.byteLength;if(size>32000){await reader.cancel();return Response.json({ok:false},{status:413})}body+=decoder.decode(value,{stream:true})}body+=decoder.decode();payload=JSON.parse(body)}catch{return Response.json({ok:false},{status:400})}finally{reader.releaseLock()}
 const data=parseForm(payload);if(!data)return Response.json({ok:false},{status:400});
 const apiKey=process.env.RESEND_API_KEY;const from=process.env.CONTACT_FROM_EMAIL;if(!apiKey||!from)return Response.json({ok:false,code:'unavailable'},{status:503});
 const fr=data.language==='fr';
 const team='hello.obvious@gmail.com';
 let receipt='';
 const emails=[
  {from,to:[team],reply_to:data.contact,subject:`${fr?'Demande de projet':'Project enquiry'} — ${data.name} | Obvious Experiences`,text:`${fr?'Nouvelle demande reçue via le formulaire du site. Vous pouvez répondre directement à cet email pour contacter la personne.':'New enquiry received through the website. Reply directly to this email to contact the requester.'}\n\n${formatEnquiry(data)}`},
  {from,to:[data.contact],reply_to:team,subject:fr?'Nous avons reçu votre demande — Obvious Experiences':'We have received your enquiry — Obvious Experiences',text:fr
   ?`Bonjour ${data.name},\n\nMerci de nous avoir contactés. Votre demande de projet a bien été transmise à notre équipe. Nous reviendrons vers vous pour échanger sur votre événement.\n\nCet email confirme la réception de votre demande, et ne constitue pas une confirmation de réservation.\n\nVous pouvez répondre à cet email pour nous apporter des précisions.\n\nÀ bientôt,\nLe trio Obvious`
   :`Hello ${data.name},\n\nThank you for contacting us. Your project enquiry has been forwarded to our team. We will get back to you to discuss your event.\n\nThis email acknowledges your enquiry; it does not confirm a booking.\n\nYou can reply to this email to share any further details.\n\nBest wishes,\nThe Obvious trio`},
 ];
 // Send the receipt only after the team notification is accepted. Independent
 // idempotency keys prevent resending the first message if the second fails.
 try{
  for(const email of emails){
   const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(email)));
   const key=Array.from(new Uint8Array(bytes)).map(b=>b.toString(16).padStart(2,'0')).join('');
   const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${apiKey}`,'Content-Type':'application/json','Idempotency-Key':`obvious-experiences/${key}`},body:JSON.stringify(email),signal:AbortSignal.timeout(15000)});
   if(!response.ok)return Response.json({ok:false},{status:502});
   const result=await response.json() as {id?:string};
   if(typeof result.id!=='string'||!result.id)return Response.json({ok:false},{status:502});
   if(!receipt)receipt=result.id;
  }
  // Do not change the result of a successful enquiry if analytics is unavailable.
  const cookies=request.headers.get('cookie')||'';
  if(/(?:^|; *)obv_stats=yes(?:;|$)/.test(cookies)&&process.env.VERCEL_ENV==='production'){
   try{
    const {after}=await import('next/server');
    const chosen=[...data.experiences],language=data.language;
    const channel=Number(cookies.match(/(?:^|; *)obv_channel=(\d{1,2})(?:;|$)/)?.[1]??-1);
    after(async()=>{
     try{
      const {confirmed,sources}=await import('@/lib/audience/model');
      const {collect}=await import('@/lib/audience/store');
      await collect(confirmed(chosen,language,sources[channel]),receipt);
     }catch{console.warn('Enquiry counter unavailable')}
    });
   }catch{/* The mail provider has already confirmed both deliveries. */}
  }
  return Response.json({ok:true});
 }catch{return Response.json({ok:false},{status:502})}
}
