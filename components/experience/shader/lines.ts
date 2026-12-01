export const vertex = `attribute vec2 position;varying vec2 uv;
void main(){uv=position*.5+.5;gl_Position=vec4(position,0.,1.);}`;
export const simulation = `precision highp float;
varying vec2 uv;uniform sampler2D previous;uniform vec2 resolution;
uniform vec2 pointer;uniform vec2 previousPointer;uniform float deposit;uniform float time;uniform float delta;
float segment(vec2 p,vec2 a,vec2 b){vec2 v=b-a;return length(p-a-v*clamp(dot(p-a,v)/max(dot(v,v),.00001),0.,1.));}
void main(){
 vec2 px=1./resolution;float aspect=resolution.x/resolution.y;
 vec2 p=uv*vec2(aspect,1.);vec2 m=pointer*vec2(aspect,1.);
 vec2 d=p-m;float near=exp(-dot(d,d)*55.);
 vec2 drift=vec2(sin(p.y*17.+time*.7)+cos(p.x*11.-p.y*8.+time*.45),cos(p.x*16.-time*.6)-sin(p.y*9.+p.x*6.+time*.3))*.065;
 drift+=vec2(-d.y,d.x)*near*1.8;
 vec2 back=uv-drift*vec2(1./aspect,1.)*delta;
 float ink=texture2D(previous,back).r*.975;
 ink+=(texture2D(previous,back+vec2(px.x,0.)).r+texture2D(previous,back-vec2(px.x,0.)).r+texture2D(previous,back+vec2(0.,px.y)).r+texture2D(previous,back-vec2(0.,px.y)).r)*.00625;
 ink*=exp(-delta*.12);
 float dist=segment(p,previousPointer*vec2(aspect,1.),m);
 float brush=exp(-dist*dist/ .00055)*deposit;
 ink=1.-(1.-ink)*(1.-brush*.75);
 gl_FragColor=vec4(ink,0.,0.,1.);
}`;
export const fragment = `precision highp float;
varying vec2 uv;uniform sampler2D previous;uniform vec2 resolution;
void main(){
 vec2 px=1./resolution;float ink=texture2D(previous,uv).r;
 vec2 g=vec2(texture2D(previous,uv+vec2(px.x*2.,0.)).r-texture2D(previous,uv-vec2(px.x*2.,0.)).r,texture2D(previous,uv+vec2(0.,px.y*2.)).r-texture2D(previous,uv-vec2(0.,px.y*2.)).r);
 vec2 edge=normalize(g+vec2(.00001))*px*1.3;
 vec3 channels=vec3(texture2D(previous,uv+edge).r,ink,texture2D(previous,uv-edge).r);
 channels=smoothstep(vec3(.01),vec3(.23),channels);
 vec3 paper=vec3(.9804,.9804,.9725);
 gl_FragColor=vec4(paper*(1.-channels*.94),1.);
}`;
