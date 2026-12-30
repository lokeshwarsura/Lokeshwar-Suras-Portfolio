import * as T from 'three';import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,sm=x=>x*x*(3-2*x),V=(x,y,z)=>new T.Vector3(x,y,z);
const root=document.documentElement,secs=$$('main>section'),N=secs.length,still=matchMedia('(prefers-reduced-motion:reduce)').matches,flat=()=>root.classList.contains('nogl');
$('#copy').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText('lokeshwarsura@gmail.com');b.textContent='Address copied'}catch{const r=document.createRange();r.selectNodeContents($('#mail'));getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='Selected, press Ctrl+C'}setTimeout(()=>b.textContent='Copy address',2500)};
/* ---------- scrolling: one stop at a time, capped speed, settles on a stop ---------- */
// shortH is the screen height with a phone's address bar showing, tallH with it hidden: words and 3D are both placed by shortH, and the canvas is always tallH tall, so nothing moves when the bar comes or goes; spread() then hands each stop the room a hidden bar gives back
const gauge=u=>{const e=document.createElement('i');e.style.cssText=`position:fixed;top:0;left:0;width:0;height:100vh;height:${u};visibility:hidden;pointer-events:none`;document.body.append(e);const f=()=>e.offsetHeight||innerHeight;f.e=e;return f},svh=gauge('100svh'),lvh=gauge('100lvh'),dvh=gauge('100dvh');let shortH=svh(),tallH=Math.max(shortH,lvh());addEventListener('resize',()=>{shortH=svh();tallH=Math.max(shortH,lvh())});
const HOLD=.42,holdOf=e=>Math.max(1,e===secs[N-1]?e.offsetHeight-innerHeight:e.offsetHeight*HOLD);
let vel=0,soft=.2,park=0,looped=false,cur=0,aim=null,glide=0,trip=null,last=0,posY=scrollY,rest0=0,jumped=0,dirty=1;let maxS=0;const maxY=()=>maxS,stopY=i=>secs[i].offsetTop+(i?holdOf(secs[i])*.3:0);
function step(n){const dt=cl((n-last)/1000,.001,.04);last=n;if(!trip&&aim==null){vel=0;return false}
 if(trip){const f=cl((n-trip.t)/trip.d),e=f<.5?8*f**4:1-(-2*f+2)**4/2,o=posY;posY=mix(trip.a,trip.b,e);vel=(posY-o)/dt;if(f>=1){trip=null;vel=0}}
 else{const w=2/soft,x=w*dt,e=1/(1+x+.48*x*x+.235*x*x*x),top=innerHeight*(park?1.15:1.7)*soft,ch=cl(posY-aim,-top,top),to=posY-ch,k=(vel+w*ch)*dt;vel=(vel-w*k)*e;posY=to+(ch+k)*e;if(Math.abs(aim-posY)<.5&&Math.abs(vel)<6){posY=aim;aim=null;vel=0;park=0}}
 scrollTo(0,posY);ui();return !!(trip||aim!=null)}
const pump=n=>{glide=step(n)?requestAnimationFrame(pump):0},run=()=>{if(!glide&&!looped){glide=1;last=performance.now();requestAnimationFrame(pump)}};
const settle=dir=>{if(trip||still||flat())return;const y=aim??scrollY,w=where(y);if(!(w.k>0&&w.k<1))return;const on=dir>0?w.k>.12:dir<0?w.k>.88:w.k>.5;if(aim==null){posY=scrollY;vel=0}aim=on?stopY(w.i+1):secs[w.i].offsetTop+box0[w.i][2]*.9;park=Math.sign(aim-posY);soft=.34;run()};
// wait for the reader's own rhythm to end before settling, so the page never pulls against the wheel
let beat=150,lastN=0;const nudge=d=>{const n0=performance.now(),gap=n0-lastN;lastN=n0;beat=gap>600?200:Math.max(gap,beat*.8);clearTimeout(rest0);rest0=setTimeout(settle,cl(beat*1.7,170,460),Math.sign(d));if(trip){trip=null;aim=null}if(aim==null){posY=scrollY;aim=posY;park=0}
 if(park&&Math.sign(d)==park&&Math.abs(aim-posY)>innerHeight*.12)return;if(park&&Math.sign(d)!=park)aim=posY;park=0;soft=.27;aim=cl(aim+d,Math.max(0,posY-innerHeight*.75),Math.min(maxY(),posY+innerHeight*.75));run()};
