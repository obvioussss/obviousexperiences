'use client';
import {useEffect,useRef} from 'react';
import {vertex,fragment,simulation} from './lines';
import type {Lang} from '@/lib/experience/content';

export default function LineField({lang}:{lang:Lang}){
 const canvasRef=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const canvas=canvasRef.current;if(!canvas)return;
  const host=canvas.parentElement!;
  const gl=canvas.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl)return;
  const shaders:WebGLShader[]=[],programs:WebGLProgram[]=[],textures:WebGLTexture[]=[],frames:WebGLFramebuffer[]=[];
  let buffer:WebGLBuffer|null=null;
  const compile=(kind:number,source:string)=>{const s=gl.createShader(kind);if(!s)throw Error('shader');shaders.push(s);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error('compile');return s};
  const makeProgram=(source:string)=>{const p=gl.createProgram();if(!p)throw Error('program');programs.push(p);gl.attachShader(p,compile(gl.VERTEX_SHADER,vertex));gl.attachShader(p,compile(gl.FRAGMENT_SHADER,source));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error('link');return p};
  const release=()=>{frames.forEach(f=>gl.deleteFramebuffer(f));textures.forEach(t=>gl.deleteTexture(t));shaders.forEach(s=>gl.deleteShader(s));programs.forEach(p=>gl.deleteProgram(p));if(buffer)gl.deleteBuffer(buffer)};
  let sim:WebGLProgram,display:WebGLProgram;
  try{sim=makeProgram(simulation);display=makeProgram(fragment);buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);for(let i=0;i<2;i++){const t=gl.createTexture(),f=gl.createFramebuffer();if(!t||!f)throw Error('buffer');textures.push(t);frames.push(f);gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)}}catch{release();return}
  const locations=(p:WebGLProgram)=>Object.fromEntries(['previous','resolution','pointer','previousPointer','deposit','time','delta'].map(n=>[n,gl.getUniformLocation(p,n)]));const su=locations(sim),du=locations(display);
  const bind=(p:WebGLProgram)=>{gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);const pos=gl.getAttribLocation(p,'position');gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0)};
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');let raf=0,visible=true,lost=false,disposed=false,index=0,sw=1,sh=1,start=performance.now(),last=0,lastInput=start,px=.6,py=.4,oldX=px,oldY=py,amount=0;
  const paint=()=>{bind(display);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,canvas.width,canvas.height);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,textures[index]);gl.uniform1i(du.previous,0);gl.uniform2f(du.resolution,sw,sh);gl.drawArrays(gl.TRIANGLES,0,3);canvas.dataset.ready='true'};
  const draw=(now:number)=>{raf=0;if(disposed||lost||!visible||document.hidden)return;if(now-last<30){raf=requestAnimationFrame(draw);return}const dt=Math.min((now-last)/1000||.033,.05);last=now;const age=(now-start)/1000;
   if(reduced.matches){paint();return}
   if(age>1&&age<2.5&&lastInput===start){px=.56+(age-1)*.12;py=.42+Math.sin((age-1)*4.)*.05;amount=.55}
   bind(sim);gl.bindFramebuffer(gl.FRAMEBUFFER,frames[1-index]);gl.viewport(0,0,sw,sh);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,textures[index]);gl.uniform1i(su.previous,0);gl.uniform2f(su.resolution,sw,sh);gl.uniform2f(su.pointer,px,py);gl.uniform2f(su.previousPointer,oldX,oldY);gl.uniform1f(su.deposit,amount);gl.uniform1f(su.time,age);gl.uniform1f(su.delta,dt);gl.drawArrays(gl.TRIANGLES,0,3);index=1-index;oldX=px;oldY=py;amount*=.55;paint();
   if(age<14||now-lastInput<14000)raf=requestAnimationFrame(draw);
  };
  const wake=()=>{if(!raf&&!disposed&&!lost&&visible&&!document.hidden)raf=requestAnimationFrame(draw)};
  const resize=()=>{const r=canvas.getBoundingClientRect();const ratio=Math.min(window.devicePixelRatio||1,1.5,1600/Math.max(r.width,r.height));canvas.width=Math.max(1,Math.round(r.width*ratio));canvas.height=Math.max(1,Math.round(r.height*ratio));sw=Math.max(1,Math.round(canvas.width*.6));sh=Math.max(1,Math.round(canvas.height*.6));for(let i=0;i<2;i++){gl.bindTexture(gl.TEXTURE_2D,textures[i]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,sw,sh,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.bindFramebuffer(gl.FRAMEBUFFER,frames[i]);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,textures[i],0);if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE){lost=true;delete canvas.dataset.ready;return}gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT)}wake()};
  const move=(e:PointerEvent)=>{if(reduced.matches)return;const r=host.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)return;const x=(e.clientX-r.left)/r.width,y=1-(e.clientY-r.top)/r.height;if(performance.now()-lastInput>300){oldX=x;oldY=y}px=x;py=y;amount=.8;lastInput=performance.now();wake()};
  const down=(e:PointerEvent)=>{if((e.target as Element).closest('a,button'))return;move(e);amount=1;wake()};
  const key=(e:KeyboardEvent)=>{if(e.target!==host||reduced.matches)return;if(e.key==='Enter'||e.key===' '){e.preventDefault();px=.65;py=.4;oldX=.52;oldY=.45;amount=1;lastInput=performance.now();wake()}if(e.key==='Escape')resize()};
  const visibility=()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0}else wake()};const contextLost=(e:Event)=>{e.preventDefault();lost=true;cancelAnimationFrame(raf);raf=0;delete canvas.dataset.ready};const preference=()=>{resize();wake()};
  const ro=new ResizeObserver(resize);ro.observe(canvas);const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)wake();else{cancelAnimationFrame(raf);raf=0}},{threshold:.01});io.observe(host);
  document.addEventListener('pointermove',move);host.addEventListener('pointerdown',down);host.addEventListener('keydown',key);canvas.addEventListener('webglcontextlost',contextLost);document.addEventListener('visibilitychange',visibility);reduced.addEventListener('change',preference);resize();
  return()=>{disposed=true;cancelAnimationFrame(raf);ro.disconnect();io.disconnect();document.removeEventListener('pointermove',move);host.removeEventListener('pointerdown',down);host.removeEventListener('keydown',key);canvas.removeEventListener('webglcontextlost',contextLost);document.removeEventListener('visibilitychange',visibility);reduced.removeEventListener('change',preference);release()};
 },[]);
 return <canvas ref={canvasRef} className="line-field" role="img" aria-label={lang==='fr'?'Encre fluide interactive, volutes noires et franges RGB':'Interactive fluid ink, black swirls and RGB fringes'}/>;
}
