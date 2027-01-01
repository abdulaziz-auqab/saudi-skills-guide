/*!
 * earth-hero.js: كرة أرضية تفاعلية تتجه إلى السعودية وعليها مدن الفعاليات.
 * بلا مكتبات: WebGL2 بمرور واحد يرسم الكرة بشعاع لكل بكسل (لا مضلعات)،
 * والصور طبقات تحمّل بالتدريج حسب ما تحتاجه الشاشة، والرسم عند الحاجة فقط.
 *
 *   const hero = EarthHero.create(element, { view: 'header', events: [...] });
 *
 * راجع README.md للخيارات.
 */(function(j){"use strict";const M=Math.PI/180,ue={lat:23.9,lon:45.1},ye={day2k:{file:"earth-day-2k.webp",min:0},day4k:{file:"earth-day-4k.webp",min:400},mena:{file:"mena-day-60.webp",min:900,win:[20,75,5,45]},ksaHi:{file:"ksa-day-120.webp",min:3300,win:[32,60,12,35],heavy:!0},night:{file:"earth-night-4k.webp",min:0,night:!0},ksaNight:{file:"ksa-night.webp",min:700,win:[32,60,12,35],night:!0},sdf:{file:"ksa-border-sdf.png",min:0,win:[32,60,12,35]}};function be(i,o,h,v,p,m,T){const k=T*h+v,S=Math.max(-.95,Math.min(.95,(k-m*h)/v));return{lat:i.lat-Math.asin(S)/M,lon:i.lon,r:v,cx:p*o,cy:k}}const H={globe(i,o){return{lat:22,lon:46,r:.43*Math.min(i,o),cx:i/2,cy:o/2}},header(i,o){const h=i/o>1.2,v=h?Math.max(i*1.2,o*1.9):Math.max(o*1.1,i*1.5);return be(ue,i,o,v,.5,h?.7:.66,h?.34:.3)},login(i,o){return i/o>1.05?{lat:21,lon:46,r:.46*o,cx:i*.36,cy:o*.54}:{lat:22,lon:46,r:Math.min(.4*i,.2*o),cx:i/2,cy:o*.28}},ksa(i,o){return{lat:ue.lat,lon:ue.lon,r:2.9*Math.max(i,o),cx:i/2,cy:o/2}}},tt=`#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0,1);}`,nt=`#version 300 es
precision highp float;
out vec4 o;
uniform vec2 uC;uniform float uR;uniform mat3 uM;
uniform sampler2D uDay,uMena,uKsa,uNight,uKsaN,uSdf;
uniform vec4 uMenaW,uKsaW;
uniform vec3 uMix;      // mena, ksa, ksaNight
uniform vec3 uSun;uniform int uMode;   // 0 نهار ثابت، 1 الشمس الآن، 2 ليل
uniform vec4 uBorder;   // rgb, alpha
uniform float uHi,uSdfK,uLineW,uStars,uAlpha;
const float PI=3.14159265;

vec4 tex(sampler2D t,vec4 w,vec2 ll,out float k){
  // ll بالدرجات، والنافذة w = (lon0, lon1, lat0, lat1)
  vec2 uv=vec2((ll.x-w.x)/(w.y-w.x),(w.w-ll.y)/(w.w-w.z));
  vec2 m=min(uv,1.-uv)*vec2(w.y-w.x,w.w-w.z);
  k=smoothstep(0.,.8,min(m.x,m.y));
  return textureGrad(t,uv,dFdx(uv),dFdy(uv));
}
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}

void main(){
  vec2 xy=(gl_FragCoord.xy-uC)/uR;
  float d=length(xy);
  vec3 col=vec3(0);float a=uAlpha;
  vec3 Lv=normalize(vec3(-.45,.35,.82));
  if(d<1.+2./uR){
    float z=sqrt(max(0.,1.-d*d));
    vec3 P=uM*vec3(xy,z);
    float lat=asin(clamp(P.z,-1.,1.)),lon=atan(P.y,P.x);
    vec2 ll=vec2(lon,lat)/PI*180.;
    vec2 uv=vec2(lon/(2.*PI)+.5,.5-lat/PI);
    vec2 gx=dFdx(uv),gy=dFdy(uv);gx.x-=floor(gx.x+.5);gy.x-=floor(gy.x+.5);
    vec3 day=textureGrad(uDay,uv,gx,gy).rgb;
    float k;
    if(uMix.x>0.){vec3 c=tex(uMena,uMenaW,ll,k).rgb;day=mix(day,c,k*uMix.x);}
    if(uMix.y>0.){vec3 c=tex(uKsa,uKsaW,ll,k).rgb;day=mix(day,c,k*uMix.y);}
    float lights=0.;
    if(uMode>0){
      lights=textureGrad(uNight,uv,gx,gy).r;
      if(uMix.z>0.){float l=tex(uKsaN,uKsaW,ll,k).r;lights=mix(lights,l,k*uMix.z);}
      lights=pow(lights,1.6);
    }
    // حدود المملكة وما داخلها
    float sd=(tex(uSdf,uKsaW,ll,k).r-.5)*uSdfK;   // بالدرجات، موجب في الداخل
    float inK=k>.5?smoothstep(-.02,.02,sd):0.;
    float fw=max(fwidth(sd),1e-5);
    float line=k>.5?1.-smoothstep(uLineW*.5-.5,uLineW*.5+.5,abs(sd)/fw):0.;
    day*=mix(1.,.62,uHi*(1.-inK));
    vec3 lit;
    if(uMode==0){
      float lam=max(dot(vec3(xy,z),Lv),0.);
      lit=day*(.2+.92*pow(lam,.8));
      lit+=pow(1.-z,3.)*vec3(.35,.59,1.)*.55;
    }else if(uMode==1){
      float lam=dot(P,uSun);
      float dayW=smoothstep(-.1,.18,lam);
      lit=day*(.05+1.02*dayW)+lights*vec3(1.,.8,.52)*1.5*(1.-dayW);
      lit+=pow(1.-z,3.)*vec3(.35,.59,1.)*.55*(.15+smoothstep(-.3,.2,lam));
    }else{
      lit=day*.075+lights*vec3(1.,.8,.52)*mix(1.25,1.9,inK);
      lit+=pow(1.-z,3.)*vec3(.3,.5,1.)*.32;
    }
    lit=mix(lit,uBorder.rgb,line*uBorder.a);
    float edge=clamp((1.-d)*uR+.5,0.,1.);
    col=lit*edge;a=max(a,edge);
    if(edge<1.){float h=exp(-(d-1.)*28.)*.75*(1.-edge);col+=h*vec3(.27,.51,1.)*(uMode==2?.45:1.);a=max(a,h);}
  }else{
    float k=clamp(dot(xy/d,Lv.xy)*.5+.6,0.,1.);
    if(uMode!=0)k=.55;
    float h=exp(-(d-1.)*28.)*.75*k*(uMode==2?.45:1.);
    col=h*vec3(.27,.51,1.);a=max(a,h);
    if(uStars>0.){
      vec2 cell=floor(gl_FragCoord.xy/2.);
      float s=hash(cell);
      if(s>.9993){float b=hash(cell+7.1);float v=.18+.5*b*b;col+=vec3(v)*uStars*(1.-h);a=max(a,v*uStars);}
    }
  }
  o=vec4(col,a);
}`,at=`#version 300 es
in vec2 ll;in float big;
uniform mat3 uMt;uniform vec2 uC,uRes;uniform float uR,uDpr;
out float vA;
void main(){
  vec2 r=ll*0.0174532925;
  vec3 P=vec3(cos(r.y)*cos(r.x),cos(r.y)*sin(r.x),sin(r.y));
  vec3 q=uMt*P;
  vec2 s=uC+uR*q.xy;
  gl_Position=vec4(s/uRes*2.-1.,0,1);
  vA=smoothstep(.0,.12,q.z);
  gl_PointSize=(big>.5?3.:2.)*uDpr*(q.z>0.?1.:0.);
}`,rt=`#version 300 es
precision mediump float;in float vA;out vec4 o;uniform float uOn;
void main(){float d=length(gl_PointCoord-.5);float a=(1.-smoothstep(.3,.5,d))*vA*uOn;o=vec4(vec3(1)*a*.55,a*.55);}`,it=`
.eh{position:relative;overflow:hidden;background:#000 center/cover no-repeat;contain:layout paint}
.eh canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab}
.eh canvas:active{cursor:grabbing}
.eh.eh-transparent{background-color:transparent}
.eh-layer{position:absolute;inset:0;pointer-events:none}
.eh-ev{all:unset;position:absolute;top:0;left:0;pointer-events:auto;cursor:pointer;display:block;width:0;height:0;will-change:transform;transition:opacity .25s}
.eh-ev[data-hidden]{opacity:0;pointer-events:none}
.eh-dot{position:absolute;width:var(--d,12px);height:var(--d,12px);margin:calc(var(--d,12px)/-2) 0 0 calc(var(--d,12px)/-2);border-radius:50%;background:var(--eh-accent,#34c759);box-shadow:0 0 0 2px #fff,0 1px 4px rgba(0,0,0,.5);transition:transform .3s cubic-bezier(.2,0,0,1) calc(var(--i,0)*40ms),opacity .2s}
@media (pointer:coarse){.eh-dot::before{content:"";position:absolute;inset:-8px;border-radius:50%}}
.eh-wait .eh-dot{transform:scale(0)}
.eh-ev:hover .eh-dot{transform:scale(1.25);transition-delay:0s}
.eh-nopulse .eh-ring{display:none}
.eh-layer[data-sel] .eh-ev:not([data-sel]) .eh-dot{opacity:.5}
.eh-ev[data-sel] .eh-lbl{opacity:1}
.eh-ring{position:absolute;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;border:2px solid var(--eh-accent,#34c759);animation:eh-pulse 2.4s cubic-bezier(.2,.6,.3,1) infinite}
@keyframes eh-pulse{from{transform:scale(1);opacity:.9}to{transform:scale(3.4);opacity:0}}
.eh-lbl{position:absolute;top:-10px;right:14px;white-space:nowrap;direction:rtl;text-align:right;
  pointer-events:none;font:500 13px/1.35 var(--eh-font,"IBM Plex Sans Arabic",-apple-system,"SF Arabic",sans-serif);color:#fff;
  background:rgba(12,14,18,.72);border:1px solid rgba(255,255,255,.14);border-radius:8px;padding:4px 9px;transition:opacity .2s}
.eh-lbl b{display:block;font-weight:600;font-size:14px}
.eh-lbl span{color:rgba(255,255,255,.72);font-variant-numeric:tabular-nums}
.eh-ev[data-side="r"] .eh-lbl{right:auto;left:14px}
.eh-ev[data-nolabel] .eh-lbl{opacity:0}
.eh-ev:hover .eh-lbl,.eh-ev:focus-visible .eh-lbl{opacity:1;z-index:2}
.eh-ev:focus-visible .eh-dot,.eh-ev[data-sel] .eh-dot{box-shadow:0 0 0 2px #fff,0 0 0 5px var(--eh-accent,#34c759)}
.eh canvas{transition:opacity .7s cubic-bezier(.2,0,0,1)}
.eh-fade canvas{opacity:0}
@media (prefers-reduced-motion:reduce){.eh-ring{animation:none;opacity:0}.eh-ev,.eh-dot,.eh canvas{transition:none}}
`,C=(i,o,h)=>Math.max(o,Math.min(h,i)),ot=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,te=i=>1-Math.pow(1-i,5),st=(i,o)=>(o-i+540)%360-180;function Ee(i,o){const h=i*M,v=o*M,p=[Math.cos(h)*Math.cos(v),Math.cos(h)*Math.sin(v),Math.sin(h)],m=[-Math.sin(v),Math.cos(v),0],T=[p[1]*m[2]-p[2]*m[1],p[2]*m[0]-p[0]*m[2],p[0]*m[1]-p[1]*m[0]];return{e:m,n:T,c:p}}function lt(i){const o=(i-Date.UTC(2e3,0,1,12))/864e5,h=(357.529+.98560028*o)*M,p=(280.459+.98564736*o+1.915*Math.sin(h)+.02*Math.sin(2*h))*M,m=(23.439-36e-8*o)*M,T=Math.asin(Math.sin(m)*Math.sin(p)),k=Math.atan2(Math.cos(m)*Math.sin(p),Math.cos(p)),S=(280.46061837+360.98564736629*o)%360,ne=((k/M-S+540)%360-180)*M;return[Math.cos(T)*Math.cos(ne),Math.cos(T)*Math.sin(ne),Math.sin(T)]}const ct=i=>{if(!i)return"";const o=new Date(i+(i.length===10?"T12:00:00":""));return isNaN(o)?i:o.toLocaleDateString("ar-SA-u-ca-gregory-nu-latn",{day:"numeric",month:"long"})};let Me=!1;function ut(){if(Me)return;Me=!0;const i=document.createElement("style");i.id="earth-hero-css",i.textContent=it,document.head.appendChild(i)}function ft(i,o){o=Object.assign({assets:"assets/",view:"header",mode:null,events:[],cities:"major",border:!0,labels:!0,highlight:null,stars:!0,transparent:!1,intro:!0,pulse:!0,home:!1,drag:!0,wheel:!1,maxDpr:2,saveData:null,poster:null,onEvent:null,layers:null,shade:null},o||{});const h=Object.assign({},ye,o.layers),v=o.view;let p=o.mode||(v==="login"?"night":"day"),m={day:0,live:1,night:2}[p]??0,T=o.highlight??(v==="header"?.55:0),k=!!o.border;const S=matchMedia("(prefers-reduced-motion: reduce)").matches,ne=o.saveData??!!(navigator.connection&&navigator.connection.saveData);ut(),i.classList.add("eh"),o.transparent&&i.classList.add("eh-transparent"),o.poster&&(i.style.backgroundImage=`url("${o.poster}")`);const g=document.createElement("canvas");g.setAttribute("aria-hidden","true");const R=document.createElement("div");if(R.className="eh-layer",i.append(g,R),o.shade){const e=document.createElement("div");e.style.cssText="position:absolute;inset:0;pointer-events:none",e.style.background=o.shade,i.insertBefore(e,R)}const t=g.getContext("webgl2",{alpha:!0,antialias:!1,premultipliedAlpha:!0,powerPreference:"high-performance"});if(!t)return g.remove(),{destroy(){R.remove()},ok:!1};const we=e=>typeof o.assets=="string"?o.assets.replace(/\/?$/,"/")+e:o.assets[e];let w=1,b=1,V=1,_=1,l=null,B=null,E=null,y=null,F=0,z=!0,W=!0,dt=!0,U=null,fe=0;const P={},D={mena:0,ksaHi:0,ksaNight:0},q={mena:0,ksaHi:0,ksaNight:0};let ht={ksa:h.sdf.win},Te=.375,Y=!1,de=!1;const Re=t.getExtension("KHR_parallel_shader_compile");function Ae(e,a,n){const r=t.createProgram(),s=[];for(const[u,d]of[[t.VERTEX_SHADER,e],[t.FRAGMENT_SHADER,a]]){const x=t.createShader(u);t.shaderSource(x,d),t.compileShader(x),t.attachShader(r,x),s.push(x)}return n.forEach((u,d)=>t.bindAttribLocation(r,d,u)),t.linkProgram(r),{p:r,sh:s,u:null}}function ke(e){if(e.u)return!0;if(Re&&!t.getProgramParameter(e.p,Re.COMPLETION_STATUS_KHR))return!1;if(!t.getProgramParameter(e.p,t.LINK_STATUS)){const r=e.sh.map(s=>t.getShaderInfoLog(s)).join(`
`)+t.getProgramInfoLog(e.p);throw new Error("earth-hero: "+r)}const a={},n=t.getProgramParameter(e.p,t.ACTIVE_UNIFORMS);for(let r=0;r<n;r++){const s=t.getActiveUniform(e.p,r).name;a[s]=t.getUniformLocation(e.p,s)}return e.u=a,!0}let $,ae,_e,he,re,ie;function De(){$=Ae(tt,nt,["p"]),ae=Ae(at,rt,["ll","big"]),he=t.createVertexArray(),t.bindVertexArray(he),_e=t.createBuffer(),t.bindBuffer(t.ARRAY_BUFFER,_e),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.bindVertexArray(null),ie=t.getExtension("EXT_texture_filter_anisotropic");const e=t.createTexture();t.bindTexture(t.TEXTURE_2D,e),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]));const a=t.createTexture();t.bindTexture(t.TEXTURE_2D,a),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]));for(const n of["day","mena","ksa","night","ksaN"])P[n]=P[n]||e;P.sdf=P.sdf||a,U&&Ce()}const Le={premultiplyAlpha:"none",colorSpaceConversion:"none",imageOrientation:"none"};function Se(e){t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),e?(t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),ie&&t.texParameterf(t.TEXTURE_2D,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,t.getParameter(ie.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))):(t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE))}function Pe(e,a){const n=t.createTexture();return t.bindTexture(t.TEXTURE_2D,n),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.NONE),t.texImage2D(t.TEXTURE_2D,0,t.RGB8,t.RGB,t.UNSIGNED_BYTE,e),Se(a),n}const vt=e=>j.requestIdleCallback?requestIdleCallback(e,{timeout:120}):setTimeout(e,16);async function mt(e,a){const n=e.width,r=e.height,s=t.createTexture();t.bindTexture(t.TEXTURE_2D,s),t.texStorage2D(t.TEXTURE_2D,a?Math.floor(Math.log2(Math.max(n,r)))+1:1,t.RGB8,n,r);const u=Math.max(64,Math.floor(2e6/n));for(let d=0;d<r;d+=u){const x=Math.min(u,r-d),A=await createImageBitmap(e,0,d,n,x,Le);if(await new Promise(vt),!W||t.isContextLost())return A.close(),null;t.bindTexture(t.TEXTURE_2D,s),t.texSubImage2D(t.TEXTURE_2D,0,0,d,n,x,t.RGB,t.UNSIGNED_BYTE,A),A.close()}return t.bindTexture(t.TEXTURE_2D,s),Se(a),s}const oe=new Set,ve=new Set;async function xt(e){if(j.createImageBitmap&&j.fetch)try{const n=await fetch(e,{mode:"cors"});if(n.ok)return await createImageBitmap(await n.blob(),Le)}catch{}const a=new Image;return a.decoding="async",/^https?:/.test(e)&&!e.startsWith(location.origin)&&(a.crossOrigin="anonymous"),a.src=e,await a.decode(),a}async function X(e){if(oe.has(e))return;oe.add(e);const a=h[e],n={day2k:"day",day4k:"day",mena:"mena",ksaHi:"ksa",night:"night",ksaNight:"ksaN",sdf:"sdf"}[e];try{const r=await xt(we(a.file));if(!W)return;let s;try{s=r.close&&r.width*r.height>22e5?await mt(r,e!=="sdf"):Pe(r,e!=="sdf")}catch{s=Pe(r,e!=="sdf")}if(r.close&&r.close(),!s||!W)return;if(e==="day2k"&&ve.has("day4k")){t.deleteTexture(s);return}P[n]=s,ve.add(e),e in q&&(q[e]=1),e==="sdf"&&(de=!0),n==="day"&&!Y&&(Y=!0,i.style.backgroundImage="none"),f()}catch{oe.delete(e)}}function Ne(){const e=l.r*V*_;X("day2k"),(k||T)&&X("sdf"),m>0&&X("night");for(const a of["day4k","mena","ksaHi","ksaNight"]){const n=h[a];n&&(n.night&&m===0||n.heavy&&ne||e>=n.min&&gt(n.win)&&X(a))}}function gt(e){if(!e)return!0;const a=me((e[2]+e[3])/2,(e[0]+e[1])/2);return a.z>0&&a.x>-w&&a.x<2*w&&a.y>-b&&a.y<2*b}function pt(){if(typeof o.assets!="string"&&!o.assets["ksa.json"])return Promise.resolve(null);const e=we("ksa.json");return(e.startsWith("data:")?Promise.resolve(JSON.parse(decodeURIComponent(escape(atob(e.split(",")[1]))))):fetch(e).then(a=>a.json())).then(a=>(U=a,Te=255/127*a.sdfRange/a.sdfPxPerDeg,t&&$&&Ce(),Xe(),f(),a)).catch(()=>null)}let Ie;function Ce(){if(o.cities==="none")return;const e=U.cities.filter(n=>o.cities!=="major"||n[5]),a=new Float32Array(e.length*3);e.forEach((n,r)=>{a[r*3]=n[4],a[r*3+1]=n[3],a[r*3+2]=n[5]}),fe=e.length,re=t.createVertexArray(),t.bindVertexArray(re),Ie=t.createBuffer(),t.bindBuffer(t.ARRAY_BUFFER,Ie),t.bufferData(t.ARRAY_BUFFER,a,t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,12,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,1,t.FLOAT,!1,12,8),t.bindVertexArray(null)}let G=[];function Be(e){if(!U)return null;const[a,n]=String(e).split("|").map(r=>r.trim());return U.cities.find(r=>(r[0]===a||r[1].toLowerCase()===a.toLowerCase())&&(!n||r[2]===n))}function Ue(e){G.forEach(n=>n.el.remove());let a=0;G=(e||[]).map(n=>{const r=document.createElement(n.url?"a":"button");return r.className="eh-ev",n.url?r.href=n.url:r.type="button",r.innerHTML='<span class="eh-ring"></span><span class="eh-dot"></span><span class="eh-lbl"><b></b><span></span></span>',r.querySelector("b").textContent=n.title||"",n.size&&r.style.setProperty("--d",n.size+"px"),r.style.setProperty("--i",a++),r.addEventListener("click",s=>{o.onEvent&&(s.preventDefault(),o.onEvent(n))}),R.appendChild(r),{ev:n,el:r,lat:n.lat,lon:n.lon,w:0}}),Xe(),f()}function Xe(){for(const e of G){const a=e.ev.city!=null&&e.ev.lat==null?Be(e.ev.city):null;a&&(e.lat=a[3],e.lon=a[4]);const n=e.ev.place||(a?a[0]:e.ev.city||""),r=ct(e.ev.date),s=e.ev.sub!=null?e.ev.sub:[n,r].filter(Boolean).join(" · ");e.el.querySelector(".eh-lbl span").textContent=s,e.el.setAttribute("aria-label",e.ev.label||[e.ev.title,e.ev.sub!=null?e.ev.sub:n,r].filter(Boolean).join("، ")),e.w=0}}function yt(){const e=[],a=[];for(const n of G){const r=n.lat==null?null:me(n.lat,n.lon);if(!r||!(r.z>.08&&r.x>-20&&r.x<w+20&&r.y>-20&&r.y<b+20)){n.el.dataset.hidden="";continue}delete n.el.dataset.hidden,n.el.style.transform=`translate3d(${r.x.toFixed(1)}px,${r.y.toFixed(1)}px,0)`,e.push({x0:r.x-9,x1:r.x+9,y0:r.y-9,y1:r.y+9}),a.push([n,r])}a.sort((n,r)=>(r[0].el.dataset.sel!=null)-(n[0].el.dataset.sel!=null));for(const[n,r]of a){if(!o.labels&&n.el.dataset.sel==null){n.el.dataset.nolabel="";continue}if(!n.w){const I=n.el.querySelector(".eh-lbl");n.w=I.offsetWidth,n.h=I.offsetHeight}const s=r.y-10,u=s+n.h,d=I=>Math.abs(I.x0+9-r.x)<.01&&Math.abs(I.y0+9-r.y)<.01,x=(I,et)=>I>4&&et<w-4&&!e.some(ee=>!d(ee)&&I<ee.x1&&et>ee.x0&&s<ee.y1&&u>ee.y0),A=[r.x-14-n.w,r.x-14],pe=[r.x+14,r.x+14+n.w],ce=x(...A)?A:x(...pe)?pe:null;if(!ce){n.el.dataset.nolabel="";continue}delete n.el.dataset.nolabel,ce===pe?n.el.dataset.side="r":delete n.el.dataset.side,e.push({x0:ce[0],x1:ce[1],y0:s,y1:u})}}function me(e,a){const n=Ee(l.lat,l.lon),r=e*M,s=a*M,u=[Math.cos(r)*Math.cos(s),Math.cos(r)*Math.sin(s),Math.sin(r)],d=x=>x[0]*u[0]+x[1]*u[1]+x[2]*u[2];return{x:l.cx+l.r*d(n.e),y:l.cy-l.r*d(n.n),z:d(n.c)}}function N(e){return(typeof e=="function"?e:H[e]||H.header)(w,b)}function O(e,a,n){const r=Object.assign({},l);if(S||!a){l=Object.assign({},e),E=null,f();return}E={from:r,to:e,t0:performance.now(),ms:a,curve:n||ot},f()}function bt(e){let a=!1;if(E){const n=C((e-E.t0)/E.ms,0,1),r=E.curve(n),s=E.from,u=E.to;l={lat:s.lat+(u.lat-s.lat)*r,lon:s.lon+st(s.lon,u.lon)*r,r:Math.exp(Math.log(s.r)+(Math.log(u.r)-Math.log(s.r))*r),cx:s.cx+(u.cx-s.cx)*r,cy:s.cy+(u.cy-s.cy)*r},n>=1?(E=null,R.classList.remove("eh-wait")):a=!0}y&&(l.lon+=y.vx,l.lat=C(l.lat+y.vy,-85,85),y.vx*=.92,y.vy*=.92,Math.abs(y.vx)+Math.abs(y.vy)<.002?y=null:a=!0);for(const n in D)D[n]!==q[n]&&(D[n]=Math.min(q[n],D[n]+(S?1:.06)),a=!0);return a}function J(){const e=i.getBoundingClientRect(),a=Math.max(1,Math.round(e.width)),n=Math.max(1,Math.round(e.height));V=Math.min(j.devicePixelRatio||1,o.maxDpr);const r=a!==w||n!==b;if(w=a,b=n,g.width=Math.round(w*V*_),g.height=Math.round(b*V*_),r&&l){const s=N(B||v);l=Object.assign(s,{lat:l.lat,lon:l.lon})}dt=!0,f()}let Z=0,xe=0;function Et(e){if(F=0,!W||!z)return;const a=bt(e);if(a&&xe?(Z=e-xe>26?Z+1:Math.max(0,Z-1),Z>8&&_>.6&&(_=Math.max(.6,_-.1),Z=0,J())):!a&&_<1&&(_=1,J()),xe=a?e:0,Y&&ke($)&&ke(ae))Mt();else if(Y){f();return}yt(),Ne(),a&&f()}function Mt(){const e=V*_,a=Ee(l.lat,l.lon);t.viewport(0,0,g.width,g.height),t.clearColor(0,0,0,o.transparent?0:1),t.clear(t.COLOR_BUFFER_BIT),t.useProgram($.p);const n=$.u;t.uniform2f(n.uC,l.cx*e,(b-l.cy)*e),t.uniform1f(n.uR,l.r*e),t.uniformMatrix3fv(n.uM,!1,[...a.e,...a.n,...a.c]),[["uDay","day"],["uMena","mena"],["uKsa","ksa"],["uNight","night"],["uKsaN","ksaN"],["uSdf","sdf"]].forEach(([u,d],x)=>{t.activeTexture(t.TEXTURE0+x),t.bindTexture(t.TEXTURE_2D,P[d]),t.uniform1i(n[u],x)}),t.uniform4fv(n.uMenaW,(h.mena||ye.mena).win),t.uniform4fv(n.uKsaW,ht.ksa),t.uniform3f(n.uMix,D.mena,D.ksaHi,D.ksaNight),t.uniform3fv(n.uSun,lt(Date.now())),t.uniform1i(n.uMode,m);const s=m===2?[1,.86,.6,.55]:[1,1,1,.8];if(t.uniform4f(n.uBorder,s[0],s[1],s[2],k?s[3]:0),t.uniform1f(n.uHi,de?T:0),t.uniform1f(n.uSdfK,Te),t.uniform1f(n.uLineW,1.3*e),t.uniform1f(n.uStars,o.stars?1:0),t.uniform1f(n.uAlpha,o.transparent?0:1),t.bindVertexArray(he),t.drawArrays(t.TRIANGLE_STRIP,0,4),re&&fe){t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.useProgram(ae.p);const u=ae.u;t.uniformMatrix3fv(u.uMt,!0,[...a.e,...a.n,...a.c]),t.uniform2f(u.uC,l.cx*e,(b-l.cy)*e),t.uniform2f(u.uRes,g.width,g.height),t.uniform1f(u.uR,l.r*e),t.uniform1f(u.uDpr,e),t.uniform1f(u.uOn,C((l.r-500)/700,0,1)*(m===2?.6:1)),t.bindVertexArray(re),t.drawArrays(t.POINTS,0,fe),t.disable(t.BLEND)}t.bindVertexArray(null)}function f(){!F&&W&&z&&(F=requestAnimationFrame(Et))}let c=null,Q=0,se=0,Oe=0,Fe=0;function ze(e){if(!l||!Number.isFinite(e)||e<=0)return;const a=.25*Math.min(w,b),n=12*Math.max(w,b);l.r=C(l.r*e,a,n)}function We(e,a=240){if(!l||!Number.isFinite(e)||e<=0)return;const n=.25*Math.min(w,b),r=12*Math.max(w,b),s=C(l.r*e,n,r);O({lat:l.lat,lon:l.lon,r:s,cx:l.cx,cy:l.cy},a,te)}function wt(e){e.pointerType!=="touch"&&(!o.drag||e.button>0||(E=null,y=null,c={x:e.clientX,y:e.clientY,t:performance.now(),vx:0,vy:0,id:e.pointerId,moved:!1,touch:!1}))}function Tt(e){if(e.pointerType==="touch"||!c||c.touch||e.pointerId!==c.id)return;const a=e.clientX-c.x,n=e.clientY-c.y;if(!c.moved){if(Math.hypot(a,n)<4)return;c.moved=!0;try{g.setPointerCapture(e.pointerId)}catch{}}const r=1/M/l.r,s=-a*r/Math.max(Math.cos(l.lat*M),.3),u=n*r;l.lon+=s,l.lat=C(l.lat+u,-85,85),c.vx=s,c.vy=u,c.x=e.clientX,c.y=e.clientY,f()}function Ye(){if(c&&c.moved&&o.home){y=null,O(N(B||v),1100,te),c=null;return}c&&c.moved&&!S&&(y={vx:c.vx,vy:c.vy}),c=null,f()}function Ge(e){e&&e.pointerType==="touch"||Ye()}function Ke(e){return!e||e.length<2?0:Math.hypot(e[1].clientX-e[0].clientX,e[1].clientY-e[0].clientY)}function je(e){if(!e.touches||!l)return;if(e.touches.length>=2){o.wheel&&(e.preventDefault(),c=null,E=null,y=null,se=0,Q=Ke(e.touches));return}if(!o.drag||e.touches.length!==1||e.target&&e.target.closest&&e.target.closest(".eh-ev"))return;const a=e.touches[0],n=performance.now();if(o.wheel&&n-se<280&&Math.hypot(a.clientX-Oe,a.clientY-Fe)<28){e.preventDefault(),se=0,c=null,E=null,y=null,We(1.5,240);return}se=n,Oe=a.clientX,Fe=a.clientY,E=null,y=null,c={x:a.clientX,y:a.clientY,t:n,vx:0,vy:0,moved:!1,touch:!0}}function He(e){if(!e.touches||!l)return;const a=getComputedStyle(g).touchAction==="none";if(e.touches.length>=2){if(!o.wheel)return;e.preventDefault(),c=null,E=null,y=null;const A=Ke(e.touches);Q>0&&A>0&&(ze(A/Q),f()),Q=A;return}if(!c||!c.touch||e.touches.length!==1)return;const n=e.touches[0],r=n.clientX-c.x,s=n.clientY-c.y;if(!c.moved){if(Math.hypot(r,s)<4)return;if(!a&&Math.abs(s)>Math.abs(r)){c=null;return}c.moved=!0}e.preventDefault();const u=1/M/l.r,d=-r*u/Math.max(Math.cos(l.lat*M),.3),x=s*u;l.lon+=d,l.lat=C(l.lat+x,-85,85),c.vx=d,c.vy=x,c.x=n.clientX,c.y=n.clientY,f()}function le(e){if((!e.touches||e.touches.length<2)&&(Q=0),!e.touches||e.touches.length===0)c&&c.touch&&Ye();else if(e.touches.length===1&&o.drag&&!c){const a=e.touches[0];c={x:a.clientX,y:a.clientY,t:performance.now(),vx:0,vy:0,moved:!1,touch:!0}}}function K(e){o.wheel&&e.preventDefault()}function Ve(e){if(!o.wheel||!l)return;const a=i.getBoundingClientRect(),n=e.clientX-a.left,r=e.clientY-a.top;if(n<0||r<0||n>w||r>b)return;const s=Math.max(l.r*1.35,195);if(Math.hypot(n-l.cx,r-l.cy)>s)return;e.preventDefault(),E=null,y=null;const u=Math.exp(-e.deltaY*.0018);ze(u),f()}const qe=i.parentElement||i;g.addEventListener("pointerdown",wt),g.addEventListener("pointermove",Tt),g.addEventListener("pointerup",Ge),g.addEventListener("pointercancel",Ge),qe.addEventListener("wheel",Ve,{passive:!1}),i.addEventListener("touchstart",je,{passive:!1}),i.addEventListener("touchmove",He,{passive:!1}),i.addEventListener("touchend",le),i.addEventListener("touchcancel",le),i.addEventListener("gesturestart",K,{passive:!1}),i.addEventListener("gesturechange",K,{passive:!1}),i.addEventListener("gestureend",K,{passive:!1});const $e=new ResizeObserver(J);$e.observe(i);const Je=new IntersectionObserver(e=>{z=e[0].isIntersecting,z&&f()});Je.observe(i);const Ze=()=>{z=!document.hidden,z&&f()};document.addEventListener("visibilitychange",Ze),g.addEventListener("webglcontextlost",e=>{e.preventDefault(),cancelAnimationFrame(F),F=0}),g.addEventListener("webglcontextrestored",()=>{for(const e in P)delete P[e];for(const e in D)D[e]=0,q[e]=0;Y=!1,de=!1,oe.clear(),ve.clear(),De(),f()});const Qe=()=>{G.forEach(e=>{e.w=0}),f()};document.fonts&&document.fonts.addEventListener("loadingdone",Qe);const Rt=setInterval(()=>{m===1&&f()},6e4);De(),J();const L=N(v),ge=o.intro==="subtle";if(l=!o.intro||S||v==="globe"?L:ge?Object.assign({},L,{lon:L.lon-12,r:L.r*.93}):Object.assign(H.globe(w,b),{lon:L.lon-35}),o.pulse||R.classList.add("eh-nopulse"),l!==L&&R.classList.add("eh-wait"),ge&&l!==L&&i.classList.add("eh-fade"),X("day2k"),pt(),Ue(o.events),l!==L&&ge){const e=()=>{if(!Y)return setTimeout(e,50);i.classList.remove("eh-fade"),O(N(B||v),1700,te)};e()}else l!==L&&setTimeout(()=>O(N(v),2600),350);return f(),{ok:!0,go(e,a=1800){if(H[e]){B=e,O(N(e),a);return}const n=Be(e);n&&(B=(r,s)=>({lat:n[3],lon:n[4],r:4*Math.max(r,s),cx:r/2,cy:s/2}),O(N(B),a))},setEvents:Ue,fly(e,a=1400){B=e,O(N(e),a,te)},select(e){for(const a of G)e!=null&&a.ev.id===e?a.el.dataset.sel="":delete a.el.dataset.sel;e!=null?R.dataset.sel="":delete R.dataset.sel,f()},setMode(e){p=e,m={day:0,live:1,night:2}[e]??0,Ne(),f()},setHighlight(e){T=Number(e)||0,T&&X("sdf"),f()},setBorder(e){k=!!e,k&&X("sdf"),f()},resize:J,zoomBy:We,getRadius:()=>l?l.r:0,project:(e,a)=>me(e,a),cities:()=>U?U.cities.map(e=>({name:e[0],en:e[1],region:e[2],lat:e[3],lon:e[4],major:!!e[5]})):[],destroy(){W=!1,cancelAnimationFrame(F),clearInterval(Rt),$e.disconnect(),Je.disconnect(),qe.removeEventListener("wheel",Ve),i.removeEventListener("touchstart",je),i.removeEventListener("touchmove",He),i.removeEventListener("touchend",le),i.removeEventListener("touchcancel",le),i.removeEventListener("gesturestart",K),i.removeEventListener("gesturechange",K),i.removeEventListener("gestureend",K),document.removeEventListener("visibilitychange",Ze),document.fonts&&document.fonts.removeEventListener("loadingdone",Qe);const e=t.getExtension("WEBGL_lose_context");e&&e.loseContext(),g.remove(),R.remove(),i.classList.remove("eh","eh-transparent")}}}j.EarthHero={create:ft,views:H,tilted:be}})(typeof window<"u"?window:this);