const from=()=>trip&&trip.i!=null?trip.i:cur;
const go=i=>{clearTimeout(rest0);i=cl(i,0,N-1);const b=stopY(i);aim=null;if(still||flat())return scrollTo(0,flat()?secs[i].offsetTop-70:b);if(Math.abs(b-scrollY)>innerHeight*5.2){trip=null;root.classList.add('jump');setTimeout(()=>{posY=b;scrollTo(0,b);jumped=1;dirty=1;setTimeout(()=>root.classList.remove('jump'),140)},300)}else{trip={i,a:scrollY,b,t:performance.now(),d:1500*Math.max(1,Math.abs(b-scrollY)/innerHeight/2.6)};run()}};
addEventListener('wheel',e=>{if(still||e.ctrlKey||flat()||e.target.closest('#stops ol'))return;const q=e.target.closest('.panel');if(q&&q.scrollHeight>q.clientHeight+2)return;e.preventDefault();const u=e.deltaMode==1?33:e.deltaMode==2?300:1;nudge(cl(e.deltaY*u,-130,130)*1.15)},{passive:false});
for(const k of['pointerdown','touchstart'])addEventListener(k,e=>{if(!e.target.closest?.('a,button,summary')){aim=trip=null;clearTimeout(rest0)}},{passive:true});
const menu=$('#stops');
addEventListener('keydown',e=>{if(e.key=='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus();return}if(e.ctrlKey||e.metaKey||e.altKey||still||flat()||menu.open)return;const ctl=e.target.closest?.('a,button,summary'),k=e.key;if(k=='ArrowRight'||k=='PageDown'||(k==' '&&!ctl&&!e.shiftKey))go(from()+1);else if(k=='ArrowLeft'||k=='PageUp'||(k==' '&&!ctl))go(from()-1);else if(k=='ArrowDown')nudge(90);else if(k=='ArrowUp')nudge(-90);else return;e.preventDefault()});
addEventListener('click',e=>{if(!menu.contains(e.target)||e.target.closest('#stops a'))menu.open=false;const a=e.target.closest('a[href^="#"]');if(!a)return;const i=secs.findIndex(s=>'#'+s.id==a.getAttribute('href'));if(i<0)return;e.preventDefault();go(i);secs[i].tabIndex=-1;secs[i].focus({preventScroll:true})});
$('#prev').onclick=()=>go(from()-1);$('#next').onclick=()=>go(from()+1);
let box0=[],PH=[],PR=[];const measure=()=>{dirty=1;box0=secs.map(e=>[e.offsetTop,e.offsetHeight,holdOf(e)]);maxS=root.scrollHeight-innerHeight;PH=secs.map(e=>e.firstElementChild.offsetHeight);PR=secs.map(e=>{const r=e.firstElementChild.getBoundingClientRect();return r.right})};
function where(y=trip||aim!=null?posY:scrollY){let i=N-1;while(i>0&&box0[i][0]>y+.5)i--;const[top,h,hold]=box0[i],d=y-top;return{i,p:cl(d/hold),k:i==N-1?0:cl((d-hold)/(h-hold))}}
const cards=secs.map(e=>e.firstElementChild),seen=[];
function ui(){root.classList.toggle('pin',!still&&!flat());root.classList.toggle('away',scrollY>innerHeight*.3);const w=where(),n=w.k>.5?w.i+1:w.i;if(n!=cur||!ui.on){ui.on=1;cur=n;$('#now').textContent=secs[n].dataset.name;$('#prev').disabled=n==0;$('#next').disabled=n==N-1;$$('#stops a').forEach((a,i)=>i==n?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}
 if(flat()||still)cards.forEach((c,n)=>{c.style.opacity=c.style.visibility='';seen[n]=null});else cards.forEach((c,n)=>{const o=n==w.i?1-cl(w.k/.2):n==w.i+1?cl((w.k-.74)/.24):0,v=+o.toFixed(3);if(seen[n]!==v){seen[n]=v;c.style.opacity=v;c.style.visibility=v?'visible':'hidden'}});
 const st=secs[w.i].querySelectorAll('.steps li'),nn=Math.floor(w.p*st.length*.999);if(ui.a!==w.i||ui.b!==nn){ui.a=w.i;ui.b=nn;st.forEach((l,i)=>l.classList.toggle('on',i<=nn))}
 $('#bar').style.transform=`scaleX(${(w.i+w.k)/(N-1)})`;dirty=1}
// a stop takes the free room at once while its words are invisible; words you can see hold still until the page rests, then glide there once with the 3D
let liveH=dvh();new ResizeObserver(()=>{liveH=dvh();dirty=1}).observe(dvh.e);const spare=secs.map(()=>0),spareG=secs.map(()=>0),spareV=secs.map(()=>0);
function spread(dt){const to=innerWidth/shortH<=1.05&&!flat()?cl(liveH-shortH,0,tallH-shortH):0;let on=false;secs.forEach((e,i)=>{const was=spare[i],d=to-was;if(d){const seenNow=seen[i]!==0;if(!seenNow||still){spare[i]=to;spareV[i]=0}else if(moving())spareV[i]=0;else{const w=10,e=Math.exp(-w*dt),k=(spareV[i]-w*d)*dt;spareV[i]=(spareV[i]-w*k)*e;spare[i]=to+(k-d)*e;if(Math.abs(to-spare[i])<.4){spare[i]=to;spareV[i]=0}spareG[i]+=spare[i]-was}if(spare[i]!==was){on=true;cards[i].style.translate=spare[i]?`0 ${spare[i].toFixed(1)}px`:''}}
 const g=spare[i]-spareG[i];if(g){on=true;spareG[i]=still||Math.abs(i-cur)>1||Math.abs(g)<.3?spare[i]:spareG[i]+g*(1-Math.exp(-dt*10))}});return on}
const hint=e=>e.classList.toggle('cut',e.scrollHeight-e.clientHeight-e.scrollTop>3);$$('.panel').forEach(e=>e.addEventListener('scroll',()=>hint(e),{passive:true}));// on upright screens every project gets the same height, so its screen, title and buttons never change place; --s is the room left to share out
const pj=$$('.pj'),even=on=>{for(const e of pj){e.style.height='';e.style.removeProperty('--s')}if(!on)return;const n=pj.map(e=>Math.ceil(e.getBoundingClientRect().height)),top=Math.max(...n);pj.forEach((e,i)=>{e.style.setProperty('--s',top-n[i]+'px');e.style.height=top+'px'})};
const fit=()=>{const tall=innerWidth/shortH<=1.05;even(tall&&!flat());$$('.panel').forEach(hint);$$('.panel').forEach(e=>e.style.marginBottom=flat()?'0':-(e.closest('#start')?e.offsetHeight+(still?0:innerHeight*.6):tall?e.offsetHeight:e.offsetHeight/2)+'px');measure()};
new ResizeObserver(()=>{fit();ui()}).observe($('main'));$$('.panel').forEach(e=>new ResizeObserver(fit).observe(e));fit();ui();document.fonts?.ready.then(fit);addEventListener('scroll',()=>{if(!trip&&aim==null)ui()},{passive:true});
// after a finger swipe, a scrollbar drag, a reload or a rotated phone, finish on a stop and never between two
{let touch=0,lastY=scrollY,dir=0,t=0,w0=innerWidth;const rest=()=>{clearTimeout(t);if(touch||trip||aim!=null||drag0())return;settle(dir);dir=0},later=ms=>{clearTimeout(t);t=setTimeout(rest,ms)},native='onscrollend'in window;
addEventListener('scroll',()=>{const y=scrollY;if(!trip&&aim==null&&Math.abs(y-lastY)>.5){dir=Math.sign(y-lastY);if(!native)later(160)}lastY=y},{passive:true});if(native)addEventListener('scrollend',()=>later(30));
addEventListener('touchstart',()=>{touch=1;clearTimeout(t)},{passive:true});for(const k of['touchend','touchcancel'])addEventListener(k,e=>{touch=e.touches.length;if(!touch)later(native?220:160)},{passive:true});
let h0=shortH;addEventListener('resize',()=>{const big=innerWidth!=w0||Math.abs(shortH-h0)>h0*.2;if(!big)return;w0=innerWidth;h0=shortH;dir=0;const i=cur;if(!i&&scrollY<innerHeight*.3)return;aim=trip=null;requestAnimationFrame(()=>requestAnimationFrame(()=>{fit();if(flat()||still)return scrollTo(0,secs[i].offsetTop);posY=stopY(i);scrollTo(0,posY);jumped=1;ui()}))});addEventListener('load',()=>{dir=0;later(500)})}
function drag0(){return root.classList.contains('jump')}
// true while the page is moving for any reason, a finger included; background work waits for it to end
let finger=0,movedAt=-1e3;const moving=()=>!!(trip||aim!=null||finger||performance.now()-movedAt<160);
addEventListener('scroll',()=>{movedAt=performance.now()},{passive:true});for(const k of['touchstart','touchmove'])addEventListener(k,()=>{finger=1},{passive:true});for(const k of['touchend','touchcancel'])addEventListener(k,e=>{if(!e.touches.length)finger=0},{passive:true});
// start downloading the pictures of the opening straight away, while the studio is being built
let lowres=Math.min(innerWidth,innerHeight)<560;const files={},file=n=>files[n]??=fetch(`img/${lowres?'small/':''}${n}.webp?v=${IMGV[n]}`).then(r=>r.blob()).catch(e=>{delete files[n];throw e});if(!flat())for(const n of['pit1','cargo1','biz2','loan1','work1'])file(n).catch(()=>{});
/* ---------- the studio ---------- */
try{await start()}catch(e){console.error(e);root.classList.add('nogl');fit();ui()}
// hand the page back to the browser between steps, so it stays responsive while the studio is built
function rest(){return new Promise(r=>{const c=new MessageChannel;c.port1.onmessage=()=>r();c.port2.postMessage(0)})}
async function start(){
 await new Promise(r=>requestAnimationFrame(()=>setTimeout(r)));
 const cv=$('#gl'),R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:false,stencil:false,powerPreference:'high-performance'}),coarse=matchMedia('(pointer:coarse)').matches,tiny=Math.min(innerWidth,innerHeight)<560;
 let dpr=tiny?2:Math.min(devicePixelRatio,coarse?2:1.5);R.toneMapping=T.NeutralToneMapping;R.debug.checkShaderErrors=false;cv.addEventListener('webglcontextlost',()=>{root.classList.add('nogl');fit();ui()});
 await rest();
 const S=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.4,140),WALL=new T.Color('#e3e7ea'),FLOOR=new T.Color('#d3d9dd');S.background=WALL;
 // softboxes, seen only as reflections in the metal
 const ahead=async(s,type)=>{const rt=new T.WebGLRenderTarget(4,4,{type});R.setRenderTarget(rt);const w=R.compileAsync(s,cam);R.setRenderTarget(null);await w;rt.dispose()};
 // its programs compile in the background while everything else is put together
 let light;{const e=new T.Scene();e.add(new T.Mesh(new T.SphereGeometry(50,32,16),new T.MeshBasicMaterial({color:'#b9c0c5',side:T.BackSide})));for(const[i,w,h,p]of[[7,30,14,[0,28,4]],[5,8,20,[-26,8,10]],[3,6,18,[26,8,-6]],[.05,20,6,[6,2,30]]]){const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(i,i,i),side:T.DoubleSide}));m.position.set(...p);m.lookAt(0,0,0);e.add(m)}const ready=ahead(e,T.HalfFloatType);light=async()=>{await ready;S.environment=new T.PMREMGenerator(R).fromScene(e,.012,.1,100).texture;S.environmentIntensity=.75}}
 await rest();
 const key=new T.DirectionalLight('#fff',1.6);key.position.set(-9,11,7);S.add(key);
 const metal=(c,r)=>new T.MeshStandardMaterial({color:c,metalness:1,roughness:r}),alu=metal('#c3c8cd',.3),dark=new T.MeshStandardMaterial({color:'#0c0d0f',roughness:.25});
 // seamless floor that melts into the wall
 const fm=new T.ShaderMaterial({uniforms:{a:{value:FLOOR},b:{value:WALL},c:{value:V(0,0,0)}},vertexShader:'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',fragmentShader:`uniform vec3 a,b,c;varying vec3 w;void main(){float d=length(w-c);vec3 k=mix(a,b,smoothstep(7.,26.,d));k+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5)-.5)/255.;gl_FragColor=vec4(k,1.);\n#include <colorspace_fragment>\n}`});
 const fl=new T.Mesh(new T.PlaneGeometry(400,200),fm);fl.rotation.x=-Math.PI/2;fl.position.y=-.002;fl.renderOrder=-5;fl.frustumCulled=false;S.add(fl);
 await rest();
 // soft shadows are worked out once, from many light positions, then reused as a picture
 const jobs=[],shMat=tx=>new T.ShaderMaterial({blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,depthWrite:false,uniforms:{t:{value:tx},o:{value:1}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D t;uniform float o;varying vec2 v;void main(){vec2 e=smoothstep(vec2(0.),vec2(.12),v)*smoothstep(vec2(0.),vec2(.12),1.-v);gl_FragColor=vec4(.07,.1,.13,texture2D(t,v).r*o*e.x*e.y);}'});
 const bake=(make,size,cx=0,cz=0)=>{const s=new T.Scene(),g=make();s.add(g);g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.material=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false})}});const f=new T.Mesh(new T.PlaneGeometry(size,size),new T.ShadowMaterial({opacity:1}));f.rotation.x=-Math.PI/2;f.position.set(cx,0,cz);f.receiveShadow=true;const L=new T.DirectionalLight('#fff',1);L.castShadow=true;L.shadow.mapSize.set(1024,1024);L.shadow.bias=-.002;Object.assign(L.shadow.camera,{left:-size/2,right:size/2,top:size/2,bottom:-size/2,near:.1,far:60});L.target.position.set(cx,0,cz);s.add(f,L,L.target);
  const c=new T.OrthographicCamera(-size/2,size/2,size/2,-size/2,.1,60);c.position.set(cx,30,cz);c.up.set(0,0,-1);c.lookAt(cx,0,cz);const px=coarse?384:640,one=new T.WebGLRenderTarget(px,px),sum=new T.WebGLRenderTarget(px,px,{type:T.HalfFloatType,generateMipmaps:false});
  const q=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:{t:{value:one.texture},w:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D t;uniform float w;varying vec2 v;void main(){gl_FragColor=vec4(texture2D(t,v).a*w);}',blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneFactor,depthTest:false})),qs=new T.Scene();qs.add(q);const qc=new T.Camera();
  const shp=shMat(sum.texture);const hal=(i,b)=>{let f=1,r=0;while(i){f/=b;r+=f*(i%b);i=i/b|0}return r},A=coarse?24:40,B=coarse?32:56;let i=0;jobs.push(()=>{const ac=R.autoClear;R.setClearColor(0,0);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;if(!i){R.setRenderTarget(sum);R.clear()}
  for(const stop=Math.min(A+B,i+(coarse?1:3));i<stop;i++){const a=hal(i+1,2)*6.283,r=Math.sqrt(hal(i+1,3));const d=i<A?V(-9+Math.cos(a)*r*3,11,3.2+Math.sin(a)*r*3):V(Math.cos(a)*r,Math.sqrt(1-r*r*.96),Math.sin(a)*r);d.setLength(22);L.position.set(cx+d.x,d.y,cz+d.z);R.setRenderTarget(one);R.autoClear=true;R.clear();R.render(s,c);q.material.uniforms.w.value=i<A?.34/A:.5/B;R.setRenderTarget(sum);R.autoClear=false;R.render(qs,qc);R.autoClear=true}
  R.setRenderTarget(null);R.shadowMap.enabled=false;R.autoClear=ac;if(i<A+B)return false;one.dispose();dirty=1;return true});
  const p=new T.Mesh(new T.PlaneGeometry(size,size),shp);p.rotation.x=-Math.PI/2;p.position.set(cx,.004,cz);p.renderOrder=-3;return p};
 const shade=(p,x,z)=>{const m=new T.Mesh(p.geometry,p.material);m.rotation.copy(p.rotation);m.position.copy(p.position);m.position.x+=x;m.position.z+=z;m.renderOrder=-3;S.add(m);return m};
 await rest();
 // screens
 const blank=new T.DataTexture(new Uint8Array([20,24,28,255]),1,1);blank.needsUpdate=true;const tx={};/* upload one picture per frame, never in the middle of a glide */let line=Promise.resolve();const quiet=()=>fr?(line=line.then(async()=>{const end=performance.now()+(tiny?60:350);do{await new Promise(r=>setTimeout(r,12))}while(fr&&moving()&&performance.now()<end)})):0;
 const tex=n=>tx[n]??=(async()=>{const bm=await createImageBitmap(await file(n),{imageOrientation:'flipY'}),t=new T.Texture(bm);t.flipY=false;t.needsUpdate=true;await quiet();t.anisotropy=Math.min(coarse?4:8,R.capabilities.getMaxAnisotropy());t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;R.initTexture(t);dirty=1;return t})();
 const SV='varying vec2 v;varying vec3 n,e;void main(){v=uv;vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;e=-p.xyz;gl_Position=projectionMatrix*p;}';
 const smat=()=>new T.ShaderMaterial({uniforms:{a:{value:blank},b:{value:blank},m:{value:0},on:{value:0}},vertexShader:SV,fragmentShader:`uniform sampler2D a,b;uniform float m,on;varying vec2 v;varying vec3 n,e;void main(){float w=smoothstep(0.,.18,m*1.18-v.x);vec3 c=mix(texture2D(a,v).rgb,texture2D(b,v).rgb,w)*mix(.0,.985,on);float f=pow(1.-abs(dot(normalize(n),normalize(e))),3.);float g=smoothstep(.0,.9,v.y*.7+v.x*.5-.35)*.035;gl_FragColor=vec4(c+g+f*.25,1.);}`});
 const geo={};const RB=(w,h,d,r,s=5)=>geo[[w,h,d,r]]??=new RoundedBoxGeometry(w,h,d,s,r);const PL=(w,h)=>geo[w+'p'+h]??=new T.PlaneGeometry(w,h);
 const H=3.3,W=H*1.6,YAW=-.36,units=[];
 function unit(names,x,z,{h=H,w=h*1.6,yaw=YAW,stop,sh=true}={}){const g=new T.Group(),m=smat(),b=new T.Mesh(RB(w+.1,h+.1,.11,.05),alu),bz=new T.Mesh(PL(w+.045,h+.045),dark),s=new T.Mesh(PL(w,h),m);bz.position.z=.0558;s.position.z=.058;g.add(b,bz,s);g.position.set(x,h/2+.05,z);g.rotation.y=yaw;S.add(g);
  // a faint blurred reflection in the floor
  const rm=new T.ShaderMaterial({depthTest:false,blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,depthWrite:false,uniforms:{a:m.uniforms.a,on:m.uniforms.on},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D a;uniform float on;varying vec2 v;void main(){float k=1.-v.y;gl_FragColor=vec4(texture2D(a,vec2(v.x,k),5.).rgb,on*.16*pow(1.-k,2.5)*smoothstep(0.,.03,v.x)*smoothstep(1.,.97,v.x));}'}),r=new T.Mesh(PL(w,h),rm);r.position.set(0,-h-.09,.058);r.renderOrder=-4;g.add(r);g.userData.r=r;
  const sd=sh?[shade(slabShadow,x,z),shade(faceShadow,x,z)]:null;const U={sd,yaw,g,m,names,stop,x,z,h,w,ld:0};units.push(U);return U}
 const load=async u=>{if(u.ld)return;u.ld=1;const a=await tex(u.names[0]);u.m.uniforms.a.value=u.m.uniforms.b.value=a;delete files[u.names[0]];u.t0=performance.now()+(u.late||0);dirty=1;if(fr)await second(u)},second=async u=>{if(u.names[1])u.m.uniforms.b.value=await tex(u.names[1])};
 const one=(w,h,yaw=YAW)=>()=>{const g=new T.Group(),b=new T.Mesh(new T.BoxGeometry(w+.1,h+.1,.11));b.position.y=h/2+.05;g.add(b);g.rotation.y=yaw;return g};
 const slabShadow=bake(one(W,H),13,2,-1),faceShadow=bake(one(W,H,.8),13,2,-1);faceShadow.material.uniforms.o.value=0;
 await rest();
 const GAP=17,X=i=>i<=1?0:i==14?12*GAP+36:(i-1)*GAP,CX=2.3;
 window.SCREENS.forEach((s,k)=>{const i=k+1;if(s.length)unit(s,X(i)+CX,0,{stop:i})});
 await rest();
 // more builds: three smaller displays
 const moreS=[],M=11,small=bake(one(2.5*1.6,2.5,-.3),10,1.5,-.8);window.MORE.forEach((n,j)=>{const x=X(M)+[1.35,5.75,9][j],z=[.7,-.5,-4][j];unit([n],x,z,{h:2.5,yaw:-.3,stop:M,sh:false});moreS.push(shade(small,x,z))});
 await rest();
 // skills: one display taken apart, layer by layer
 const K=12,EY=-1.0,EXX=1.9,ex=new T.Group(),layers=[];{const w=W*.86,h=H*.86,plate=(c,r,d=.07)=>new T.Mesh(RB(w,h,d,.034),metal(c,r));const add=(o,...k)=>{o.add(...k);ex.add(o);layers.push(o);return o};const inst=(g,m,list)=>{const I=new T.InstancedMesh(g,m,list.length),q=new T.Object3D();list.forEach(([x,y,z,sx=1,sy=1,sz=1,rx=0],i)=>{q.position.set(x,y,z);q.scale.set(sx,sy,sz);q.rotation.x=rx;q.updateMatrix();I.setMatrixAt(i,q.matrix)});return I};
  const rnd=(s=>()=>(s=s*16807%2147483647)/2147483647)(77),u0=smat();const scr=new T.Mesh(PL(w,h),u0);scr.position.z=.02;const fr=new T.Mesh(RB(w+.06,h+.06,.035,.017),dark);add(new T.Group(),fr,scr);ex.scr={m:u0,names:['an1'],ld:0,g:ex,stop:K};units.push(ex.scr);
  // backend: a circuit board with chips and traces
  const pcb=new T.Mesh(RB(w,h,.05,.024),new T.MeshStandardMaterial({color:'#1d3a34',roughness:.55,metalness:.2})),chips=[],tr=[];for(let i=0;i<26;i++)chips.push([(rnd()-.5)*w*.86,(rnd()-.5)*h*.84,.05,.16+rnd()*.4,.14+rnd()*.3,1]);for(let i=0;i<46;i++)tr.push(rnd()>.5?[(rnd()-.5)*w*.8,(rnd()-.5)*h*.9,.028,.4+rnd()*1.3,.014,1]:[(rnd()-.5)*w*.92,(rnd()-.5)*h*.6,.028,.014,.3+rnd()*.8,1]);add(new T.Group(),pcb,inst(new T.BoxGeometry(1,1,.06),dark,chips),inst(new T.BoxGeometry(1,1,.006),metal('#d8b57a',.3),tr));
 await rest();
  // data: rows of drives
  const dr=[];for(let a=0;a<4;a++)for(let b=0;b<3;b++)dr.push([(a-1.5)*w*.235,(b-1)*h*.3,.06,1,1,1,Math.PI/2]);add(new T.Group(),plate('#aab1b7',.38),inst(new T.CylinderGeometry(.36,.36,.07,48),metal('#e6e9ec',.12),dr),inst(new T.CylinderGeometry(.09,.09,.09,32),dark,dr));
  // machine learning: a grid of weights as pins of different heights
  const pins=[];for(let a=0;a<26;a++)for(let b=0;b<16;b++){const v=.5+.5*Math.sin(a*.42+Math.sin(b*.5)*1.6)*Math.cos(b*.38-.4);pins.push([(a-12.5)*w*.0365,(b-7.5)*h*.0585,.035+v*.11,1,1,.12+v])}add(new T.Group(),plate('#8f979e',.42),inst(new T.BoxGeometry(.1,.1,.22),metal('#cfd5da',.25),pins));
 await rest();
  // generative AI: lines of text cut through a plate
  const ln=[];for(let b=0;b<10;b++){let x=-w*.42;while(x<w*.36){const l=.18+rnd()*.5;if(x+l>w*.43||(b%4==3&&x>0))break;ln.push([x+l/2,(4.5-b)*h*.086,.038,l,.085,1]);x+=l+.09}}add(new T.Group(),plate('#bcc3c9',.3),inst(new T.BoxGeometry(1,1,.02),dark,ln));
  // shipping: the back shell that holds it together
  const vents=[];for(let b=0;b<9;b++)vents.push([0,(b-4)*.1-h*.28,.04,w*.5,.035,1]);add(new T.Group(),plate('#c3c8cd',.28,.1),inst(new T.BoxGeometry(1,1,.04),dark,vents));
  ex.position.set(X(K)+EXX,h/2+.12,-.6);ex.rotation.y=EY;S.add(ex);ex.h=h;ex.w=w}
 await rest();
 const EZ=[1.9,.5,-.9,-2.3,-3.7,-5.1],exMake=()=>{const g=new T.Group();EZ.forEach(z=>{const b=new T.Mesh(new T.BoxGeometry(ex.w,ex.h,.07));b.position.set(0,ex.h/2+.12,z);g.add(b)});g.rotation.y=EY;return g};const exSh=shade(bake(exMake,17,3,-1.5),X(K)+EXX,-.6),exSh2=shade(bake(one(ex.w,ex.h,EY),12,1,-1),X(K)+EXX,-.6);
 const tags=$$('.tag').map(e=>({e,l:layers[+e.dataset.l]}));
 // background: three engraved plates
 const B0=13,plates=new T.Group(),platesSh=[];S.add(plates);{const f=async()=>{await document.fonts.load('600 60px F');const ps=bake(one(2.05,2.75,-.3),9,1.4,-.7);window.PLATES.forEach(([a,b],j)=>{const c=document.createElement('canvas');c.width=768;c.height=1030;const x=c.getContext('2d');x.fillStyle='#f4f6f7';x.fillRect(0,0,768,1030);x.fillStyle='#15191c';x.font='600 104px F';x.letterSpacing='-3px';x.fillText(a,64,170);x.letterSpacing='0px';x.font='500 50px F';x.fillStyle='#3b444b';let y=880-(b.length-1)*64;for(const l of b){x.fillText(l,64,y+60);y+=64}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const g=new T.Group(),m=new T.Mesh(RB(2.05,2.75,.12,.05),alu),fc=new T.Mesh(PL(1.95,2.62),new T.MeshStandardMaterial({map:t,roughness:.42,metalness:0,emissive:'#fff',emissiveMap:t,emissiveIntensity:.3}));fc.position.z=.0615;g.add(m,fc);const X0=X(B0)+[1.0,3.75,6.65][j],Z=[.7,-.2,-1.2][j];g.position.set(X0,1.38,Z);g.rotation.y=-.3;plates.add(g);platesSh.push(shade(ps,X0,Z))});dirty=1};await f()}
 let sized='';function size(){const w=innerWidth,h=tallH;if(sized!=(sized=[w,h,dpr]+'')){R.setPixelRatio(dpr);R.setSize(w,h,false)}cam.aspect=w/shortH;dirty=1}size();addEventListener('resize',()=>{if(lowres&&Math.min(innerWidth,innerHeight)>=560){lowres=false;dpr=Math.min(devicePixelRatio,coarse?2:1.5);for(const k in tx)delete tx[k];for(const k in files)delete files[k];(async()=>{for(const u of [...RING,...units])if(u.ld){const a=await tex(u.names[0]).catch(()=>0);if(!a)continue;const one=u.m.uniforms.b.value==u.m.uniforms.a.value;u.m.uniforms.a.value=a;if(one)u.m.uniforms.b.value=a;else if(u.names[1])u.m.uniforms.b.value=await tex(u.names[1]);dirty=1}})()}size()});
 await rest();
 // the opening: my name in metal letters, with the work curved behind it
 const A0=YAW,ax=V(0,1,0),local=(x,y,z)=>V(x,y,z).applyAxisAngle(ax,A0).add(V(CX,0,0)),NM=3.6;
 const RR=20.8,STEP=.27,ringShade=bake(one(W,H),13,2,-1);
 await rest();
 const HS=[['cargo1',7],['loan1',8],['lost1',4],['dig1',10],['iot1',9],['iv1',5],['an1',6],['work1',2],['biz2',3]].map(([n,to])=>{const u=unit([n],CX,0,{stop:0,sh:false});u.to=to;return u}),RING=[units[0],...HS],RN=RING.length;
 RING.forEach((u,n)=>{u.to??=1;u.lift=0;u.slot=n;u.g.rotation.order='YXZ';const m=new T.Mesh(ringShade.geometry,shMat(ringShade.material.uniforms.t.value));m.rotation.order='YXZ';m.renderOrder=-3;const c=ringShade.position;m.userData.o=V(c.x,0,c.z);S.add(m);u.shadow=m});
 await rest();
 const ink=[new T.MeshStandardMaterial({color:'#14181b',metalness:.3,roughness:.42}),new T.MeshStandardMaterial({color:'#aeb6bc',metalness:1,roughness:.3})],NG={};
 const nameOf=two=>NG[two]??=(()=>{const inner=new T.Group(),far=two?upright().d:0,x2=-2.78*(far-7.1)/(far-4.6)-.08;window.NAME[two?'two':'one'].forEach((w,row)=>{const sp=new T.ShapePath();for(const c of w){const[t,...a]=c;if(t=='M')sp.moveTo(...a);else if(t=='L')sp.lineTo(...a);else if(t=='Q')sp.quadraticCurveTo(...a);else if(t=='C')sp.bezierCurveTo(...a)}
   const s=two?[1.12,1.0][row]:1.8,g=new T.ExtrudeGeometry(sp.toShapes(),{depth:.13,curveSegments:tiny?6:10,bevelEnabled:true,bevelThickness:.012,bevelSize:.007,bevelSegments:tiny?1:3});g.computeBoundingBox();const b=g.boundingBox;g.translate(two?0:-(b.min.x+b.max.x)/2,.012,0);const m=new T.Mesh(g,ink);m.scale.setScalar(s);m.position.set(two?[-2.78,x2][row]:0,0,two?[4.6,7.1][row]:7);inner.add(m)});
  const make=()=>{const o=new T.Group(),c=inner.clone(true);o.add(c);c.rotation.y=A0;return o},sh=shade(bake(make,22,-1,5),CX,0);const g=new T.Group();g.add(inner);g.position.x=CX;g.rotation.y=A0;S.add(g);return{g,sh}})();
 await rest();
 let hot=null,ptr=null,bob=false,rot=0,to=0,rv=0,auto=!still,turnAt=performance.now()+4200,drag=null,dragged=0,shown=-1,slotPx=300;const FLOAT=.34,ray=new T.Raycaster(),who=document.createElement('span');who.className='tag who';who.setAttribute('aria-hidden','true');document.body.append(who);
 const home=()=>{const w=where();return !w.i&&w.k<.05},mod=(a,n)=>((a%n)+n)%n,rn=$('#rn'),rz=$('#rz');
 const pick=e=>{if(!e||e.off||!home())return null;ray.setFromCamera({x:e.x/innerWidth*2-1,y:1-e.y/tallH*2},cam);const on=RING.filter(u=>u.g.visible),h=ray.intersectObjects(on.map(u=>u.g.children[2]),false)[0];return h?on.find(u=>u.g.children[2]==h.object):null},at0=e=>({x:e.clientX,y:e.clientY,off:!!e.target.closest?.('a,button,summary,#stops,#ring')});
 const setAuto=v=>{auto=v;turnAt=performance.now()+1200;rz.setAttribute('aria-label',v?'Pause rotation':'Start rotation');rz.classList.toggle('paused',!v)};setAuto(auto);turnAt+=3000;
 const turn=d=>{to=Math.round(to)+d;setAuto(false);dirty=1};$('#rp').onclick=()=>turn(-1);$('#rx').onclick=()=>turn(1);rz.onclick=()=>setAuto(!auto);
 addEventListener('pointermove',e=>{if(drag&&e.pointerId==drag.id){const dx=e.clientX-drag.x;if(Math.abs(dx)>7)drag.on=1;if(drag.on){const n=performance.now(),was=rot;rot=to=drag.rot-dx/slotPx;drag.v=mix(drag.v,(rot-was)/Math.max(.004,(n-drag.t)/1000),.4);drag.t=n;rv=drag.v;dirty=1}}if(e.pointerType=='mouse')ptr=at0(e)},{passive:true});
 addEventListener('pointerdown',e=>{if(e.button||!home()||at0(e).off||e.target.closest?.('.panel'))return;drag={id:e.pointerId,x:e.clientX,rot,v:0,t:performance.now()}});
 const drop=e=>{if(!drag||e.pointerId!=drag.id)return;if(drag.on){to=Math.round(rot+cl(drag.v*.22,-1.4,1.4));dragged=performance.now();setAuto(false)}drag=null;dirty=1};addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
 root.addEventListener('pointerleave',()=>{ptr=null;dirty=1});addEventListener('click',e=>{if(performance.now()-dragged<250)return;const u=pick(at0(e));if(u)go(u.to)});
 // the displays float and travel round like a turntable; the one you point at comes forward and leans towards you
 function hero(at,dt,now){const on=at<.98,two=cam.aspect<=1.05,o=sm(cl((at-.3)/.45)),down=sm(cl(at/.42)),up=1-sm(cl(at/.8));bob=on&&!still;
  if(!on){if(shown!=-2){shown=-2;rot=to=rv=0;hot=null;root.style.cursor='';who.classList.remove('show');who.on=false;for(const u of RING){u.lift=0;u.shadow.visible=false;if(u.slot)u.g.visible=false}const g=units[0].g;g.position.set(units[0].x,H/2+.05,units[0].z);g.rotation.x=g.rotation.z=0;g.userData.r.position.y=-H-.09;slabShadow.material.uniforms.o.value=1}}
  else{if(auto&&!hot&&!drag&&at<.02&&now>turnAt){to=Math.round(to)+1;turnAt=now+3600}if(hot||at>.02)turnAt=Math.max(turnAt,now+900);
   if(!drag?.on){if(still){rot=to;rv=0}else{const w=2/.42,x=w*dt,e=1/(1+x+.48*x*x+.235*x*x*x),c=rot-to,k=(rv+w*c)*dt;rv=(rv-w*k)*e;rot=to+(c+k)*e}}if(Math.abs(rv)>.002)dirty=1;
   const R0=mix(rot,Math.round(rot/RN)*RN,sm(cl(at/.3))),front=mod(Math.round(R0),RN),reach=two?1.75:3.45;
   const h=pick(ptr);if(h!==hot&&!drag?.on){hot=h;root.style.cursor=h?'pointer':'';if(h)who.textContent=secs[h.to].dataset.name}
   if(front!==shown){shown=front;const s=secs[RING[front].to];rn.textContent=s.dataset.name;rn.href='#'+s.id}
   for(const u of RING){const s=mod(u.slot-R0+RN/2,RN)-RN/2,vis=Math.abs(s)<reach,g=u.g;g.visible=u.shadow.visible=vis;if(!vis)continue;load(u);u.lift+=((hot==u?1:0)-u.lift)*(1-Math.exp(-dt*7));
    const th=s*STEP,p=local(RR*Math.sin(th),0,RR*(1-Math.cos(th))),yaw=A0-th,a=now/1000*.85+u.slot*1.9,y=up*(FLOAT+(still?0:Math.sin(a)*.085)+u.lift*.1),f=u.lift*up*1.15,side=Math.abs(s)<.5?0:Math.sign(s)*17*o;
    let ty=0,tp=0;if(u.lift>.01&&ptr){q.copy(p).project(cam);ty=cl((ptr.x/innerWidth*2-1-q.x)*1.5,-.34,.34);tp=cl((ptr.y/shortH-.32)*.9,-.2,.2)}u.ty=(u.ty||0)+(ty*u.lift-(u.ty||0))*(1-Math.exp(-dt*8));u.tp=(u.tp||0)+(tp*u.lift-(u.tp||0))*(1-Math.exp(-dt*8));
    const swing=still?0:cl(rv*.3,-.62,.62)*up;p.x+=Math.cos(A0)*side+Math.sin(yaw)*f;p.z+=-Math.sin(A0)*side+Math.cos(yaw)*f;
    g.position.set(p.x,H/2+.05+y,p.z);g.rotation.set(u.tp*up,yaw+(u.ty+(still?0:Math.sin(a*.6)*.035))*up+swing,still?0:Math.sin(a*.8+1)*.006*up);g.userData.r.position.y=-H-.09-2*y;
    const m=u.shadow;q.copy(m.userData.o).applyAxisAngle(ax,g.rotation.y-YAW);m.position.set(p.x+q.x,.004,p.z+q.z);m.rotation.set(-Math.PI/2,g.rotation.y-YAW,0);m.material.uniforms.o.value=(1-y*.95)*(u.slot?1:up)}
   slabShadow.material.uniforms.o.value=at<.6?1-up:1;
   const lab=!!hot&&hot.lift>.25&&RING[front]!=hot;if(lab){q.set(0,H/2+.1,0);hot.g.localToWorld(q);q.project(cam);who.style.transform=`translate(${cl((q.x*.5+.5)*innerWidth,90,innerWidth-90)}px,${(-q.y*.5+.5)*tallH-14}px) translate(-50%,-100%)`}if(lab!==who.on){who.on=lab;who.classList.toggle('show',lab)}}
  if(on)nameOf(two);for(const k in NG){const n=NG[k],v=on&&(k=='true')==two&&down<1;n.g.visible=n.sh.visible=v;n.g.position.y=-down*1.75;n.sh.material.uniforms.o.value=1-down}}
 // draw everything once, unseen, so nothing has to be prepared in the middle of a scroll
 let todo=null;const warm=()=>{todo=S.children.filter(o=>!o.isLight);dirty=1},warmNext=()=>{const part=new Set(todo.splice(0,3)),was=[];for(const c of S.children)if(!c.isLight){if(part.has(c))c.traverse(o=>{was.push([o,o.visible,o.frustumCulled]);o.visible=true;o.frustumCulled=false});else{was.push([c,c.visible,c.frustumCulled]);c.visible=false}}R.setScissorTest(true);R.setScissor(0,0,1,1);R.setViewport(0,0,1,1);R.render(S,cam);R.setScissorTest(false);R.setViewport(0,0,innerWidth,tallH);for(const[o,v,f]of was){o.visible=v;o.frustumCulled=f}};
 // where the camera stands at each stop: [offset x,y,z, look x,y,z, fov]
  // on upright screens every display is sized to the space between the header and its own words
 const BAR=72,TAN=2*Math.tan(Math.PI/12);let fk='',ft=null;const room=i=>{const h=shortH,tiny=innerWidth<320||h<520,top=tiny?i?44:76:i?66:112,bot=Math.max(top+44,h+spareG[i]-(tiny?54:BAR)-PH[i]-(tiny?6:14));return{top,bot,size:bot-top,mid:(top+bot)/2/h}};
 const upright=()=>{const w=innerWidth,h=shortH,key=[w,h,PH[0],spareG[0]]+'';if(key==fk)return ft;fk=key;const g=room(0),base=Math.max(7/(.536*w/h),14);let d,a,b;for(let m=1;m<3;m+=.03){d=base*m;const y=(py,z)=>h*(.5+Math.tan(Math.atan((d*.33-py)/(d-z))-.355)/TAN);a=y(4,0);b=y(-.05,7.3);slotPx=5.55/(d*TAN)*h;if(b-a<=g.size)break}return ft={d,s:((a+b)/2-(g.top+g.bot)/2)/h}};
 // on upright screens the group scenes are framed so that every display in them fits between the header and the words
 const corner=(x,z,w,h,yaw,y=.05)=>[-1,1].flatMap(k=>[0,1].map(v=>V(x+k*Math.cos(yaw)*w/2,y+v*h,z-k*Math.sin(yaw)*w/2)));
 const MT=[[0,1.6],[1.3,-2.8]],MW=[[1.35,.7],[5.75,-.5],[9,-4]];
 const group=i=>i<M?corner(X(i)+CX,0,W+.1,H+.1,YAW):i==M?(stacked?MT:MW).slice(0,moreS.length).flatMap(([x,z])=>corner(X(M)+x,z,4.1,2.6,-.3)):i==K?EZ.flatMap(z=>corner(X(K)+EXX+Math.sin(EY)*z,-.6+Math.cos(EY)*z,ex.w,ex.h,EY,.12)):i==B0?plates.children.flatMap(g=>corner(g.position.x,g.position.z,2.05,2.75,-.3)):units.filter(u=>u.sd).flatMap(u=>corner(endX(u),0,W+.1,H+.1,.8));
 const endX=u=>X(14)+9.5-(u.stop-1)*(stacked?1.4:3.5);
 const DIR={11:[-.12,.42,1],12:[-.3,.2,1],13:[-.12,.14,1],14:[2,1.2,1]},WIDE={11:[-.14,.09,1],12:[-.22,.15,1],13:[-.15,.08,1],14:[2.2,.42,1]},fits={};
 const frame=i=>{const w=innerWidth,h=shortH,tall=stacked,rm=tall?room(i):null,key=[w,h,PH[i],PR[i],spareG[i]]+'';if(fits[i]?.key==key)return fits[i].v;const d=V(...((tall?DIR:WIDE)[i]||[-.167,.055,1])).normalize(),rt=V(0,1,0).cross(d).normalize(),up=d.clone().cross(rt),pts=group(i),o=pts.reduce((a,b)=>a.add(b),V(0,0,0)).divideScalar(pts.length),k=TAN/2,kx=k*w/h;
  // the rectangle, as slopes from the centre of the picture: beside the words on wide screens, above them on upright ones
  const head=h<=560?56:i==K?Math.max(130,h*.21):Math.max(84,h*.13),foot=h<=560?16:Math.max(76,h*.13),Y=tall?k*Math.max(.12,rm.size/h)*.92:0,box=tall?[-kx*.9,kx*.9,-Y,Y]:[((PR[i]+Math.max(18,w*.022))/w*2-1)*kx,kx*(i==K?.84:.94),(2*foot/h-1)*k,(1-2*head/h)*k];
  const lim=(ax,A,B)=>{let hi=-1e9,lo=1e9;for(const p of pts){const e=p.clone().sub(o),a=e.dot(ax),z=e.dot(d);hi=Math.max(hi,a+B*z);lo=Math.min(lo,a+A*z)}return{hi,lo,A,B,D:(hi-lo)/(B-A)}},x=lim(rt,box[0],box[1]),y=lim(up,box[2],box[3]),D=Math.max(x.D,y.D),mid=q=>(q.hi+q.lo-(q.A+q.B)*D)/2,L=o.clone().addScaledVector(rt,mid(x)).addScaledVector(up,mid(y)),C=L.clone().addScaledVector(d,D);fits[i]={key,v:[C,L,30]};return fits[i].v};
 // three abreast on wide screens, one behind the other on upright ones
 let stacked=null;const arrange=()=>{const s=cam.aspect<=1.05;if(s===stacked)return;stacked=s;was=null;for(const k in fits)delete fits[k];units.filter(u=>u.stop==M).forEach((u,j)=>{const[x,z]=(s?MT:MW)[j],m=moreS[j];m.position.x+=X(M)+x-u.x;m.position.z+=z-u.z;u.x=X(M)+x;u.z=z;u.g.position.x=u.x;u.g.position.z=z})};
 const pose=i=>{const x=X(i),a=cam.aspect,tall=a<=1.05;if(i>=M||i&&!tall&&PR[i]/innerWidth>.365)return frame(i);let c,l,f=30;
  if(i==0){const d=tall?upright().d:20.5*Math.max(1,1.95/a);if(!tall)slotPx=5.55/(d*TAN)*shortH;return tall?[local(0,d*.33,d),local(0,d*.33-(d-2)*Math.tan(.355),2),30]:[local(0,d*.31,d),local(0,d*.31-(d-2)*Math.tan(.283),2),30]}if(i==N-1){c=[17,3.3,8.6];l=[-9,.55,1.4];f=34}else if(i==M){c=[-.6,2.4,12.4];l=[1.35,1.25,-1.2]}else if(i==K){c=[-1.9,3.5,13.6];l=[1.25,1.35,-.8]}else if(i==B0){c=[-.4,2.3,11.8];l=[1.5,1.35,-1]}else{c=[-.9,2.15,9.7];l=[.72,1.62,0]}
  let C=V(x+c[0],c[1],c[2]),L=V(x+l[0],l[1],l[2]);
  if(tall&&i<N-1){const m=i==M?[4.1,-1.3]:i==K?[3.6,-1.6]:i==B0?[4.1,-1]:[CX,0];L=V(x+m[0],1.6,m[1]);const wide=i==M||i==B0?8.6:i==K?8.6:6;const d=wide/2/Math.tan(15*Math.PI/180)/Math.min(a,1)*.98;const dh=(i==K?4.6:4)*shortH/(TAN*room(i).size*.94);C=L.clone().add(V(-.28,.1,1).setLength(Math.max(d,dh)))}else if(tall){const m=Math.max(1,.62/a,.36*shortH/room(i).size);C.sub(L).multiplyScalar(m).add(L)}else if(a<1.72&&i<N-1){C.sub(L).multiplyScalar(1+(1.72-a)*.75).add(L)}
  return[C,L,f]};
 let was=false,mx=0,my=0,ox=0,oy=0,sc=null,prev=0,e0=0,slow=.0166,fr=0,t0=performance.now(),awake=0;addEventListener('pointermove',e=>{if(e.pointerType=='mouse'){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;dirty=1}},{passive:true});
 const C=V(0,0,0),L=V(0,0,0),q=V(0,0,0);
 // the stops stand far enough apart for a wide window; a narrow one would cross a long stretch of empty floor between them.
 // So on upright screens the display you are leaving is brought up close beside the next one while the camera travels, and put back afterwards.
 const eye=new T.PerspectiveCamera(30,1,.4,140),steps={},parts={},off={n:0,x:0};
 const partsOf=n=>n==K?[ex,exSh,exSh2]:n==B0?[plates,...platesSh]:parts[n]??=[...units.filter(u=>u.stop==n).flatMap(u=>[u.g,...(u.sd||[])]),...(n==M?moreS:[])];
 const slide=(n,x)=>{if(off.x)for(const o of partsOf(off.n))o.position.x-=off.x;off.n=n;off.x=x;if(x)for(const o of partsOf(n))o.position.x+=x};
 // the shortest distance between two stops at which each is out of view while you rest at the other
 const stepTo=(i,a,b)=>{const key=[innerWidth,shortH,PH[i],PH[i+1],spareG[i]|0,spareG[i+1]|0]+'';if(steps[i]?.key==key)return steps[i].v;const all=b[1].x-a[1].x;let s=2;
  for(const[p,n,dir,from,pad]of i+1==N-1?[[a,i+1,1,b,3.6]]:[[a,i+1,1,b,.45],[b,i,-1,a,1.2]]){eye.aspect=innerWidth/shortH;eye.fov=p[2];eye.updateProjectionMatrix();eye.position.copy(p[0]);eye.lookAt(p[1]);eye.updateMatrixWorld();const pts=group(n),out=v=>v>=all||pts.every(t=>q.copy(t).setX(t.x-from[1].x+p[1].x+dir*(v-pad)).project(eye).x*dir>1.02);if(!out(s)){while(!out(s))s+=1.6;s-=1.6;while(!out(s))s+=.1}}
  return(steps[i]={key,v:Math.min(s,all)}).v};
 function draw(now){if(step(now))dirty=1;if(spread(Math.min(.05,(now-prev)/1000||.016)))dirty=1;if(!dirty){if(!bob||document.hidden){prev=now;return}if(now-prev<12)return}const dt=Math.min(.05,(now-prev)/1000||.016),busy=dirty;prev=now;dirty=0;slide(0,0);arrange();const w=where(),goal=w.i*2+(w.k>0?1+w.k:w.p);if(sc==null||still||jumped||Math.abs(goal-sc)>3)sc=goal;jumped=0;sc+=(goal-sc)*(1-Math.exp(-dt*16));if(Math.abs(goal-sc)>.0004)dirty=1;else sc=goal;
  const i=Math.min(N-1,Math.floor(sc/2)),r=sc-i*2,p=cl(r),k=sm(cl(r-1)),j=Math.min(N-1,i+1),at=i+k;
  const from=pose(i),to=pose(j),[c1,l1,f1]=from,[c2,l2,f2]=to;C.lerpVectors(c1,c2,k);L.lerpVectors(l1,l2,k);const arc=Math.sin(k*Math.PI);if(j!=N-1&&!(i==0)){C.z+=arc*2.2;C.y+=arc*.25}
  let gone=0;if(k>0&&i&&cam.aspect<=1.05){gone=l2.x-l1.x-stepTo(i,from,to);C.x+=gone*(1-k);L.x+=gone*(1-k)}
  if(!still){ox+=(mx-ox)*(1-Math.exp(-dt*4));oy+=(my-oy)*(1-Math.exp(-dt*4));if(Math.abs(mx-ox)+Math.abs(my-oy)>.002)dirty=1}
  const intro=still?1:cl((now-t0)/1800),io=(1-intro)**3;if(intro<1)dirty=1;
  q.copy(C).sub(L).applyAxisAngle(V(0,1,0),(p-.5)*(i==0||i==N-1?0:.14)*(1-k)+(still?0:ox*.09)+io*.28);C.copy(L).add(q);C.y+=(still?0:-oy*.5)+io*.7;C.y=Math.max(.5,C.y);
  cam.fov=mix(f1,f2,k);cam.position.copy(C);cam.lookAt(L);const tall=cam.aspect<=1.05,ww=innerWidth,hh=shortH,sh=n=>n==0?upright().s:.5-room(n).mid;cam.setViewOffset(ww,hh,0,tall?hh*mix(sh(i),sh(j),k):0,ww,tallH);cam.updateProjectionMatrix();fl.position.x=C.x;fl.position.z=C.z;fm.uniforms.c.value.set(L.x,0,L.z);
  // the ending: every display lines up and turns to face you
  const end=i==N-1||i==N-2&&k>.02,tr=i==N-1?1:sm(cl((k-.35)/.65));slabShadow.material.uniforms.o.value=end?1-tr:1;faceShadow.material.uniforms.o.value=end?tr:0;
  if(end!==was){was=end;units.forEach(u=>{if(!u.sd)return;const x=end?endX(u):u.x;u.g.position.x=x;u.sd.forEach((s,n)=>s.position.x=x+2)})}
  units.forEach(u=>{if(u.sd)u.g.rotation.y=end?mix(u.yaw,.8,tr):u.yaw});
  for(const u of units){if(end){const v=!!u.sd||u.stop>=K;if(v)load(u);u.g.visible=v;if(u.sd)u.sd.forEach(s=>s.visible=v)}else if(u.stop){const near=Math.abs(u.stop-at)<1.6;if(near)load(u);u.g.visible=(near||Math.abs(u.stop-at)<2.5)&&!(u.stop>1&&at<.6);if(u.sd&&u.stop>1)u.sd.forEach(s=>s.visible=at>=.6)}if(u.t0){const o=still?1:cl((now-u.t0)/350);u.m.uniforms.on.value=o;if(o<1)dirty=1}if(u.names[1]){const m=u.stop==i?sm(cl((p-.5)/.3)):u.stop<i?1:0;u.m.uniforms.m.value=m}}
  const te=i>=K?1:j==K?sm(cl((k-.45)/.55)):0;e0=te;ex.visible=Math.abs(K-at)<1.9&&!end;plates.visible=Math.abs(B0-at)<1.5&&!(i==N-1);const zz=[.62,.42,.24,0,-.16,-.3];layers.forEach((o,n)=>o.position.z=mix(zz[n],EZ[n],sm(e0)));exSh.material.uniforms.o.value=sm(e0);exSh2.material.uniforms.o.value=1-sm(e0);exSh.visible=exSh2.visible=!end;const sink=gone&&i==B0?sm(cl((k-.28)/.34)):0;plates.position.y=-3.2*sink;if(sink==1)plates.visible=false;platesSh.forEach(m=>{m.visible=plates.visible;m.material.uniforms.o.value=1-sink});moreS.forEach(m=>m.visible=!end);
  hero(at,dt,now);if(gone)slide(i,gone);
  if(todo){if(!todo.length)todo=null;else if(!moving()&&!drag)warmNext();dirty=1}
  R.render(S,cam);
  const show=e0>.8&&at<K+.4&&!tall&&ww>1180&&hh>700;tags.forEach(({e,l},n)=>{if(show){q.set(n%2?ex.w*.5:ex.w*.5,ex.h*.5,0);l.localToWorld(q);q.project(cam);e.style.transform=`translate(${(q.x*.5+.5)*ww}px,${(-q.y*.5+.5)*tallH}px) translate(-50%,-${[130,260,130,260,130,0][n]}%)`}e.classList.toggle('show',show)});
  if(!fr++)root.classList.add('ready');if(busy&&fr>40){slow=slow*.95+dt*.05;if(slow>.021&&dpr>.9&&!moving()){dpr=Math.max(.9,dpr-.2);slow=.0166;fr=1;size()}}
 }
 await light();await rest();await load(units[0]);t0=performance.now();units[0].t0=t0;await rest();nameOf(cam.aspect<=1.05);await rest();const first=new Set([fl,units[0].g,...units[0].sd,units[0].shadow,HS[0].g,HS[0].shadow]);for(const k in NG)first.add(NG[k].g).add(NG[k].sh);await Promise.all([...first].map(c=>R.compileAsync(c,cam,S)));await rest();t0=performance.now();units[0].t0=t0;looped=true;(async()=>{while(1){const j=jobs[0];if(!j){await new Promise(r=>setTimeout(r,400));continue}await new Promise(r=>setTimeout(r,coarse?10:5));if(fr&&moving())continue;if(j())jobs.shift()}})();(async()=>{const idle=async ms=>{do await new Promise(r=>setTimeout(r,ms));while(moving())};await idle(300);for(const c of [...S.children])if(!c.isLight&&!first.has(c)){await R.compileAsync(c,cam,S);await idle(4)}await idle(700);warm()})();last=performance.now();R.setAnimationLoop(draw);
 // fetch the rest quietly so nothing pops in while scrolling
 (async()=>{const all=[...HS,...units];for(const u of all)if(!u.ld&&!tx[u.names[0]])file(u.names[0]).catch(()=>{});for(const u of all){if(u.ld)continue;if(!tx[u.names[0]])await new Promise(r=>setTimeout(r,moving()?90:16));await load(u).catch(()=>{})}await second(units[0]).catch(()=>{})})();
 window.__info=()=>({steps:Object.values(steps).map(s=>+s.v.toFixed(1)),calls:R.info.render.calls,tri:R.info.render.triangles,dpr,sc,fr,home:HS.filter(u=>u.g.visible&&!(u.t0&&u.m.uniforms.on.value>.9)).length,left:units.filter(u=>u.names&&!(u.t0&&u.m.uniforms.on.value>.9)).map(u=>u.names[0]),jobs:jobs.length,view:i=>{const P=group(i).map(p=>p.setX(p.x+(off.n==i?off.x:0)).project(cam)),R4=v=>+v.toFixed(2);return{x:[R4(Math.min(...P.map(p=>p.x))),R4(Math.max(...P.map(p=>p.x)))],y:[R4(Math.min(...P.map(p=>p.y))),R4(Math.max(...P.map(p=>p.y)))],dark:(i==N-1?units.filter(u=>u.sd):units.filter(u=>u.stop==i)).filter(u=>!u.g.visible||u.m.uniforms.on.value<.9).map(u=>u.names[0])}}});
}
