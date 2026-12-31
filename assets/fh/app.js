try{/* 血月 · 暴雨 · 水面。一个固定画布铺在整页后面；往下滑＝镜头从月亮降到水面；手指点哪，哪里起涟漪。 */
(()=>{
const D=document,cv=D.getElementById('fx'),pt=D.getElementById('pt');if(!cv)return;let CF=window.SC||{};const OY=()=>window.OY||0;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,touch=matchMedia('(pointer: coarse)').matches;
const FS=`precision highp float;uniform vec2 R;uniform float T,M,HY,DM,E,CX,CS;uniform vec3 Q,C;uniform vec4 P[5];uniform vec3 LA,LB;uniform vec2 LC;
float h1(float n){return fract(sin(n*91.345)*47453.5453);}
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<5;i++){s+=a*vn(p);p=m*p+3.7;a*=.5;}return s;}
float fb3(vec2 p){float s=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<3;i++){s+=a*vn(p);p=m*p+3.7;a*=.5;}return s;}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
float ridge(float x,float s,float a){float h=0.;h+=abs(vn(vec2(x*2.1+s,s))-.5)*1.1;h+=abs(vn(vec2(x*5.3+s,s+4.))-.5)*.5;h+=vn(vec2(x*14.+s,s+9.))*.12;h+=vn(vec2(x*40.+s,s+2.))*.035;return h*a;}
float tw(float x,float c,float w,float h){float d=abs(x-c);float b=step(d,w)*h*.62;float n=max(0.,1.-d/(w*.92));float t=step(d,w*.92)*h*(.62+.38*pow(n,1.25));float s=step(abs(abs(x-c)-w*.82),w*.16)*h*.74;return max(max(b,t),s)+step(d,w*.07)*h*.10;}
float castle(float x){float h=0.;h=max(h,tw(x,.0,.026,.34));h=max(h,tw(x,-.055,.016,.235));h=max(h,tw(x,.062,.019,.262));h=max(h,tw(x,.105,.011,.170));h=max(h,tw(x,-.098,.013,.150));h=max(h,tw(x,.140,.009,.115));h=max(h,step(abs(x-.01),.125)*(.075+.008*step(.5,fract(x*60.))));return h;}
float spire(float x,float s,float c){float i=floor(x*c),f=(fract(x*c)-.5)/c;float k=h1(i+s);return step(.40,k)*tw(f,0.,.008+.010*h1(i+s+7.),.06+.16*h1(i*3.+s));}

float puff(vec2 p){return fb3(p);}
vec3 sky(vec2 p){vec2 c=Q.xy;float r=Q.z;vec2 d=(p-c)/r;float l=length(d);float hy=HY;
 vec3 col=vec3(.022,.0025,.0035);col+=vec3(.66,.036,.016)*exp(-max(l-1.,0.)*1.9)*.55;col+=vec3(.20,.011,.008)*exp(-abs(p.y-hy)*2.6);
 float m=smoothstep(1.012,.99,l);if(l<1.05){float z=sqrt(max(0.,1.-l*l));vec2 q=d*(1.12-.24*z)+vec2(T*.0045,0.);float n=fbm(q*2.1+vec2(7.,3.));float mar=smoothstep(.36,.62,n);float cr=fbm(q*7.5+2.);
  float v=.10+.95*mar;v*=.55+.75*cr;v*=.42+.58*smoothstep(0.,.75,z);float li=smoothstep(-1.15,.75,d.x*.42-d.y*.62);
  vec3 mc=mix(vec3(.20,.004,.006),vec3(1.55,.20,.075),v);mc+=vec3(1.1,.42,.18)*pow(max(v,0.),3.)*.8;mc*=.28+1.15*li;
  float ec=smoothstep(.97,.80,length(d-vec2(-.045,.05)));mc=mix(mc,mc*vec3(.10,.07,.08)+vec3(.030,.002,.002),ec*E);col=mix(col,mc,m);}
 col+=vec3(1.5,.36,.14)*exp(-abs(l-1.)*46.)*smoothstep(-.9,1.,d.x*.5-d.y*.8)*.9;
 if(E>.01){float an=atan(d.y,d.x);float ry=.55+.45*vn(vec2(an*5.+T*.05,T*.08))+.35*vn(vec2(an*17.,3.-T*.06));col+=E*(vec3(2.1,.62,.24)*exp(-abs(l-1.)*30.)+vec3(1.1,.16,.05)*exp(-max(l-1.,0.)*(5.2-2.*ry))*step(1.,l)*ry*.9);float ds=length(d-vec2(.70,-.71));col+=E*(vec3(2.6,1.7,1.1)*.010/(ds*ds+.010)*.55+vec3(1.4,.5,.2)*exp(-abs(d.y+.71)*60.)*exp(-abs(d.x-.70)*2.2)*.5);}
 for(int k=0;k<3;k++){float fk=float(k);vec2 q=vec2(p.x*(1.1+fk*.35)+T*(.014+.010*fk)+fk*9.,p.y*(4.2+fk*1.4)+fk*5.);float w=fb3(q*.7);float n=fbm(q+w*1.2);float band=exp(-pow((p.y-(c.y-.20+fk*.24))*4.4,2.));float de=smoothstep(.50,.82,n)*band;float ed=smoothstep(.50,.60,n)*(1.-smoothstep(.60,.78,n))*band;float nr=exp(-max(l-.5,0.)*1.7);col=mix(col,vec3(.030,.004,.004),de*.88);col+=vec3(.95,.13,.05)*ed*nr*.28;}
 for(int k=0;k<2;k++){float fk=float(k);float x=p.x*(1.-.10*fk)+fk*3.3;float hb=ridge(x+CX*.3,fk*11.+2.,.17-.06*fk);float h=hb*smoothstep(.02,.22,abs(p.x-CX*.2)+fk*.5)+(k==1?castle((p.x-CX)/CS)*CS*1.05+.012:.5*spire(x+fk,fk*5.+1.,5.+fk*2.));float b=hy+.006;float g=smoothstep(0.,.004,p.y-(b-h));vec3 lc=mix(vec3(.20,.015,.011),vec3(.010,.0015,.0015),fk);float fog=fb3(vec2(p.x*2.2-T*.03*(fk+1.),p.y*5.+fk*7.));lc+=vec3(.50,.044,.020)*fog*smoothstep(-.05,.24,p.y-(b-hb-.04))*(.62-fk*.22);col=mix(col,lc,g);}
 return col;}
vec3 scene(vec2 p){float hy=HY;vec3 col;float gm=exp(-length(p-Q.xy)*1.5);float dy=p.y-hy;vec2 n=vec2(0.),sp=p;
 if(dy>=0.){float z=1./(dy+.085);vec2 s=vec2(p.x*z*.80,z*1.5);
  float e=.05;vec2 wq=s*vec2(1.3,2.0)+vec2(T*.030,T*.115);float a=fbm(wq),ax=fbm(wq+vec2(e,0.)),ay=fbm(wq+vec2(0.,e));n=vec2(a-ax,a-ay)/e*.30;
  n*=LC.x;
  for(int i=0;i<5;i++){vec4 w=P[i];float t=T-w.z;if(t>0.&&t<3.2&&w.w>0.){vec2 v=(p-w.xy)*vec2(1.,2.1);float d=length(v);float r=t*.30;n+=v/(d+.002)*sin((d-r)*70.)*exp(-abs(d-r)*16.)*exp(-t*1.1)*w.w*1.5;}}
  float am=.030+.085*smoothstep(0.,.8,dy);vec2 rp=vec2(p.x+n.x*am*1.3,hy-dy*.86+n.y*am);rp.y=min(rp.y,hy-.002);sp=rp;}
 col=sky(sp);
 if(dy>=0.){vec3 rf=col;float fr=mix(.92,.40,smoothstep(0.,.75,dy));col=rf*fr*vec3(1.,.86,.86)+vec3(.010,.001,.002);
  float sl=clamp(n.y*1.0+.34,0.,1.6);float px=exp(-abs(p.x-Q.x+n.x*.16)*(3.4-1.5*smoothstep(0.,.7,dy)));
  col+=vec3(1.25,.22,.085)*px*pow(sl,2.4)*(.36*exp(-dy*1.5)+.07);col+=vec3(.55,.10,.05)*pow(max(sl-.55,0.),1.6)*.42*exp(-dy*.7);
  col+=vec3(.50,.060,.026)*exp(-dy*26.)*.5;}
 col+=vec3(.42,.050,.024)*exp(-abs(p.y-hy)*15.)*(.45+.55*fb3(vec2(p.x*2.4+T*.05,T*.06)));
 if(LA.x>.01){float my=p.y-hy;for(int k=0;k<3;k++){float fk=float(k);float n=fb3(vec2(p.x*(.75+.45*fk)+T*(.010+.007*fk)+fk*5.3,p.y*(3.4+fk*1.3)+fk*2.7));float bd=exp(-pow((my-(-.10+.115*fk))*(5.2-fk*1.1),2.));float a=smoothstep(.30,.80,n)*bd*LA.x;vec3 mc=vec3(.100,.034,.029)+vec3(.40,.10,.05)*gm;col=mix(col,mc,a*(.74-.16*fk));}}
 return col*DM;}
void main(){float U=R.x<R.y?R.x:min(R.x,R.y*.84);vec2 p=vec2((gl_FragCoord.x-.5*R.x)/U,(R.y-gl_FragCoord.y)/U);vec3 c=scene(p);float lu=dot(c,vec3(.42,.40,.18));vec3 tc=C*lu*2.3+vec3(1.)*pow(max(lu-.35,0.),1.5)*.9;c=mix(c,tc,M);vec2 q=gl_FragCoord.xy/R-.5;c*=1.-.42*dot(q,q);c=max(c-vec3(.0035),0.)*.76;c=aces(c);c=pow(c,vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.42);float gy=dot(c,vec3(.62,.29,.09));float sa=max(LA.y,M*.82);c=mix(gy*mix(LB,vec3(1.),M),c,sa)*LA.z;c+=(h2(gl_FragCoord.xy)-.5)*.016;gl_FragColor=vec4(c,1.);}`;
const hs=(location.hash.match(/^#t([\d.]+)/)||[])[1];
const U={};let ok=false,gl=null,born=0;
/* 月亮、城堡、水面的准备（2026-12-11 星哥：电脑上背景全黑，要和手机一样）。
   电脑显卡第一次准备要 2～4 秒，这段时间在后台做；没好之前去问结果，整个页面会跟着卡死，所以只能「轻轻地看一眼好了没」：
   - 谷歌、Edge、苹果：KHR_parallel_shader_compile 的完成标记。它慢不等于坏，一直等到好为止，不许等不及就强行去问；
   - 火狐没有这个功能（上次就是因此被判成「不画」，整片黑）：改用 WebGL2 的 fence；画好之前画布先不显示，否则火狐为了显示它会停下来等显卡，整页卡 2～3 秒；
   - 两样都没有的老浏览器：晚一点直接问，宁可顿一下也要画出来。
   天空只在 scene() 里算一次，写两次准备时间会多出 2～4 倍。改这里必须用火狐和谷歌两种内核各看一遍。
   进站过渡（2026-12-11 星哥：「红色渐变瞬间，这样过渡比较自然」）：没准备好之前露的是样式里的红色渐变（html::before，红光就在月亮要出来的位置），
   准备好后画布淡入，月亮先是红的、暗的，再慢慢变成平时的颜色。不许黑屏，不许一下子跳亮。 */
const boot=()=>{const o={alpha:false,antialias:false,preserveDrawingBuffer:!!hs,powerPreference:'high-performance'},fire=window.CSS&&CSS.supports('-moz-appearance','none');
 gl=gl||fire&&cv.getContext('webgl2',o)||cv.getContext('webgl',o);if(!gl)return;
 const mk=(t,c)=>{const h=gl.createShader(t);gl.shaderSource(h,c);gl.compileShader(h);gl.attachShader(P,h);return h},P=gl.createProgram(),sh=[mk(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'),mk(gl.FRAGMENT_SHADER,FS)];gl.linkProgram(P);
 const pe=gl.getExtension('KHR_parallel_shader_compile'),fe=!pe&&gl.fenceSync?gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0):null;gl.flush();cv.hidden=!pe;
 const done=()=>pe?gl.getProgramParameter(P,pe.COMPLETION_STATUS_KHR):fe?gl.getSyncParameter(fe,gl.SYNC_STATUS)===gl.SIGNALED:true;
 const look=()=>{if(gl.isContextLost())return;if(!done())return setTimeout(look,80);
  if(!gl.getProgramParameter(P,gl.LINK_STATUS)){if(!gl.isContextLost())console.error('背景没画出来',gl.getProgramInfoLog(P),sh.map(h=>gl.getShaderInfoLog(h)).join(' '));return}
  gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(P,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  for(const k of['R','T','M','HY','DM','E','CX','CS','Q','C','P','LA','LB','LC'])U[k]=gl.getUniformLocation(P,k);ok=true;cv.hidden=false;size();if(hs||still){cv.className='on';return frame(+hs||4)}
  born=performance.now();frame((born-t0)/1000);requestAnimationFrame(()=>requestAnimationFrame(()=>cv.className='on'))};
 setTimeout(look,pe||fe?80:400)};
/* 电脑睡眠、显卡驱动重启会把画面清空：等它回来重新准备一遍 */
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();ok=false;cv.className=''});cv.addEventListener('webglcontextrestored',boot);boot();
const g=pt.getContext('2d');let W=0,H=0,q=touch?.62:.8,dpr=Math.min(devicePixelRatio||1,2);
/* 改尺寸会把画布清成黑的（手机上下滑、地址栏收起放下都会触发），所以改完当场补画一帧，不许闪黑 */
let t0=performance.now();const size=()=>{W=innerWidth;H=innerHeight-OY();const a=[W*dpr*q*.62,H*dpr*q*.62,W*Math.min(dpr,1.5),H*Math.min(dpr,1.5)].map(Math.round);if(cv.width!==a[0]||cv.height!==a[1]){cv.width=a[0];cv.height=a[1]}if(pt.width!==a[2]||pt.height!==a[3]){pt.width=a[2];pt.height=a[3]}if(ok){gl.viewport(0,0,cv.width,cv.height);if(born)frame((performance.now()-t0)/1000)}};size();addEventListener('resize',size);
const rnd=(a,b)=>a+Math.random()*(b-a);
const fish=(c,x,y,s,t,rot,sq,ink,rib,mem)=>{c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s*sq);const sp=u=>[.62-u*1.72,Math.sin(u*4.2-t*1.5)*.085*u*(1+u)];const w=u=>u<.16?.135*Math.sqrt(Math.max(0,1-Math.pow(1-u/.16,2)))+.006:.016+.125*Math.pow(Math.max(0,1-(u-.16)/.84),1.25);
 const fl=.80+.20*Math.sin(t*1.15),fan=(u,L,a0,a1,n,side,k)=>{const o=sp(u),tips=[];for(let i=0;i<=n;i++){const q=i/n,a=(a0+(a1-a0)*Math.pow(q,.85)),l=L*(1-.74*Math.pow(q,.72))*(i?1:1.06);tips.push([o[0]-Math.cos(a)*l*(.92+.08*fl)-.05*q,o[1]+side*Math.sin(a)*l*(k?fl:1)+Math.sin(t*1.15-1.2-q*1.5)*.025*l])}
  c.beginPath();c.moveTo(o[0]+.09,o[1]);const e=tips[0];c.bezierCurveTo(o[0]+.20,o[1]+side*L*.34,o[0]+.16-(o[0]-e[0])*.2,o[1]+(e[1]-o[1])*.74,e[0],e[1]);for(let i=1;i<tips.length;i++){const a=tips[i-1],b=tips[i],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];c.quadraticCurveTo(m[0]+(o[0]-m[0])*.26,m[1]+(o[1]-m[1])*.26,b[0],b[1])}c.quadraticCurveTo(o[0]-.16,o[1]+side*.02,o[0]-.22,o[1]);c.closePath();c.fillStyle=mem;c.fill();
  c.strokeStyle=rib;c.lineWidth=.0065;for(const b of tips){c.beginPath();c.moveTo(o[0],o[1]);c.quadraticCurveTo(o[0]+(b[0]-o[0])*.4+.05,o[1]+(b[1]-o[1])*.55,b[0],b[1]);c.stroke()}};
 for(const sd of[-1,1]){fan(.24,1.42,1.20,.22,8,sd,1)}
 for(const sd of[-1,1])fan(.60,.52,.86,.20,4,sd,1);
 const e=sp(1);c.fillStyle=mem;c.beginPath();c.moveTo(e[0]+.10,e[1]);c.quadraticCurveTo(e[0]-.14,e[1]-.07,e[0]-.46,e[1]-.30);c.quadraticCurveTo(e[0]-.24,e[1]-.02,e[0]-.18,e[1]+.02);c.quadraticCurveTo(e[0]-.30,e[1]+.14,e[0]-.62,e[1]+.40);c.quadraticCurveTo(e[0]-.14,e[1]+.16,e[0]+.10,e[1]);c.fill();
 c.fillStyle=ink;c.beginPath();for(let i=0;i<=26;i++){const u=i/26,a=sp(u);c[i?'lineTo':'moveTo'](a[0],a[1]-w(u)*.78)}for(let i=26;i>=0;i--){const u=i/26,a=sp(u);c.lineTo(a[0],a[1]+w(u)*.78)}c.closePath();c.fill();
 c.strokeStyle=ink;c.lineCap='round';for(const sd of[-1,1]){c.lineWidth=.010;c.beginPath();c.moveTo(.58,sd*.05);c.bezierCurveTo(.60,sd*.20,.34,sd*(.17+.03*Math.sin(t*1.6)),-.12,sd*(.25+.05*Math.sin(t*1.3+1)));c.stroke();c.beginPath();c.moveTo(.50,sd*.09);c.lineTo(.30,sd*.20);c.lineTo(.36,sd*.10);c.fill()}
 c.beginPath();for(let i=0;i<7;i++){const u=.30+i*.085,a=sp(u);c.moveTo(a[0]+.04,a[1]);c.lineTo(a[0]-.05,a[1]-.10*(1-i*.1));c.lineTo(a[0]-.04,a[1])}c.fill();
 c.restore()};

const A=[];for(let i=0;i<(touch?26:44);i++)A.push({x:Math.random(),y:Math.random(),z:rnd(.3,1),s:rnd(.6,2.1),v:rnd(.03,.11),p:rnd(0,9)});
const SP=[];const burst=(x,y,n=9)=>{if(still||hs)return;const now=(performance.now()-t0)/1000;for(let i=0;i<n;i++){const a=rnd(0,6.283),sp=rnd(38,125);SP.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-rnd(24,58),t:now,d:rnd(.42,.72),s:rnd(8,18)})}if(SP.length>48)SP.splice(0,SP.length-48)};
const spr=D.createElement('canvas');spr.width=spr.height=64;{const c=spr.getContext('2d'),r=c.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff1c8');r.addColorStop(.16,'#ff8a2a');r.addColorStop(.42,'rgba(255,60,10,.25)');r.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=r;c.fillRect(0,0,64,64)}
const PT=[];for(let i=0;i<15;i++)PT.push({x:Math.random()*1.1,y:(i+Math.random())/15*1.12,z:rnd(.45,1.15),v:rnd(.020,.036),p:rnd(0,9),r:rnd(-.28,.28)});const pet=D.createElement('canvas');pet.width=80;pet.height=120;{const c=pet.getContext('2d'),r=c.createLinearGradient(10,0,60,120);r.addColorStop(0,'#f0503c');r.addColorStop(.45,'#c01512');r.addColorStop(1,'#4d0406');c.fillStyle=r;c.beginPath();c.moveTo(40,3);c.bezierCurveTo(78,30,70,84,42,117);c.bezierCurveTo(14,92,6,40,40,3);c.fill();c.strokeStyle='rgba(255,190,160,.35)';c.lineWidth=1.6;c.beginPath();c.moveTo(40,8);c.quadraticCurveTo(52,60,42,112);c.stroke()}
const rf=D.createElement('canvas'),rg=rf.getContext('2d');const hx=h=>[1,3,5].map(i=>Math.pow(parseInt(h.slice(i,i+2),16)/255,2.1));let tc=[1,1,1],tg=null,mix=0,seen=0,kt=.07,dep=0,tap=0;const tp=[0,0,0,0,0].map(()=>[0,0,-9,0]);
const ease=x=>x<0?0:x>1?1:x*x*(3-2*x);
const un=()=>W<H?W:Math.min(W,H*.84);
let cc=null,fz=0;const glide=a=>{if(!cc||hs||still)cc=a.slice();else for(let i=0;i<a.length;i++)cc[i]+=(a[i]-cc[i])*kt*.6;const f=CF.fs||1;fz=fz&&!hs&&!still?fz+(f-fz)*kt*.6:f;return cc};
const frame=T=>{const u=un(),c=glide(W<H?CF.m:CF.d),full=H/u;let s=scrollY/u;const hy0=c[3],end=Math.max(.10,hy0-full*.80);const to=CF.low?1:0;dep+=((to)-dep)*(hs||!seen?1:kt*.6);
 const hy=Math.max(end,hy0-s*.62-dep*(hy0-end)),sh=hy0-hy,dim=1-.16*ease((sh-.06)/.4);if(tg)for(let i=0;i<3;i++)tc[i]+=(tg[i]-tc[i])*(hs||!seen?1:kt);mix+=((tg?.56:0)-mix)*(hs||!seen?1:kt);seen=1;
 /* 刚露面：红（不褪色）、暗，2 秒左右缓缓变成这一页平时的样子 */
 const bn=born&&!hs&&!still?ease((performance.now()-born-250)/2100):1,sa=c[8]+(1-c[8])*(1-bn),br=c[9]*(.62+.38*bn);
 if(ok){gl.uniform2f(U.R,cv.width,cv.height);gl.uniform1f(U.T,T+20);gl.uniform1f(U.M,mix);gl.uniform1f(U.HY,hy);gl.uniform1f(U.DM,dim);gl.uniform1f(U.E,c[4]);gl.uniform1f(U.CX,c[5]);gl.uniform1f(U.CS,c[6]);gl.uniform3f(U.LA,c[7],sa,br);gl.uniform3f(U.LB,c[10],c[11],c[12]);gl.uniform2f(U.LC,c[13],0);gl.uniform3f(U.Q,c[0],c[1]-sh*.80,c[2]);gl.uniform3f(U.C,tc[0],tc[1],tc[2]);gl.uniform4fv(U.P,new Float32Array(tp.flat()));gl.drawArrays(gl.TRIANGLES,0,3)}
 const k=pt.width/W;g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,W,H);
 const fa=Math.max(.82,1-sh*.6);if(fa>.01&&!CF.nofish){const F=CF.f||[.50,.018],ph=(T*F[1]+F[0])%1,fx=W/2+u*(-.95+1.9*ph)+(W<H?0:c[0]*u*.6),fy=u*((c[1]+.26)-.56*ph-.14*Math.sin(ph*3.14)),sz=u*.30*fz,ro=-.36-.18*Math.sin(ph*6);
  const hp=hy*u,bw=Math.ceil(sz*3.4),k2=.6;if(hp<H){if(rf.width!==Math.ceil(bw*k2)){rf.width=rf.height=Math.ceil(bw*k2)}rg.setTransform(k2,0,0,k2,0,0);rg.clearRect(0,0,bw,bw);fish(rg,bw/2,bw/2,sz,T,ro,.74,'#4a0500','rgba(255,96,40,.05)','rgba(78,8,2,.95)');const n=84,sh2=bw/n;g.globalAlpha=fa*.5;for(let i=0;i<n;i++){const sy=i*sh2,dy=hp+(hp-(fy-bw/2+sy))*.88;if(dy<hp+3||dy>H+20)continue;const a=(dy-hp)/u;g.drawImage(rf,0,(sy)*k2,bw*k2,sh2*k2,fx-bw/2+Math.sin(dy*.09+T*.9)*(2+a*12)+Math.sin(dy*.033-T*.6)*a*8,dy-sh2*.88,bw,sh2*(.62+.5*Math.abs(Math.sin(dy*.10+T*.7))))}g.globalAlpha=1}
  g.globalAlpha=fa;fish(g,fx,fy,sz,T,ro,.74,'#070001','rgba(255,96,40,.30)','rgba(22,1,2,.90)');g.globalAlpha=1;
  /* 星哥 2026-12-11：不能只有上面一条鱼。屏幕下方左右各探出一条，连同上方共三条，循环游动。 */
  /* 下面两条也走单方向匀速直线（和上面那条同一套循环），只是左右各一条、相位错开；两端快隐快出，绝不倒着游。 */
  const sideFish=(left,ph2,sp2)=>{const q=(T*sp2+ph2)%1,s2=u*.27*fz*(W<H?.86:1);
   const x=left? -s2*1.25+q*(W+s2*2.5):W+s2*1.25-q*(W+s2*2.5);
   const y=H*.78+u*(.04+.06*Math.sin(q*6.283+.5));
   const rot=(left?-.06:.06)+.06*Math.sin(q*6.283);
   const ink='#120201',rib='rgba(255,126,64,.44)',mem='rgba(48,5,3,.96)';
   g.globalAlpha=fa*.92*Math.min(1,Math.min(q,1-q)*12);
   if(left)fish(g,x,y,s2,T,rot,.74,ink,rib,mem);
   else{g.save();g.translate(x,y);g.scale(-1,1);fish(g,0,0,s2,T,rot,.74,ink,rib,mem);g.restore()}
   g.globalAlpha=1};
  sideFish(1,.12,.028);sideFish(0,.62,.024)}
 const EM=c[14],PE=c[15],hv=1-ease(sh*2.6);if(PE>.02&&hv>.01)for(const o of PT){const y=(o.y+T*o.v*(.6+o.z*.5))%1.12-.06,x=(o.x+T*.008+.045*Math.sin(T*.32+o.p)+.02*Math.sin(T*.8+o.p*2))%1.1-.05,z=u*.026*o.z;g.save();g.globalAlpha=PE*hv*Math.min(1,o.z*1.1)*Math.min(1,(1.06-y)*6);g.translate(x*W,y*H*.94);g.rotate(o.p+T*o.r+Math.sin(T*.5+o.p)*.5);g.scale(.32+.68*Math.abs(Math.cos(T*.55+o.p)),1);g.drawImage(pet,-z,-z*1.5,z*2,z*3);g.restore()}
 g.globalCompositeOperation='lighter';if(EM>.02)for(const o of A){const y=1-((o.y+T*o.v*.42*(.5+o.z*.8)+s*.10*o.z)%1),x=((o.x+Math.sin(T*.5+o.p)*.035+T*.008*o.z)%1),z=o.s*o.z*5,L=z*(1.4+o.z);g.globalAlpha=EM*(.45+.55*Math.abs(Math.sin(T*.7+o.p*3)))*Math.min(1,(1-y)*5+.2)*Math.min(1,y*4)*(1-.5*ease(sh*2));g.save();g.translate(x*W,y*H);g.rotate(-1.2+Math.sin(T+o.p)*.5);g.drawImage(spr,-L,-z*.8,L*2,z*1.6);g.restore()}
 if(SP.length){for(let i=SP.length-1;i>=0;i--){const o=SP[i],dt=T-o.t;if(dt<0||dt>=o.d){SP.splice(i,1);continue}const p=dt/o.d,f=1-p,ex=o.x+o.vx*dt*(1-.35*p),ey=o.y+o.vy*dt*(1-.3*p)+18*dt*dt,sz=o.s*(.45+.75*f);g.globalAlpha=f*f*.92;g.drawImage(spr,ex-sz,ey-sz,sz*2,sz*2)}}
 g.globalCompositeOperation='source-over';g.globalAlpha=1};
window.FX={scene:s=>{CF=s;if(hs||still)frame(+hs||4)},drop:(x,y,w=1)=>{tp[tap++%5]=[x,y,(performance.now()-t0)/1000+20,w]},burst,tint:h=>{let n=h?hx(h):null;if(n){const l=n[0]*.35+n[1]*.5+n[2]*.15;n=n.map(x=>(x*.62+l*.38)*.86)}if(n&&!tg)tc=n.slice();tg=n;if(hs||still)frame(+hs||4)},low:v=>{CF.low=v;if(hs||still){dep=v?1:0;frame(+hs||4)}}};
addEventListener('pointerdown',e=>{const u=un(),T=(performance.now()-t0)/1000+20;tp[tap++%5]=[(e.clientX-W/2)/u,(e.clientY-OY())/u,T,1];burst(e.clientX,e.clientY-OY(),8)},{passive:true});
if(hs||still){const d=()=>frame(+hs||4);tp[0]=[.12,1.02,(+hs||4)+18.9,1];d();if(hs)setInterval(d,400);addEventListener('scroll',d,{passive:true});addEventListener('resize',d);return}
let last=0,slow=0;const min=touch?30:15;const loop=n=>{requestAnimationFrame(loop);if(D.hidden||n-last<min)return;const dt=n-last;last=n;if(dt>52&&dt<400){if(++slow>22&&q>.4){q*=.8;slow=0;size()}}else slow=Math.max(0,slow-1);kt=1-Math.exp(-Math.min(dt,200)/190);frame((n-t0)/1000)};requestAnimationFrame(loop);
})();

}catch(e){setTimeout(()=>{throw e})}
try{/* 每款游戏的完整内容：文字全部来自线上资料，这里只管排版 */
window.DT=(()=>{
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const X='target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer"';
const n=t=>([...t].reduce((a,x)=>a+(/[\x00-\xff]/.test(x)?.6:1),0)+.4).toFixed(1);
const mt=(t,tag='span',c='')=>`<${tag} class="mt ${c}" style="--n:${n(t)}" data-t="${esc(t)}"><i>${esc(t)}</i></${tag}>`;
const hd=(t,p)=>`<div class="hd">${mt(t,'h2')}${p?`<p>${esc(p)}</p>`:''}</div>`;
const sec=(id,h,body,c='')=>`<section class="sec ${c}" id="${id}"><div class="wrap nar">${h}${body}</div></section>`;
const copyB=(v,l,c='copy-value')=>`<button type="button" class="${c}" data-copy="${esc(v)}">${esc(l)}</button>`;
/* —— 以下判断规则和线上一致 —— */
const cls=t=>{if(/^[一二三四五六七八九十]+\s*、/.test(t))return 'sec';const s=t.replace(/^[\s\d、（）()·\-—]+/,''),kw=['元','充值','累充','限购','礼包','档位','档','CDK','兑换码','兑换','比例','周卡','月卡','终身卡','大月卡','新手','返利','首充'],hit=kw.some(k=>s.indexOf(k)>=0);return [...s].length<=18&&/[0-9]/.test(s)&&hit&&!/＋/.test(t)&&!/[。！？]$/.test(t)?'gold':'p'};
const hot=s=>String(s).replace(/(累计充值|\d+(?:\.\d+)?\s*(?:万元|元))/g,'<span class="hot100">$1</span>');
const paint=t=>hot(esc(t)).replace(/([0-9][0-9,\.]*\s*(?:元|万元|万|亿|折|倍|次|个|把|片|枚|级|星|天|周|月|分钟))/g,'<span class="amt">$1</span>').replace(/([0-9]{4,})/g,'<span class="big">$1</span>').replace(/&lt;(\/?)(strong|em|b|i|br)\s*\/?&gt;/gi,'<$1$2>');
const safe=t=>String(t||'').replace(/账号：密码：区服：/g,'账号：区服：').replace(/老区区号 账号 密码 角色ID/g,'老区区号 账号 角色ID');
const rt=r=>typeof r==='string'?r:[r.day,r.title,r.text].filter(Boolean).join(' ');
const has=(t,v)=>{let i=t.indexOf(v);while(i>=0){if(!/[A-Za-z0-9_-]/.test(t[i-1]||'')&&!/[A-Za-z0-9_-]/.test(t[i+v.length]||''))return true;i=t.indexOf(v,i+1)}return false};
const price=p=>String(p.priceLabel||(p.price!=null?'¥'+p.price:''));
const pay=(g,l,c='btn s p')=>{const k=g.links,f=g.payFallback;if(k.recharge)return `<a class="${c}" href="${esc(k.recharge)}" ${X}>${esc(l)} →</a>`;if(g.rechargeInternal)return '<span class="ing">游戏内充值</span>';if(f&&f.url)return `<a class="${c}" href="${esc(f.url)}" ${X}>${esc(f.label)} →</a>`;if(f&&f.anchor)return `<a class="lk2" href="${esc(f.anchor)}">${esc(f.label)}</a>`;return ''};
const PL=['花 ¥{p}，到手：{x}','这一档直接拿：{x}','一单补齐：{x}','¥{p} 换来：{x}','今天这一笔能拿到：{x}','缺这类资源？这一档给：{x}','这一档的核心：{x}','¥{p} 档包含：{x}','一次拿到：{x}','养成卡住时补这一档：{x}','主力缺资源，先看这档：{x}','冲战力补这档：{x}','这一单到手的是：{x}','补资源直达：{x}','不用慢慢攒，直接拿：{x}','想快一步，就补：{x}','¥{p} 的分量：{x}','这档送的是：{x}','把这些收进背包：{x}','开荒要的资源，这档有：{x}','花在刀刃上：{x}','这笔钱换到：{x}','按需补这一档：{x}','这档给得很实在：{x}','一笔到位：{x}','这一档实打实给：{x}','把差的资源补上：{x}','这档能帮你拿到：{x}','¥{p} 一档，内容是：{x}','先补这一档再推图：{x}','礼包里有：{x}','这份资源包是：{x}','需要就补：{x}','这档的分量是：{x}','升级材料直接拿：{x}','选这档，拿到：{x}'];
const PP=['按自己缺的资源选这一档','看清内容再下单，缺什么补什么','需要这一项再充值，不用凑满','这一档内容见上方攻略原文'];
const PT=['累计充到 ¥{p} 可领：{x}','达到 ¥{p} 档奖励：{x}','冲到这一档，额外拿：{x}','¥{p} 档达标送：{x}','这一档的达标奖励：{x}','累充到这里能领：{x}','到档即领：{x}','充满这一档再得：{x}'];
const cut=(x,m)=>{if(x.length<=m)return x;const h=x.slice(0,m),i=Math.max(...['、','＋','+','，',',',' '].map(c=>h.lastIndexOf(c)));return (i>m*.4?h.slice(0,i):h).replace(/[、＋+，,\s]+$/,'')+'…'};
/* C+：档位类型与充值入口口径，只判断文案，不改价格/奖励/链接 */
const dayCum=s=>/每日累(?:计充|充)|日累充|每日累计/.test(String(s&&s.name||''));
const cum=s=>dayCum(s)||/永久累(?:计|充)|终身累计|公测累充|累充|累计充值/.test(String(s&&s.name||''));
const tierKind=s=>{const n=String(s&&s.name||'');if(dayCum(s))return '每日累充';if(/永久累(?:计|充)|终身累计|公测累充|累充|累计充值/.test(n))return '累计档';if(/冠名|定制/.test(n))return '冠名定制';if(/平台币|代金券|直充|实付/.test(n))return '平台币直充';if(/月卡|周卡|终身卡|年卡|通行证/.test(n))return '周期卡';return '直接购买'};
const payKind=g=>{const L=g.links||{},u=String(L.recharge||'');if(g.rechargeInternal&&!u)return 'internal';if(!u)return (g.payFallback&&(g.payFallback.url||g.payFallback.anchor))?'fallback':'none';if(L.register&&u===L.register)return 'entry';if(/(?:^|\/)player(?:[/?#]|$)|\/login(?:[/?#]|$)|(?:^|\/)reg(?:ister)?(?:[/?#]|$)|signin/i.test(u))return 'entry';return 'direct'};
const LH={direct:['每档真实价格与奖励，点一下就去充','每档都能直接充值'],entry:['先看档位，点按钮进账号页登录后再充值','点按钮进账号页，登录后再按档位充值'],internal:['每档真实价格与奖励，游戏内按档位充值','游戏内按档位充值'],fallback:['按资料里的入口充值','按资料入口充值'],none:['先看真实档位与奖励，充值入口以游戏内为准','价格与奖励来自本页资料']};
const line=s=>{let t;if(s.pitch)t=s.pitch;else{const x=cut(String(s.snippet||'').replace(/…$/,'').trim(),30),p=price(s);if((s.unit==='reached'||cum(s))&&x)t=PT[(s.line||0)%PT.length].replace('¥{p}',p).replace('{x}',x);else if(!x)t=PP[(s.line||0)%PP.length];else{t=PL[(s.line||0)%PL.length];if(!p)t=t.replace(/^(?:花 )?¥{p}[^：]*：/,'这一档：');t=t.replace('¥{p}',p).replace('{p}',p).replace('{x}',x)}}return hot(esc(t))};
/* 档位对比 */
const tiers=(g,c)=>{const l=c.tiers.length-1;return `<div class="trs"><div class="trh"><b>${hot(esc(c.name))}</b><span>${c.tiers.length} 档对比${l>1?' · 左右滑动':''}</span></div><div class="trr">${c.tiers.map((t,i)=>`<a class="trc" href="#guide-row-${t.row}"><em>${i===0?'入门档':i===l?'最高档':'第 '+(i+1)+' 档'}</em><strong>${hot(esc(price(t)))}</strong><span>${hot(esc(t.snippet))}</span>${sold(t)}</a>`).join('')}</div>${pay(g,'')?`<div class="tb"><p class="pl">从 ${esc(price(c.tiers[0]))} 到 ${esc(price(c.tiers[l]))}，档位越高给得越多，按缺口选一档就够。</p>${pay(g,'选好档位去充值','btn s p')}</div>`:''}</div>`};
const lucky=g=>{const L=g.lucky;if(!L||!L.length)return '';return sec('lucky-zone',hd('活动专区','本服抽奖 · 刮刮乐 · 盲盒'),L.map(t=>`<article class="pn ly"><h3><span class="bd">${esc(t.kind)}</span>${esc(t.title)}</h3><ul class="lyt">${t.tiers.map(k=>`<li>${k.price!=null?`<b>¥${esc(k.price)}</b>`:''}${esc(k.label)}</li>`).join('')}</ul><p>${esc(t.detail)}</p><div class="rw">${pay(g,'去充值参与')}<a class="lk2" href="${t.row!=null?'#guide-row-'+t.row:g.welfare.length?'#welfare':'#guide'}">${t.source==='welfare'?'看福利图与原文':'看攻略原文'}</a></div></article>`).join('')+'<p class="nt">结果随机，奖励与概率以游戏内公示为准；请量力参与，未成年人请勿参与。</p>')};
const codes=g=>sec('cdk',hd(g.codes.length?'兑换码':'领取福利',g.codes.length?g.codes.length+' 个 · 标「每日一次」的隔天可再领':''),`<div class="pn"><ul class="cdl">${g.codes.map(c=>`<li><code>${esc(c.code)}</code>${copyB(c.code,'复制','btn s p')}<p>${esc(c.desc||'进服直接兑，先领先爽')}</p></li>`).join('')||'<li class="no"><p>这款暂时没有公开的兑换码，福利在游戏里直接领。</p></li>'}</ul></div>${g.codes.length?'<p class="nt">怎么用：进入游戏，在「设置 / 福利 / 礼包 / 活动」里找到<b>兑换码输入框</b>，粘贴后点确认即可；如果游戏里找不到兑换入口，或提示码失效，进售后群报游戏名让客服处理。</p>':''}`);
const gallery=g=>g.welfare.length?sec('welfare',hd('福利长图',g.welfare.length+' 张 · 点开看高清大图'),`<div class="wl w${Math.min(3,g.welfare.length)}">${g.welfare.map((w,i)=>`<button type="button" data-lb="${i}" aria-label="查看福利长图 ${i+1}"><span class="pi"${w.ph?` style="background-image:url(${esc(w.ph)})"`:''}><img src="${esc(w.thumb)}" data-full="${esc(w.src)}"${w.originalSrc&&w.originalSrc!==w.src?` data-raw="${esc(w.originalSrc)}"`:''}${w.size?` data-sz="${w.size[0]}x${w.size[1]}"`:''} alt="${esc(w.caption||g.name+'福利图片 '+(i+1))}" decoding="async"></span><span class="fr"></span><em>${esc(w.caption||'第 '+(i+1)+' 张')}</em></button>`).join('')}</div>`):'';
const first=g=>{const f=g.firstBuy;if(!f)return '';const r=f.unit==='reached';return sec('fy-firstbuy',hd(r?'从这一档累充开始':'第一笔推荐','本服小额起步'),`<div class="pn fb">${mt(hot(price(f)),'span','pr')}<h3>${hot(esc(f.name))}</h3><p>${hot(esc(f.snippet))}</p>${pay(g,'x')?`<p class="tx">${r?'累计充到 ':'第一笔从小额开始：'}${esc(price(f))} 先把这些拿到手，用完再决定下一步。</p>`:''}<div class="rw">${pay(g,'去充值 '+price(f))}<a class="lk2" href="${f.row!=null?'#guide-row-'+f.row:g.welfare.length?'#welfare':'#fy-welfare-packs'}">看攻略原文</a></div></div>`)};
const packs=g=>{const L=(g.sales||[]).filter(s=>s.row==null),C=(g.tierCards||[]).filter(c=>c.row==null);if(!L.length&&!C.length)return '';const inC=new Set(C.flatMap(c=>c.tiers.map(t=>t.name)));return sec('fy-welfare-packs',hd('福利图里的礼包','价格与内容以福利图为准'),C.map(c=>tiers(g,c)).join('')+`<div class="pn gx">${L.filter(s=>!inC.has(s.name)).map(s=>`<div class="tier"><p><span class="amt">${hot(price(s))}</span> ${hot(esc(s.name))}</p><p>${hot(esc(s.snippet||''))}</p>${tb(g,s)}</div>`).join('')}</div>`)};
/* 滚动人数：N 人已购（演示数字，工作台预览口径；正式页不显示）。买家口径统一「人已购」，不写「人已达成」。 */
const sold=s=>s.count==null?'':`<span class="bs${/(累计充值|\d+(?:\.\d+)?\s*(?:万元|元))/.test(s.name)?' hot':''}"><b class="bn" data-sale="${esc(s.name)}" data-n="${s.count}">${Number(s.count).toLocaleString('zh-CN')}</b> 人已购</span>`;
const tb=(g,s)=>{const b=pay(g,'去充值','go');return b?`<div class="tb"><span class="pl">${line(s)}</span>${sold(s)}${b}</div>`:''};
/* 起步与养成 */
const gc=v=>String(v||'').split(/[；。]/).filter(s=>s.trim()&&!/图未|未注明|原攻略写|若游戏确认|不推算|不承诺|计量口径|该段未|尚未核对|资料未|不从其他|福利图没有写|图明确的是/.test(s)).map(s=>s.replace(/^图示|^图上|^图列/,'').replace(/福利图中的/g,'').trim()).join('；');
const src=a=>{const s=new Set(),b=(a||[]).filter(x=>!s.has(x.index)&&s.add(x.index));return b.length?`<div class="sr2">${b.map(x=>`<button type="button" class="copy-value" data-lb="${x.index}">查看福利详情${b.length>1?' '+(x.index+1):''} ↗</button>`).join('')}</div>`:''};
const cond=a=>{const l=(a||[]).map(gc).filter(Boolean);return l.length?`<ul class="cn">${l.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>`:''};
const act=(g,k)=>{const q=g.qq,L=g.links;if(k==='crown'||k==='transfer'){const c=k==='crown',f='游戏：'+g.name+'\n咨询：'+(c?'冠名资格':'转区资格')+'\n目标区服：\n角色ID：\n'+(c?'本区实付/累计记录：\n':'老区游戏及区服：\n老区实付（人民币）：\n新区实付（人民币）：\n')+'说明（请勿填写密码或验证码）：';return `<div class="rw">${q?`<a class="btn s p" href="${esc(q.url)}" ${X}>${c?'进群问冠名':'进群申请转区'}</a>`:''}${copyB(f,'复制'+(c?'冠名':'转区')+'申请信息')}</div>`}
if(L.recharge){const p=L.download?'download':L.register?'register':'';return `<div class="rw"><a class="btn s p" href="${esc(L.recharge)}" ${X}>去充值 →</a>${p?`<a class="lk2" href="${esc(L[p])}" ${X}>还没进服？先${p==='download'?'下载游戏':'注册账号'}</a>`:''}</div>`}
const p=L.download?'download':L.register?'register':'';return `<div class="rw">${p?`<a class="btn s p" href="${esc(L[p])}" ${X}>${p==='download'?'下载游戏 · 进服领取':'注册账号 · 进服领取'}</a>`:'<a class="lk2" href="#guide">看详细攻略</a>'}</div>`};
const offer=(g,o)=>{const w=gc(o.reward),im=gc(o.immediate),d=gc(o.daily),to=/原攻略写|若游戏|图未|未列/.test(o.total||'')?'':gc(o.total),y=o.key==='long'?'':gc(o.why);return `<article class="pn of"><em>${o.key==='long'?(d?'每天上线，记得领取':'按养成需要选择'):'按主力需要选这一项'}</em><h3>${esc(o.label)}</h3>${w&&!o.daily?`<p class="rwd">${esc(w)}</p>`:''}${y?`<p>${esc(y)}</p>`:''}${im||d?`<dl>${im?`<dt>购买即得</dt><dd>${esc(im)}</dd>`:''}${d?`<dt>每天领取</dt><dd>${esc(d.replace(/^每天/,''))}</dd>`:''}${o.days?`<dt>领取天数</dt><dd>${esc(o.days)}天</dd>`:''}${to?`<dt>全部领完</dt><dd>${esc(to)}</dd>`:''}</dl>`:''}${cond(o.conditions)}${src(o.sources)}${act(g,o.key)}</article>`};
const panel=(g,k)=>{const x=g.growth,O=x.offers.filter(o=>o.key===k),d=x[k];if(k==='small'){const f=gc(x.free.text);return `<article class="pn of"><h3>免费起步</h3><p>${esc(f||(g.codes.length?'先进服领兑换码，再按攻略培养主力。':'按本服攻略开局，先把日常资源领齐。'))}</p>${src(x.free.sources)}<a class="lk2" href="${g.codes.length?'#cdk':g.welfare.length?'#welfare':'#guide'}">${g.codes.length?'去复制兑换码':'看开局攻略'}</a></article>`+O.map(o=>offer(g,o)).join('')}if(k==='long')return O.map(o=>offer(g,o)).join('');if(!d)return '';const un=(d.conditions||[]).some(s=>/计量口径|计量单位|未标.*币|未.*人民币单位/.test(s));return `<article class="pn of"><h3>${esc(un?'本服冠名与专属权益':d.label)}</h3><p class="rwd">${esc(gc(d.reward))}</p>${cond(d.conditions)}${d.calculator?`<fieldset class="calc" data-calc="${esc(d.calculator)}"><legend>算算能补多少平台币</legend><label>老区累计实付（元）<input data-old type="number" inputmode="decimal" min="0" step="0.01" placeholder="例如 1200"></label><label>新区实付（元）<input data-new type="number" inputmode="decimal" min="0" step="0.01" placeholder="例如 1200"></label><output role="status">填好两个金额，就能看到预计补偿。</output></fieldset>`:''}${src(d.sources)}${act(g,k)}</article>`};
const ladder=g=>{const S=(g.sales||[]).filter(s=>s.price!=null).sort((a,b)=>a.price-b.price);if(S.length<2)return '';const rec=g.firstBuy,isRec=s=>!!(rec&&s.name===rec.name&&s.price===rec.price),yuan=v=>String(Math.round(v*100)/100),C=s=>cum(s),row=(s,prev)=>{const tag=isRec(s)?'推荐起步':prev?(C(s)?'比 '+price(prev)+' 档高 ¥'+yuan(s.price-prev.price):'比 '+price(prev)+' 档多花 ¥'+yuan(s.price-prev.price)):(C(s)?'这一档起步':'起步档');return `<div class="ldr${isRec(s)?' on':''}"><div class="ldt"><strong>${hot(price(s))}</strong><em>${esc(tag)}</em></div><div class="ldn"><span class="ldk">${tierKind(s)}</span>${hot(esc(s.name))}</div><div class="ldp">${line(s)}</div><div class="lda">${sold(s)}${pay(g,(C(s)?'累计到 ':'去充值 ')+price(s),'go')}</div></div>`};const head=S.slice(0,3),rest=S.slice(3),rows=head.map((s,i)=>row(s,i?head[i-1]:null)).join(''),more=rest.length?`<details class="ldx"><summary>展开全部真实档位（还有 ${rest.length} 档）</summary>${rest.map((s,i)=>row(s,i?rest[i-1]:head[head.length-1])).join('')}</details>`:'';const kinds=[...new Set(S.map(tierKind))],note=kinds.length>1?'<br>档位类型已标在名称前；「累充／累计」是累计达标档，不是单笔购买。':'';return `<div class="ldw"><div class="ldh2"><b>从 ${price(S[0])} 到 ${price(S[S.length-1])}，按真实档位往上选</b><span>${LH[payKind(g)][1]}</span></div>${rows}${more}<p class="nt">价格、奖励与人数都来自本页资料；按自己的需要选一档，不必买最高档。${note}</p></div>`};
const routes=g=>{const x=g.growth,L=ladder(g);if(!x&&!L)return '';const T=x?[['small',x.offers.some(o=>o.key==='small')?'免费 / 先试一笔':'免费起步'],['long','长期养成'],['crown','冠名目标'],['transfer','老区转服']].filter(t=>t[0]==='small'||(t[0]==='long'?x.offers.some(o=>o.key==='long'):!!x[t[0]])):[],o=x&&(x.offers.find(o=>o.key==='small')||x.offers[0]),why=o&&o.key==='small'?gc(o.why):'';const old=x?`<div class="ldcap">开局怎么玩，先看这里</div><p class="ldp"><b>${esc(x.headline)}</b>${why?`<span>${esc(why)}</span>`:''}</p>${T.length>1?`<div class="tp" role="tablist">${T.map((t,i)=>`<button type="button" role="tab" data-rt="${t[0]}" aria-selected="${!i}"${i?'':' class="on"'}>${t[1]}</button>`).join('')}</div>`:''}${T.map((t,i)=>`<div class="ofs" data-rtp="${t[0]}"${i?' hidden':''}>${panel(g,t[0])}</div>`).join('')}`:'';
return sec('play-routes',hd(L?'充值路线 · 一步一步选':'开局怎么玩，先看这里',L?LH[payKind(g)][0]:''),L+old,'mv-top')};
const lab=r=>{const v=String(r.text||'').replace(/\s+/g,' ').trim();return v.length>32?v.slice(0,32)+'…':v};
const V='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 9 7 7 7-7"/></svg>';
const sums=g=>{const e=g.experience||{},s=new Set(),A=[...(e.free||[]),...(e.topics||[]).flatMap(t=>t.rows),...Object.values(e.platforms||{}).flat()].filter(r=>!s.has(r.index)&&s.add(r.index));return A.length?sec('fy-guide-summaries',hd('本服要点','点开查看'),A.map(r=>`<details id="fy-summary-${r.index}"><summary><span>${esc(lab(r))}</span>${V}</summary><p>${esc(r.text)}</p><a class="lk2" href="#guide-row-${r.index}">查看详细攻略</a></details>`).join(''),'dt'):''};
const topic=(g,t)=>{const M=((g.growth||{}).offers||[]).filter(o=>(o.topics||[]).includes(t.key)&&(o.matches||[]).some(k=>t.rows.some(r=>r.text.includes(k))));return t.rows.map(r=>`<a href="#fy-summary-${r.index}">${esc(lab(r))} <span>查看说明</span></a>`).join('')+(M.length?`<div class="mt2"><b>正好缺这项资源？</b>${M.map(o=>`<p>${esc(o.label)}：${esc(gc(o.reward))}</p>${g.links.recharge?`<a class="lk2" href="${esc(g.links.recharge)}" ${X}>去充值 →</a>`:`<a class="lk2" href="#play-routes" data-jump="${o.key}">看看怎么领 →</a>`}`).join('')}</div>`:'')};
const topics=g=>{const T=(g.experience||{}).topics||[];return T.length?sec('problem-help',hd('遇到卡点','先找对应解法'),`<div class="tp" role="group">${T.map((t,i)=>`<button type="button" data-tp="${i}"${i?'':' class="on"'}>${esc(t.label)}</button>`).join('')}</div>${T.map((t,i)=>`<div class="rf" data-tpc="${i}"${i?' hidden':''}>${topic(g,t)}</div>`).join('')}`):''};
/* 攻略正文：一行不少，按原来的顺序 */
const ch=(t,ix)=>{const m=/^([一二三四五六七八九十]+)\s*、\s*([\s\S]*)$/.exec(t),no=m?m[1]+'、':'';let a=m?m[2]:t,b='';const k=/^([^：:（]{2,14})([：:][\s\S]+)$/.exec(a)||/^([^（]{2,14})(（[\s\S]+)$/.exec(a);if(k){a=k[1];b=k[2].replace(/^[：:]\s*/,'')}return `<div class="ch${[...a].length>13?' lg':''}"><h3 id="guide-row-${ix}">${no?`<em>${no}</em>`:''}${mt(a)}${b?`<small>${esc(b)}</small>`:''}</h3></div>`};
const guide=g=>{const R=g.readingGuide||g.guide;let o='',on=0;const op=()=>{if(!on){o+='<div class="pn gx">';on=1}},cl=()=>{if(on){o+='</div>';on=0}};
R.forEach((r,i)=>{if(typeof r==='string')r={text:r};r=r||{};const ix=r._index==null?i:r._index,id=` id="guide-row-${ix}"`,S=(g.sales||[]).filter(s=>s.row===ix).map(s=>tb(g,s)).join(''),E=(g.copyItems||[]).filter(c=>!g.codes.some(k=>k.code.toUpperCase()===c.value.toUpperCase())&&has(rt(r),c.value)).map(c=>copyB(c.value,/模板/.test(c.label)?'复制'+c.label:'复制 '+c.value)).join(''),tail=S+(E?`<div class="inl">${E}</div>`:''),C=(g.tierCards||[]).filter(c=>c.row===ix).map(c=>tiers(g,c)).join('');
if(r._historical){op();o+=`<details class="his"${id}><summary>历史活动 · 已结束，点开查看原记录</summary><p>${paint(safe(rt(r)))}</p>${tail}</details>`;return}
if(r.day||r.title){cl();o+=C;o+=r.title?ch(safe((r.day?r.day+' ':'')+r.title),ix):`<div class="ch"><h3${id}>${mt(safe(r.day))}</h3></div>`;if(r.text||tail){op();o+=(r.text?`<p>${paint(safe(r.text))}</p>`:'')+tail}return}
const t=safe(r.text||''),k=cls(t);if(k==='sec'){cl();o+=ch(t,ix)+C;if(tail){op();o+=tail}return}
if(C){cl();o+=C}op();o+=S?`<div class="tier"${id}><p>${paint(t)}</p>${tail}</div>`:`<p${k==='gold'?' class="gold"':''}${id}>${paint(t)}</p>${tail}`});cl();
const up=(g.experience||{}).updatedAt;return sec('guide',hd('游戏攻略',up?'资料更新 '+new Date(up).toLocaleDateString('zh-CN',{timeZone:'Asia/Shanghai'}):''),o+(g.growth?`<div class="tr"><p>下一步 · 按自己的目标继续</p>${pay(g,'看好了，去充值','btn p')||'<a class="lk2" href="#play-routes">看礼包怎么领 →</a>'}</div>`:''))};
const help=g=>{const q=g.qq,L=g.links,tp=/账号.*密码|账号：区服：问题/.test(g.guide.map(rt).join(' ')),go=(t,d,u,a)=>`<li><div><b>${esc(t)}</b>${d?`<small>${esc(d)}</small>`:''}</div><a class="btn s" href="${esc(u)}" ${X}>${esc(a||'打开')}</a></li>`;
const E=(L.downloadBackup?go(L.downloadBackupLabel||'备用下载',L.downloadBackupSub||'主下载打不开就换这条通道',L.downloadBackup):'')+(L.vpn?go('页面打不开／游戏下载不了？试试爱加速','注册页、下载页打不开，或游戏下载不了时：下载并安装爱加速 → 登录并连接一条国内线路 → 返回原页面重新打开或下载。仍失败请联系售后群。',L.vpn,'下载爱加速'):'')+g.extras.map(x=>go(x.label,'',x.url)).join('');
return sec('help',hd('官方售后群',q&&q.sub||'链接失效 · 防失联 · 找客服'),`<div class="pn tx"><b>链接打不开？进群找客服</b><p>游戏会不定期更新，注册、下载或充值入口可能调整。遇到页面打不开、游戏下载不了，请进售后群报游戏名，让客服协助确认当前入口。</p>${tp?'<p style="margin-top:12px">售后反馈请填写区服、角色与问题，充值问题可附订单记录。无需提供登录密码、验证码或支付密码。</p>':''}<div class="rw">${q?`<a class="btn s p" href="${esc(q.url)}" ${X}>进群</a>`:''}${tp?copyB('区服：\n角色ID：\n账号（非密码）：\n问题说明：\n订单号（充值问题时填写）：','复制售后反馈模板','btn s'):''}</div></div>${E?`<ul class="pn en">${E}</ul>`:''}<p class="nt"><b>防骗提醒</b>：注册、下载、领码只走本页按钮与游戏内官方入口。任何群里或私聊喊「折扣代充」「送码让你转账加好友」的都是骗子——兑换码全免费，凡先收费的都是骗子。${q?'<br>官方售后群只处理售后、群内不产生任何充值。':''}<br>所有福利、价格与奖励以游戏内实际为准，最终解释权归游戏方所有。</p><p class="nt">${esc(g.slogan)}<br>${esc(g.bottom)}</p>`)};
/* ---- 进阶 4 · 殿堂大师版：冠名解析、首屏防丢单工具区与小白四阶总览（SSR 与前端共用同一份纯函数） ---- */
const isExp=s=>/(?:10\s*月\s*1\s*日|10\s*月\s*3\s*日|国庆冠名|国庆公测|国庆限时|双12限时|双十二|2024年|2025年)/.test(String(s||''));
const parsePrice=s=>{if(s&&s.price!=null&&!isNaN(Number(s.price)))return Number(s.price);const txt=String((s&&(s.name||''))+' '+(s&&(s.snippet||s.pitch||''))||''),m=txt.match(/(?:^|[：:（(\s])(\d+(?:\.\d+)?)\s*元(?:闪金券|礼包|档|直充|周卡|月卡|卡)/);return m?Number(m[1]):null};
const priceTxt=t=>String(t.priceLabel||(t.price!=null?'¥'+t.price:'特权卡'));
const spendGroup=t=>t.price==null||t.price<=98?'small':t.price<=648?'mid':'big';
const validCodes=g=>{const a=(g&&g.codes)||[],f=a.filter(c=>!isExp((c.desc||'')+' '+(c.code||'')));return f.length?f:a};
const payUrl=g=>(g&&g.links&&(g.links.recharge||(g.payFallback&&g.payFallback.url)))||'';
const collectTiers=g=>{if(!g)return [];const seen=new Set(),out=[],add=(s,rec)=>{if(!s||!s.name||seen.has(s.name))return;seen.add(s.name);const p=parsePrice(s);out.push({name:s.name,price:p,priceLabel:s.priceLabel||(p!=null?'¥'+p:''),snippet:s.snippet||s.pitch||'包含本服核心成长资源，按需选购',count:s.count!=null?Number(s.count):null,rec:!!rec})};if(g.firstBuy)add(g.firstBuy,1);(g.sales||[]).slice().sort((a,b)=>(b.count||0)-(a.count||0)).forEach(s=>add(s,0));(g.tierCards||[]).forEach(c=>(c.tiers||[]).forEach(t=>add(t,0)));return out};
const parseCrownAmt=txt=>{const re=/(?:累充|累计实充|累计充值|累计消费|单日充值|首充|充值满|消费满|消费达|达到|满|充|消费|实充|达)?\s*([0-9][0-9,]*(?:\.\d+)?)\s*(万|w|W|元|平台币)/g;let m;while((m=re.exec(String(txt||'')))){const num=Number(m[1].replace(/,/g,'')),u=m[2],v=/[万wW]/.test(u)?num*10000:num;if(v>=500&&v<=500000)return m[1]+(/[wW]/.test(u)?'万':u)}return ''};
const extractCrown=g=>{if(!g)return null;const rules=[],gifts=[];let badge='联系客服查门槛',th='',rowIdx=null,hasReal=false;
 if(g.growth&&g.growth.crown){const c=g.growth.crown;if(!isExp((c.label||'')+' '+(c.reward||''))){hasReal=true;th=parseCrownAmt(c.label||'')||parseCrownAmt(c.reward||'');if(c.reward)gifts.push(c.reward.trim())}}
 const rows=g.readingGuide||g.guide||[];let active=0,skip=false;
 for(let i=0;i<rows.length;i++){const r=rows[i],t=(typeof r==='string'?r:[r.day,r.title,r.text].filter(Boolean).join(' ')).replace(/\s+/g,' ').trim();if(!t)continue;
  const isMajor=/^[一二三四五六七八九十]+、|^【[^】]{2,20}】$/.test(t);
  if(isMajor){if((r&&r._historical)||isExp(t)){active=0;skip=true;continue}skip=false}
  if(skip||(r&&r._historical)||isExp(t))continue;
  if(/^(?:30秒速读|防骗提醒|步骤\d|大氪总结|四、充值必看|五、现在就做)/.test(t)){active=0;continue}
  if(/起号\s*\+\s*充值\s*\+\s*冠名/.test(t)||/^[一二三四五六七八九十]+、.*(?:返利与|顶配与|起号)/.test(t)){active=0;continue}
  if(isMajor&&!/冠名/.test(t)){active=0;continue}
  const trig=/冠名/.test(t)&&(isMajor||t.length<=28||/^(?:【区服冠名】|10,000元大区冠名|充值满|首个|新区冠名|单日充值|永久冠名|区服冠名|累计充值.*冠名|山头冠名)/.test(t));
  if(trig){hasReal=true;active=4;if(rowIdx==null)rowIdx=r&&r._index!=null?r._index:i;if(!th)th=parseCrownAmt(t);if(!isMajor&&t.length>14){if(/奖励|代金券|平台币|称号|头像框|神装|宝箱|装备|古宝|符石|×\d|＋|\+/.test(t)&&!gifts.includes(t))gifts.push(t);else if(/首个|第一名|单日|累计|超过|顶替|合区|更改|永久|4-6字/.test(t)&&!rules.includes(t))rules.push(t)}continue}
  if(active>0){if(/^(?:单日消费|累计消费|小氪|中氪|大氪|\d+元(?:特惠|代金|进阶|直充))/.test(t)&&!/冠名|定制称号/.test(t)){active=0;continue}active--;if(!th&&/冠名/.test(t))th=parseCrownAmt(t);if(/^[＋+]|冠名奖励|专属外观|海量材料|定制称号|代金券|平台币|称号|头像框|气泡|神装|五件装备|古宝|符石|任选箱|额外送|还返|增伤|玄女戒|龙铠|×\d/.test(t)){if(!gifts.includes(t)&&gifts.length<3)gifts.push(t)}else if(/冠名/.test(t)&&/首个|第一名|单日|累计|超过|顶替|合区|更改|永久|4-6字|联系客服|申请/.test(t)){if(!rules.includes(t)&&rules.length<2)rules.push(t)}}}
 if(hasReal&&th)badge=th+'起冠名';else if(hasReal)badge='本服开放冠名';
 const cg=gifts.map(s=>s.replace(/^[＋+]\s*/,'').replace(/^充值满\s*[0-9,]+\s*元\s*服务器冠名[：:]\s*/,'').trim()).filter(Boolean),cr=rules.map(s=>s.replace(/不买代价[：:].*$/,'').trim()).filter(Boolean);
 return {badge,thresholdTxt:th,giftLines:cg,ruleLines:cr,hasReal,rowIdx,tpl:'游戏：'+g.name+'\n咨询：区服冠名门槛与赠送豪礼\n目标区服：\n角色ID：\n本区累计实充金额：\n说明（请勿填写密码或验证码）：',hasWelfare:!!(g.welfare&&g.welfare.length)}};
const crownCard=g=>{const cr=extractCrown(g),qUrl=g.qq&&g.qq.url,pUrl=payUrl(g);
 const btn1=qUrl?`<a class="cbtn1" href="${esc(qUrl)}" ${X}>👑 进群申请冠名 →</a>`:pUrl?`<a class="cbtn1" href="${esc(pUrl)}" ${X}>前往本服充值 →</a>`:'';
 const how=cr.thresholdTxt?`不限买哪几档，本服累计实充满 <b>${esc(cr.thresholdTxt)}（上不封顶）</b>即可找客服申请，把区名改成你的专属名字并领全套冠名豪礼！`:'不限买哪几档，本服累计实充达到冠名门槛<b>（上不封顶）</b>即可找客服申请，具体门槛与赠送福利点下方查福利图或直接问客服！';
 let gh='';
 if(cr.giftLines.length){const joined=cr.giftLines.join(' '),dense=joined.length>110;if(cr.giftLines.length===1&&cr.giftLines[0].includes('＋')&&cr.giftLines[0].length<=90){const it=cr.giftLines[0].split(/[＋+]/).map(x=>x.trim()).filter(Boolean);gh=`<div class="mv-cr-blk gift"><div class="mv-cr-bt">🎁 冠名赠送福利 / 豪礼</div><div class="mv-cr-chips">${it.map(x=>`<span>✦ ${esc(x)}</span>`).join('')}</div></div>`}else gh=`<div class="mv-cr-blk gift${dense?' dense':''}"><div class="mv-cr-bt">🎁 冠名赠送福利 / 豪礼</div>${cr.giftLines.map(l=>`<p>• ${esc(l)}</p>`).join('')}</div>`}
 else gh='<div class="mv-cr-blk gift"><div class="mv-cr-bt">🎁 冠名赠送福利 / 豪礼</div><p>本服冠名专属豪礼与当前区服门槛，可点下方「看福利图」核对，或直接进售后群联系客服查询！</p></div>';
 const rb=cr.ruleLines.length?`<div class="mv-cr-blk dense"><div class="mv-cr-bt">📋 本服申请与顶替说明</div>${cr.ruleLines.map(l=>`<p>${esc(l)}</p>`).join('')}</div>`:'';
 const wb=cr.hasWelfare?'<button type="button" class="cbtn2" data-open-wel>🖼️ 看福利图</button>':'';
 return `<div class="mv-crown-card"><div class="mv-cr-hd"><h3>👑 区服冠名特权</h3><span class="mv-cr-badge">${esc(cr.badge)}</span></div><div class="mv-cr-plain"><div><b>👑 什么是冠名？整个区你说了算！</b><br>可以把这个区的服务器名字<b>改成你自定义的名字（想叫什么就叫什么，以你的名字来命名整个区）</b>，全服所有玩家进区第一眼都看到你的名字！</div><div class="sub"><b>怎么拿：</b>${how}</div></div>${gh}${rb}<div class="mv-cr-acts">${btn1}${wb}<button type="button" class="cbtn2" data-copy-crown>复制申请模板</button></div></div>`};
const crownRoad=g=>{const tiers=collectTiers(g),cr=extractCrown(g),sCnt=tiers.filter(t=>spendGroup(t)==='small').length,mCnt=tiers.filter(t=>spendGroup(t)==='mid').length,bCnt=tiers.filter(t=>spendGroup(t)==='big').length;
 return sec('crown-zone','',`<div class="mv-road"><div class="mv-road-h"><b>🏆 小白通关路线 · 从小氪到冠名一眼看懂</b><span>点任意阶段秒进对应档位，中/大氪默认含前面拉满</span></div><div class="mv-road-g"><button type="button" class="mv-step" data-rz="small"><div class="mv-step-t"><strong>⚡ 小氪起步</strong><em>≤¥98 · ${sCnt}档</em></div><p>进服先拿高性价比起步礼</p></button><button type="button" class="mv-step" data-rz="mid"><div class="mv-step-t"><strong>🔥 中氪进阶</strong><em>99-648 · ${mCnt?mCnt+'档':'叠购'}</em></div><p>先拉满小氪，再补主力包</p></button><button type="button" class="mv-step" data-rz="big"><div class="mv-step-t"><strong>💎 大氪冲榜</strong><em>¥648+ · ${bCnt?bCnt+'档':'累充'}</em></div><p>小+中氪全拉满再冲高阶</p></button><button type="button" class="mv-step cr" data-rz="crown"><div class="mv-step-t"><strong>👑 冠名特权</strong><em>${esc(cr.badge)}</em></div><p>任意累充达标上不封顶领豪礼</p></button></div>${crownCard(g)}</div>`,'mv-crown-sec')};
const deck=g=>{if(!g)return '';const tiers=collectTiers(g),vc=validCodes(g),topCnt=tiers.reduce((m,t)=>Math.max(m,t.count||0),0),url=payUrl(g),bak=g.links&&g.links.downloadBackup,ex=g.extras||[];
 const fmt=n=>Number(n||0).toLocaleString('zh-CN');
 const pair=`<div class="mv-pair${vc.length?'':' one'}"><button type="button" class="mv-btn-tier" data-mv-tier>🔥 热充档位${topCnt?`<em>${fmt(topCnt)}人</em>`:''}</button>${vc.length?`<button type="button" class="mv-btn-cdk" data-mv-cdk>🎁 领福利码<em>${vc.length}个</em></button>`:''}</div>`;
 const us=[];if(url)us.push(`<a class="mv-ucard chg" href="${esc(url)}" ${X}>💳 官方直充</a>`);if(bak)us.push(`<a class="mv-ucard bak" href="${esc(bak)}" ${X}>⚡ ${esc((g.links&&g.links.downloadBackupLabel)||'备用下载')}</a>`);ex.slice(0,2).forEach(e=>us.push(`<a class="mv-ucard bak" href="${esc(e.url)}" ${X}>🔗 ${esc(e.label)}</a>`));
 const util=us.length?`<div class="mv-util">${us.join('')}</div>`:'';
 const strip=tiers.length?`<div class="mv-strip"><div class="mv-sh"><b>🔥 本服热充实时看</b><div class="mv-sh-r"><button type="button" class="cr-b" data-go-cr>👑 冠名</button><button type="button" data-go-all>全部 ${tiers.length} 档 ▸</button></div></div><div class="mv-sr">${tiers.slice(0,5).map((t,i)=>`<button type="button" class="mv-sc${i===0?' hot':''}" data-go-all><div class="mv-sc-t"><strong>${esc(priceTxt(t))}</strong><span>${i===0?'最多人充':'热门'}</span></div><div class="mv-sc-n">${esc(t.name)}</div>${t.count!=null?`<span class="bs${i===0?' hot':''}"><b class="bn" data-sale="${esc(t.name)}" data-n="${t.count}">${fmt(t.count)}</b> 人已购</span>`:''}</button>`).join('')}</div></div>`:'';
 return pair+util+strip};
window.M4={isExp,parsePrice,priceTxt,tierKind,spendGroup,validCodes,payUrl,collectTiers,extractCrown,crownCard,deck};
return g=>crownRoad(g)+routes(g)+first(g)+lucky(g)+codes(g)+gallery(g)+packs(g)+sums(g)+topics(g)+guide(g)+help(g)})();
/* 游戏页顶部：邀请码、找客服、爱加速攻略。只拼文字，不碰页面——发布时也用它先把内容写进网页 */
window.HEAD=x=>{const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'),X='target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer"';
 const warnSvg='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#ff3b30" stroke="#ffb4a8" stroke-width="1" stroke-linejoin="round" d="M10.3 3.3 1.7 18.2a2 2 0 0 0 1.7 3h17.2a2 2 0 0 0 1.7-3L13.7 3.3a2 2 0 0 0-3.4 0Z"/><path fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" d="M12 9.2v4.6"/><circle cx="12" cy="17.2" r="1.35" fill="#fff"/></svg>';
 const warn=solo=>`<div class="fy-warn${solo?' solo':''}" role="note"><div class="fy-wh"><i class="fy-wi">${warnSvg}</i><em class="fy-wb">重点提醒</em></div><div class="fy-wt"><strong>请在本网站注册，其他地方注册无售后！</strong><strong>充值前请找客服查询是否本站注册！</strong></div></div>`;
 const inv=(x.v?`<div class="mv-inv-main"><div class="mv-inv-top"><span>本服邀请码</span><b>${esc(x.v)}</b></div><em class="mv-guard-tag">售后凭证 · 注册前先复制上方邀请码</em></div><button class="btn s p" type="button" data-copy="${esc(x.v)}">复制邀请码</button>${warn(0)}`:warn(1))+(x.vm.length?`<small>攻略中的推广 / 邀请信息：${x.vm.map(v=>`<button type="button" class="copy-value" data-copy="${esc(v[1])}">复制 ${esc(v[0])} ${esc(v[1])}</button>`).join('')}</small>`:'');
 const vp=`链接打不开？<a href="${esc(x.q)}" ${X}>进群找客服</a>${x.vp?`<br>页面打不开／游戏下载不了？<a href="${esc(x.vp)}" ${X}>下载爱加速</a>`:''}`;
 const ajs=x.vp?`<details class="ajs"><summary><span class="at">爱加速使用攻略 · 打不开就照这个来</span><span class="tg" aria-hidden="true"></span></summary><p class="ajs-tip"><b>免费用，不用充钱</b>：爱加速每天有 20 分钟免费使用时间，每天都能用。咱们只是换个线路把页面打开，20 分钟完全够用，不用花钱买套餐。</p><ol><li>点上面「下载爱加速」，下载并安装爱加速 App，<b>安卓、苹果都有</b>。</li><li>打开爱加速，注册并登录自己的账号。</li><li>在线路列表里选一条「<b>国内</b>」线路，点连接。</li><li>连接成功后<b>回到本页面</b>，重新点「注册」或「下载游戏」按钮。</li><li>一条线路打不开就<b>换另一条再试</b>，多换几条基本都能解决。</li><li>还是不行：进群找客服，<b>报游戏名</b>协助处理。</li></ol><button class="ajs-x btn s" type="button">收起攻略</button></details>`:'';
 return {inv,vp,ajs}};
/* 独立分组专属模板（special === 'v3'）：版本 3 紫金开头（4页轮播+操作与CDK/邮箱面板）+ 版本 2 底部（极速3步+简介与系统要求），其余游戏完全不走这里 */
window.SP3=(x,g,slides)=>{const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'),X='target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer"';
 const list=Array.isArray(slides)&&slides.length?slides:[x.i].filter(Boolean),codes=Array.isArray(g&&g.codes)?g.codes:[],dl=x.d||'',q=x.q||(g&&g.qq&&g.qq.url)||'';
 const lines=(g&&(g.readingGuide||g.guide)||[]).map(r=>typeof r==='string'?r:(r&&r.text)||'').map(s=>String(s||'').trim()).filter(Boolean);
 const car=`<div class="sp3-car" data-sp3-car><div class="sp3-head"><img src="${esc(x.i)}" alt="${esc(g.name)}"><div class="sp3-hi"><h1>${esc(g.name)}</h1><p>${esc(x.l||g.sell||'专属安卓直装版')}</p></div><span class="sp3-pill">✨ 仅限安卓</span></div><div class="sp3-stage"><div class="sp3-track" data-sp3-track>${list.map((u,i)=>`<div class="sp3-slide"><img src="${esc(u)}" alt="${esc(g.name)} 宣传图 ${i+1}" draggable="false"${i?' loading="lazy"':' fetchpriority="high"'} decoding="async"></div>`).join('')}</div></div>${list.length>1?`<div class="sp3-dots" role="tablist" aria-label="切换展示图">${list.map((_,i)=>`<button type="button" role="tab" data-sp3-dot="${i}" class="${i?'':'on'}" aria-selected="${!i}" aria-label="第 ${i+1} 页"></button>`).join('')}</div>`:''}</div>`;
 const dlBtn=dl?`<a class="sp3-dl" href="${esc(dl)}" ${X}>⚡ ${esc(x.dl||'立即注册下载（仅安卓）')}</a>`:`<span class="sp3-dl off">⚡ 安卓下载入口整理中</span>`;
 const perkR=codes.length?`<b>🎁 ${codes.length} 组专属 CDK</b><small>下方一键复制</small>`:`<b>📬 免码直发邮箱</b><small>上线自动发邮箱</small>`;
 const reward=codes.length?`<div class="sp3-cdks">${codes.map(c=>`<div class="sp3-cdk"><div><code>${esc(c.code)}</code><small>${esc(c.desc||'进服兑换码处粘贴领取')}</small></div><button type="button" class="sp3-cp" data-copy="${esc(c.code)}">复制</button></div>`).join('')}</div>`:`<div class="sp3-mail"><i>📬</i><div><b>无需兑换码 · 上线直发邮箱</b><small>注册安装并创建角色后，打开游戏内邮箱直接一键领取</small></div></div>`;
 const panel=`<div class="sp3-panel">${dlBtn}<div class="sp3-grid2"><div class="sp3-perk"><b>🤖 纯安卓专享</b><small>不支持 iOS 苹果设备</small></div><div class="sp3-perk">${perkR}</div></div>${reward}</div>`;
 const steps=`<div class="sp3-sec"><h2>极速 3 步进服指引</h2><div class="sp3-steps"><div><b>1. 点下载</b><small>安卓打开落地页</small></div><div><b>2. 注册安装</b><small>落地页一体完成</small></div><div><b>3. 领福利</b><small>${codes.length?'粘贴上方兑换码':'打开邮箱直接领'}</small></div></div></div>`;
 const introBody=lines.length?lines.map(l=>`<p>${esc(l)}</p>`).join(''):`<p>本服为独立安卓直装专享版，点击上方下载按钮在落地页一体完成注册与 APK 安装即可畅玩（暂不支持苹果 iOS）。${codes.length?'进服后在兑换码入口粘贴上方专属 CDK 领取福利。':'创角进入游戏后直接打开「邮箱」领取开局福利。'}遇到安装或进服问题可随时进售后群找客服处理。</p>`;
 const intro=`<div class="sp3-sec"><h2>游戏简介与系统要求</h2><div class="sp3-intro">${introBody}</div></div>`;
 const foot=q?`<p class="sp3-foot">链接打不开？<a href="${esc(q)}" ${X}>进群找客服</a></p>`:'';
 const warn='<div class="sp3-warn" role="note"><span class="sp3-wbd"><i aria-hidden="true"></i>社死预警</span><p>本游戏请在没人的地方在玩，如有好兄弟有好奇心请让他在大庭广众的地方玩</p></div>';
 return `<div class="sp3-wrap">${warn}${car}${panel}${steps}${intro}${foot}</div>`};

}catch(e){setTimeout(()=>{throw e})}
try{/* 只在正式站跑：访问统计、人数按天续涨、老收藏搬家、发布后自动换新。工作台预览不带这个文件。
   记录格式和旧站一模一样（主站包/scripts/track.js 的 TRACK_JS，代理页还在用），工作台数据面板不用改。
   旧站换一页就重新加载一次、记一次访问；新版不重载，所以每翻一页补记一次，口径不变。 */
(()=>{const D=document,C=window.FYC,G=window.G;if(!C)return;
/* ---------- 统计 ---------- */
let vid='';try{vid=localStorage.getItem('fyvid')||'';if(!vid){const m=D.cookie.match(/(?:^|; )fyvid=([a-z0-9_-]{1,40})/i);if(m)vid=m[1]}
 if(!vid){vid=Date.now().toString(36)+Math.random().toString(36).slice(2,10);try{localStorage.setItem('fyvid',vid)}catch(_){}try{D.cookie='fyvid='+vid+';max-age=31536000;path=/;SameSite=Lax'}catch(_){}
  /* 存不下来就当没有身份：宁可少一个，也不把一台手机数成好几台 */
  let ok=false;try{ok=localStorage.getItem('fyvid')===vid}catch(_){}if(!ok)try{ok=(D.cookie||'').includes('fyvid='+vid)}catch(_){}if(!ok)vid=''}}catch(_){}
let model='',ready=0,wait=[];
const emit=o=>{try{o.tid=C.tid;if(vid)o.vid=vid;if(model)o.deviceModel=model;navigator.sendBeacon&&navigator.sendBeacon(C.url,JSON.stringify(o))}catch(_){}},
 flush=()=>{ready=1;const q=wait;wait=[];q.forEach(emit)},send=o=>ready?emit(o):wait.push(o);
setTimeout(flush,200);addEventListener('pagehide',flush);
try{const u=navigator.userAgentData;u&&u.getHighEntropyValues?u.getHighEntropyValues(['model']).then(v=>{model=String(v.model||'').slice(0,80);flush()},flush):flush()}catch(_){flush()}
const fx=window.fyTrack=(stage,id,value)=>{if(!/^(search|view|register|download|recharge|growth|lcp|inp|cls)$/.test(stage))return;let g=String(id||'').replace(/[^a-z0-9_-]/gi,'').toLowerCase();g=C.long[g]||g;
 send({type:'click',gid:'fx:'+stage+':'+g+(value==null?'':':'+(innerWidth<768?'m':'d')+':'+Math.min(9999999,Math.max(0,Math.round(value)))),act:'entry'})};
addEventListener('fy:telemetry',e=>{const d=e.detail||{};fx(d.stage,d.gid,d.value)});
let id='';addEventListener('page',e=>{id=e.detail;send({type:'visit',page:G[id]||id==='account'?'g/'+id:id||'home'});if(G[id]||id==='account')fx('view',id)});
D.addEventListener('click',e=>{const T=e.target,a=T&&T.closest&&T.closest('a[href]');if(!a)return;const h=a.getAttribute('href');
 if(h[0]==='#'){const g=h.slice(1);if(!id&&G[g])send({type:'click',gid:g,act:'open'});return}
 if(!/^https?:/i.test(h))return;if(h===C.qq)return send({type:'click',gid:'entry:qqgroup',act:'entry'});
 const x=G[id];if(!x)return;const s=a.dataset,act='r' in s?'register':'d' in s?'download':'p' in s?'recharge':h===x.r?'register':h===x.d||h===x.bk?'download':h===x.p?'recharge':'';
 if(act){send({type:'click',gid:id,act});fx(act,id)}},true);
{const q=D.getElementById('q');let t;if(q)q.addEventListener('input',()=>{clearTimeout(t);if(q.value.trim())t=setTimeout(()=>fx('search',''),500)})}
/* ---------- 「N 人已购」按天续涨：和服务端 gift-demo.js 同一条曲线与「越贵越少、下限 45、绝不倒扣」规则，超过 90 天自动按周期续涨永不停滞 ---------- */
const m=C.grow,delta=(g,now)=>{if(!m||!Array.isArray(g)||g.length<2||g.some(isNaN))return 0;const e=now-m.g0,b=m.at-m.g0;if(!(e>0)||!(b>0))return 0;
 const Dn=Math.floor(e/864e5),sn=Math.floor(e%864e5/6e4),Db=Math.floor(b/864e5),sb=Math.floor(b%864e5/6e4),L=g.length;let n=Dn-Db,s=0;if(n<0)return 0;
 const cyc=Math.floor(n/L),rem=n%L;if(cyc){let sum=0;for(let k=0;k<L;k++)sum+=g[k];s+=cyc*sum}
 for(let k=0;k<rem;k++)s+=g[k];return Math.max(0,Math.round(s+Math.floor(g[rem]*sn/1440)-Math.floor(g[0]*sb/1440)))};
window.GROW=g=>{const now=Date.now(),L=[...(g.sales||[]),...(g.tierCards||[]).flatMap(c=>c.tiers),...(g.firstBuy?[g.firstBuy]:[])].filter(s=>s&&s.count!=null);L.forEach(s=>{s.count+=delta(s.ginc,now);delete s.ginc});
 const P=L.filter(s=>s.price!=null&&isFinite(s.price)).sort((a,b)=>a.price-b.price);let cap=Infinity;for(let i=0;i<P.length;){let j=i,n=Infinity;while(j<P.length&&P[j].price===P[i].price)j++;for(let k=i;k<j;k++){P[k].count=Math.min(P[k].count,cap);n=Math.min(n,P[k].count)}cap=Math.max(45,n-1);i=j}
 return g};
/* ---------- 实时近 7 天在玩人数同步（读收集端轻量 /hot，走浏览器与边缘 3 分钟缓存 + 5 分钟轮询，不耗 D1 读额度） ---------- */
{let lastHot=0;const pullHot=()=>{const now=Date.now();if(now-lastHot<12e4)return;lastHot=now;try{const u=new URL(C.url).origin+'/hot?tid='+encodeURIComponent(C.tid);fetch(u).then(r=>r.ok?r.json():null).then(j=>{if(j&&j.ok&&j.counts&&typeof j.counts==='object'&&Object.keys(j.counts).length){window.FYHOT=j.counts;dispatchEvent(new CustomEvent('fy:hot',{detail:j.counts}))}}).catch(()=>{})}catch(_){}};pullHot();setInterval(()=>D.hidden||pullHot(),3e5)}
/* ---------- 旧站的「最近看过」「收藏」搬过来，玩家不用重新收藏 ---------- */
try{if(localStorage.getItem('fy2f')===null&&localStorage.getItem('fy2r')===null){const o=JSON.parse(localStorage.getItem('fy-player-library-v1')||'{}'),p=a=>(Array.isArray(a)?a:[]).filter(i=>typeof i==='string'&&G[i]);localStorage.setItem('fy2f',JSON.stringify(p(o.favorite)));localStorage.setItem('fy2r',JSON.stringify(p(o.recent).slice(0,12)))}}catch(_){}
/* ---------- 发布了新版：资料马上用新的；整页等玩家没在听歌、没在填表、没开弹层时再换，不打断 ---------- */
let next='';const swap=()=>{if(!next)return;const r=D.getElementById('fy-music')||D.getElementById('fy-music-off'),f=D.getElementById('tf');
 if(r&&r.dataset.musicState==='playing'||D.querySelector('.ov:not([hidden]),#mv-ov:not([hidden])')||f&&[...f.elements].some(i=>i.name&&i.value.trim()))return;
 try{if(sessionStorage.getItem('fyv')===next)return;sessionStorage.setItem('fyv',next)}catch(_){return}const u=new URL(location.href);u.searchParams.set('_v',next);location.replace(u.href)};
const look=()=>fetch('/build-ver.json?_t='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{if(!j||!j.v||j.v===window.VER)return;next=window.VER=String(j.v);window.FRESH&&window.FRESH();if(D.hidden||performance.now()<8e3)swap()}).catch(()=>{});
look();setInterval(()=>D.hidden||look(),6e4);D.addEventListener('visibilitychange',()=>D.hidden?swap():look());addEventListener('page',()=>setTimeout(swap,0));
})();

}catch(e){setTimeout(()=>{throw e})}
try{(()=>{const D=document,H=D.documentElement,$=(s,r=D)=>r.querySelector(s),$$=(s,r=D)=>[...r.querySelectorAll(s)],G=window.G,O=window.O,FZ=/^#t[\d.]/.test(location.hash),calm=matchMedia('(prefers-reduced-motion: reduce)').matches||FZ,sm=calm?'instant':'smooth';
/* 已经在手机里的图，换页或克隆时解好码直接整张露出来，绝不露半截 */
const seen1=r=>$$('img',r).forEach(i=>{if(i.classList.contains('ok')||!i.complete||i.naturalWidth<2)return;if(window._okImg)window._okImg(i);else i.classList.add('ok')});
const app=$('#app'),RT=window.RT,at=id=>RT?(id?'/'+id+'/':'/'):'#'+(id||'home');
const ls=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'[]');localStorage.setItem(k,JSON.stringify(v))}catch(_){return []}};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const X='target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer"';
const w=t=>([...t].reduce((a,c)=>a+(/[\x00-\xff]/.test(c)?.6:1),0)+.4).toFixed(1);
/* ---------- 弹层（搜索、收藏、听歌、福利大图）常驻，只初始化一次 ---------- */
/* 弹层打开时在历史里垫一格：手机按返回只关弹层，不会底下偷偷翻页 */
let last,pad=0,wallBuilt=0;const buildWall=()=>{if(wallBuilt)return;wallBuilt=1;const wh=$('#wh'),wa=$('#wa');if(wh)wh.innerHTML=(window.HOT||[]).filter(i=>G[i]).map(i=>`<li><a href="#${i}"><img src="${esc(G[i].i)}" alt="" loading="lazy" decoding="async">${esc(G[i].n)}</a></li>`).join('');if(wa)wa.innerHTML=O.map(i=>`<li><a class="ga" href="#${i}"><span class="im"><img src="${esc(G[i].i)}" alt="" loading="lazy" decoding="async"></span><b>${esc(G[i].n)}</b></a></li>`).join('');seen1($('#idle'))};
const open=id=>{const o=$('#'+id);if(!o)return;if(o.hidden)last=D.activeElement;if(id==='lib')lib();if(id==='wall')buildWall();$$('.ov').forEach(x=>x.hidden=x!==o);H.style.overflow='hidden';if(!pad){pad=1;try{history.pushState({ov:1},'')}catch(_){pad=0}}const f=id==='wall'?$('#q'):$('[data-x]',o);f&&f.focus({preventScroll:true});dispatchEvent(new CustomEvent('ov',{detail:id}))},
 shut=()=>{if(!$$('.ov').some(o=>!o.hidden))return 0;$$('.ov').forEach(o=>o.hidden=true);H.style.overflow='';dispatchEvent(new CustomEvent('ov',{detail:''}));last&&last.isConnected&&last.focus({preventScroll:true});return 1},
 close=()=>{if(shut()&&pad){pad=0;history.back()}};
addEventListener('popstate',()=>{pad=0;shut()});
const row=(id,m='')=>{const x=G[id];let n=esc(x.n);if(m){const i=x.n.toLowerCase().indexOf(m);if(i>=0)n=esc(x.n.slice(0,i))+'<mark>'+esc(x.n.slice(i,i+m.length))+'</mark>'+esc(x.n.slice(i+m.length))}return `<li><a class="gr" href="#${id}"><img src="${esc(G[id].i)}" alt=""><span><b>${n}</b><small>${esc(x.l)}</small></span><span class="btn s p">进入</span></a></li>`};
const lib=()=>{const f=(k,e)=>{const a=ls(k).filter(i=>G[i]);$(e).innerHTML=a.length?a.map(i=>row(i)).join(''):`<li class="em" style="padding:16px 0">${k==='fy2r'?'进入一款游戏后会记在这里':'在游戏页点右上角的星就能收藏'}</li>`};f('fy2r','#lr');f('fy2f','#lf');$('.clr').hidden=!ls('fy2r').some(i=>G[i])};
const norm=s=>s.toLowerCase().replace(/[\s·•:：.。,，\-—]/g,''),idx=O.map(id=>({id,n:norm(G[id].n),y:G[id].y.replace(/[^a-z0-9]/g,'')}));
const find=k=>{const r=[];for(const x of idx){let s=0;const i=x.n.indexOf(k);if(i>=0)s=1e3-i*10-x.n.length;else if(/^[a-z0-9]+$/.test(k)){const j=x.y.indexOf(k);if(j>=0)s=800-j*20-x.y.length}if(!s){let p=0;for(const c of x.n)if(c===k[p])p++;if(p===k.length&&k.length>1)s=600-x.n.length}if(!s&&!/^[a-z0-9]+$/.test(k)){const h=[...new Set(k)].filter(c=>/[\u4e00-\u9fa5]/.test(c)&&x.n.includes(c)).length,t=[...new Set(k)].length;if(h)s=h/t*100}if(s)r.push([s,x.id])}r.sort((a,b)=>b[0]-a[0]);const good=r.filter(x=>x[0]>=500);return good.length?{ok:1,l:good.map(x=>x[1])}:{ok:0,l:r.filter(x=>x[0]>=34).slice(0,6).map(x=>x[1])}};
{const q=$('#q'),idle=$('#idle'),res=$('#res'),go=()=>{const k=norm(q.value.trim());idle.hidden=!!k;res.hidden=!k;if(!k)return;const r=find(k);res.innerHTML=(r.ok?'':`<p class="none">没有找到匹配的游戏<small>${r.l.length?'你是不是想找下面这些？':'试试游戏名或版本号，或者看看大家都在玩的。'}</small></p>`)+`<ul style="list-style:none">${(r.l.length?r.l:window.HOT).map(i=>row(i,k)).join('')}</ul>`;res.closest('.bdw').scrollTop=0};q.addEventListener('input',go);q.form.addEventListener('submit',e=>{e.preventDefault();const a=$('#res a');if(a&&!res.hidden)a.click();else q.blur()});addEventListener('ov',e=>{if(e.detail===''&&q.value){q.value='';go()}})}
/* ---------- 福利图：点开先放小图，清晰图在后台下（同时最多 2 张），整张解好码才换上 ---------- */
const W=(()=>{const C=new Map(),Q=[];let n=0;const run=()=>{while(n<2&&Q.length){const j=Q.shift();n++;const i=new Image();i.decoding='async';let over=0;const end=ok=>{if(over)return;over=1;clearTimeout(tm);n--;if(!ok)C.delete(j.u);j.f(ok?i:null);run()},tm=setTimeout(end,6e4,0);/* 卡死的连接一分钟放手，不堵后面的 */i._off=1;i.onload=()=>(i.decode?i.decode():Promise.resolve()).then(()=>end(1),()=>end(0));i.onerror=()=>end(0);i.src=j.u}};return (u,hot)=>{let p=C.get(u);if(p){if(hot){const k=Q.findIndex(j=>j.u===u);if(k>0)Q.unshift(Q.splice(k,1)[0])}return p}p=new Promise(f=>{Q[hot?'unshift':'push']({u,f})});C.set(u,p);run();return p}})();
/* 网速差时自己重试三次，还不行才请玩家点一下 */
const W3=async(u,hot,live)=>{for(let k=0;k<4;k++){const i=await W(u,hot);if(i||!live())return i;await new Promise(r=>setTimeout(r,700*2**k))}return null};
let wel=[],wn='',lbu;const big=(i,u=wel,n=wn+'福利图片',t='福利长图')=>{const b=$('#lb .in'),m=$('#lb .mt');lbu=u;m.dataset.t=m.firstElementChild.textContent=t;
 const raw=x=>x.originalSrc?x.originalSrc.replace(/^https?:\/\/[^/]+/,''):'';
 b.innerHTML=u.map((x,k)=>{const r=x.size?x.size[0]/x.size[1]:0,nw=x.size?x.size[0]:1280,hasRaw=raw(x)&&raw(x)!==x.src;return `<figure data-k="${k}" style="--nw:${nw}px"><div class="lbt"><span>${u.length>1?'第 '+(k+1)+'/'+u.length+' 张':'福利长图'}${x.size?' · '+x.size[0]+'×'+x.size[1]:''}</span><div class="lba"><button class="btn s" type="button" data-zm="${k}">放大看清</button>${hasRaw?`<button class="btn s" type="button" data-raw="${k}">加载无损原图</button>`:''}</div></div><div class="phw"><div class="ph" style="aspect-ratio:${r?x.size[0]+'/'+x.size[1]:'1/1'}${x.ph?';background-image:url('+esc(x.ph)+')':''}">${x.thumb&&r&&r<=.75?`<img class="pv" src="${esc(x.thumb)}" alt="">`:''}<p role="status">正在加载高清大图…</p></div></div></figure>`}).join('')+'<p class="nt">点「放大看清」可横滑看小字 · 长按图片可保存到手机 · 上下滑动查看其他图</p>';open('lb');seen1(b);const s=$('#lb .bdw'),f=$(`[data-k="${i}"]`,b);s.scrollTop=f?Math.max(0,f.offsetTop-s.offsetTop-8):0;
 const live=()=>lbu===u&&!$('#lb').hidden,show=(k,img)=>{const fig=$(`[data-k="${k}"]`,b),h=$('.ph',fig);if(!h||lbu!==u)return;if(!u[k].size){h.style.aspectRatio=img.naturalWidth+'/'+img.naturalHeight;fig.style.setProperty('--nw',img.naturalWidth+'px');const sp=$('.lbt>span',fig);if(sp&&!sp.textContent.includes('×'))sp.textContent+=' · '+img.naturalWidth+'×'+img.naturalHeight}img.alt=n+' '+(k+1);img.className='fu';const t=$('p',h);if(t)t.hidden=true;$$('.fu',h).forEach(o=>o.remove());h.append(img);void img.offsetWidth;img.classList.add('ok');const pv=$('.pv',h);if(pv)setTimeout(()=>{if(h.contains(img))pv.hidden=true},350)};
 const put=(k,hot)=>W3(u[k].src,hot,live).then(img=>{const h=$(`[data-k="${k}"] .ph`,b);if(!h||lbu!==u)return;if(img)return show(k,img);if($('#lb').hidden)return;const p=$('p',h);p.innerHTML='图片没加载出来 <button class="btn s" type="button">重新加载</button>';$('button',p).onclick=()=>{p.textContent='正在加载高清大图…';put(k,1)}});put(i,1);u.forEach((x,k)=>k!==i&&put(k));
 $$('[data-zm]',b).forEach(a=>a.onclick=()=>{const fig=a.closest('figure'),on=fig.classList.toggle('zm');a.textContent=on?'适应屏幕':'放大看清';const pw=$('.phw',fig);if(pw)pw.scrollLeft=0});
 $$('[data-raw]',b).forEach(a=>a.onclick=()=>{const k=+a.dataset.raw;a.disabled=true;a.textContent='正在取无损原图…';W3(raw(u[k]),1,live).then(img=>{if(img){show(k,img);a.textContent='已是无损原图'}else{a.disabled=false;a.textContent='原图没取到，再试一次'}})})};
/* ---------- 复制 ---------- */
const clip=async(b,t)=>{let ok=0;try{await navigator.clipboard.writeText(t);ok=1}catch(_){const a=D.createElement('textarea');a.value=t;a.style.cssText='position:fixed;top:0;opacity:0';D.body.append(a);a.select();try{ok=D.execCommand('copy')}catch(_){}a.remove();b.focus({preventScroll:true})}return ok};
const copy=async(b,t,msg)=>{const o=b&&(b.dataset.o||(b.dataset.o=b.textContent)),ok=await clip(b||D.body,t);if(b&&b.tagName==='BUTTON')b.textContent=ok?'已复制 ✓':'请长按复制';$('#say').textContent=ok?'已复制，可直接粘贴使用。':'复制未成功，请长按文字复制。';if(ok){const r=b&&b.getBoundingClientRect&&b.getBoundingClientRect();r&&window.FX&&FX.burst&&FX.burst(r.left+r.width/2,r.top+r.height/2,14);let ts=$('#fy-toast');if(!ts){ts=D.createElement('div');ts.id='fy-toast';ts.setAttribute('aria-hidden','true');D.body.append(ts)}ts.textContent=msg||'✓ 已复制 · 进服直接粘贴';ts.classList.remove('on');void ts.offsetWidth;ts.classList.add('on');clearTimeout(ts._t);ts._t=setTimeout(()=>ts.classList.remove('on'),1900)}if(b&&b.tagName==='BUTTON'){clearTimeout(b._t);b._t=setTimeout(()=>b.textContent=o,1500)}return ok};
/* ---------- 账号交易专区 ---------- */
const TD='account',EV='events',PG={[TD]:['#ta','账号交易'],[EV]:['#te','最新活动']},to=e=>e&&e.scrollIntoView({behavior:sm,block:'start'});
/* 最新活动的页签：切到哪一栏；从别处点「充值活动」进来（force）直接滚到那一栏 */
const pane=(b,force)=>{$$('[data-tab]',b.parentElement).forEach(x=>{const y=x===b;x.classList.toggle('on',y);x.setAttribute('aria-selected',y)});let p;$$('[data-pane]',app).forEach(x=>{x.hidden=x.dataset.pane!==b.dataset.tab;if(!x.hidden)p=x});if(p&&(force||p.getBoundingClientRect().top<b.getBoundingClientRect().bottom))to(p)};
/* 公共挂单墙：没有登录，谁打开这个网址都能看、能挂。别人刚挂的，停在这页 20 秒内自己冒出来 */
const MK=window.MK||'market',MINE='fyMk',mine=()=>{try{return JSON.parse(localStorage.getItem(MINE)||'{}')||{}}catch(_){return {}}},keep1=m=>{try{localStorage.setItem(MINE,JSON.stringify(m))}catch(_){}};
const api=async(p,o)=>{let j;try{j=await Promise.race([fetch(MK+p,{cache:'no-store',...o}).then(r=>r.json()),new Promise((_,no)=>setTimeout(no,3e4))])}catch(_){throw Error('网络没连上，填的内容都还在，再点一次就行；一直不行就直接发到售后群。')}if(!j.ok)throw Error(j.err||'没成功，稍后再试一次。');return j},jpost=(p,o)=>api(p,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(o)});
let wall=null,sd='sell',pics=[];const ago=t=>{const m=Math.floor((Date.now()-t)/6e4);return m<1?'刚刚':m<60?m+' 分钟前':m<1440?Math.floor(m/60)+' 小时前':Math.floor(m/1440)+' 天前'},key=n=>n.replace(/[\s·•]+/g,'');
const money=v=>/^[¥￥]?\s*\d[\d,.]*$/.test(v)?'¥'+v.replace(/^[¥￥]\s*/,''):v,words=x=>x.kind==='buy'?[['预算',x.budget],['区服要求',x.server],['想要的号',x.want]]:[['区服',x.server],['累计充值（玩家自述）',x.recharge],['账号亮点',x.detail]];
const script=x=>[`【账号交易 · ${x.kind==='buy'?'求购':'卖号'}】编号 ${x.id}`,'游戏：'+x.game,...words(x).filter(a=>a[1]).map(a=>a[0]+'：'+a[1]),...(x.price?['期望价：'+money(x.price)]:[])].join('\n');
const card=(x,my)=>{const g=O.map(i=>G[i]).find(g=>key(g.n)===key(x.game)),p=x.kind==='buy'?'':money(x.price||''),q=$('.tsv a');return `<li data-kind="${x.kind}"${x.kind===sd?'':' hidden'}><article class="pn tk" data-id="${esc(x.id)}"><div class="tkh">${g?`<img src="${esc(g.i)}" alt="">`:`<em aria-hidden="true">${esc([...x.game][0])}</em>`}<div><p><span class="bd">${x.kind==='buy'?'求购':'出售'}</span><span class="csb">${my?'我挂的 · ':''}${ago(x.at)} · 编号 ${esc(x.id)}</span></p><h3>${esc(x.game)}</h3></div></div>${x.imgs&&x.imgs.length?`<div class="tkg n${Math.min(x.imgs.length,3)}">${x.imgs.map((i,k)=>`<button type="button" data-mi="${k}" aria-label="看第 ${k+1} 张截图"><img src="${MK}/img/${esc(i)}" alt="" loading="lazy" decoding="async"></button>`).join('')}</div>`:''}${p?`<p class="tkp">${p[0]==='¥'?`<span class="mt" data-t="${esc(p)}"><i>${esc(p)}</i></span>`:`<b>${esc(p)}</b>`}<small>期望价</small></p>`:''}<dl>${words(x).filter(a=>a[1]).map(a=>`<div><dt>${a[0]}</dt><dd>${esc(a[1])}</dd></div>`).join('')}</dl><div class="tkf">${my?'<span>卖掉了就撤下，别让人白跑</span><button class="btn s" type="button" data-off>撤下</button>':`<button class="tfl" type="button" data-flag>举报</button>${q?`<a class="btn s p" href="${esc(q.href)}" ${X} data-want>进群${x.kind==='buy'?'联系 TA':'要这个号'}</a>`:''}`}</div></article></li>`};
const side=k=>{if(k)sd=k;$$('.tdt [data-tw]').forEach(b=>{const on=b.dataset.tw===sd,n=wall?wall.filter(x=>x.kind===b.dataset.tw).length:0;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.textContent=(b.dataset.tw==='buy'?'求购区':'卖号区')+(n?' '+n:'')});$$('.tkl>li').forEach(l=>l.hidden=l.dataset.kind!==sd);
 const t=$('#tem');if(t&&wall){t.hidden=wall.some(x=>x.kind===sd);t.textContent=sd==='buy'?'还没有人求购，你可以第一个来。下面这张是案例，照着写就行。':'还没有人挂号，你可以第一个来。下面这张是案例，照着写就行。'}};
const draw=()=>{const u=$('#tkr');if(!u)return;const m=mine();u.innerHTML=wall.map(x=>card(x,!!m[x.id])).join('');side()};
const loadWall=async sig=>{try{const j=await api('');if(sig&&sig.aborted)return;if(!wall||JSON.stringify(wall)!==JSON.stringify(j.items)||!$('#tkr').childElementCount){wall=j.items;draw()}}catch(e){const t=$('#tem');if(t&&!wall){t.hidden=false;t.textContent='挂单墙没加载出来，正在重新连…'}}};
/* 截图先在手机里压小：长边最多 1600，转成 JPG（顺带抹掉照片里的定位信息） */
const shrink=async f=>{const u=URL.createObjectURL(f),i=new Image();try{i.src=u;await i.decode();let s=Math.min(1,1600/Math.max(i.naturalWidth,i.naturalHeight)),q=.84;const c=D.createElement('canvas'),x=c.getContext('2d');for(let k=0;k<9;k++){c.width=Math.max(1,Math.round(i.naturalWidth*s));c.height=Math.max(1,Math.round(i.naturalHeight*s));x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height);const b=await new Promise(r=>c.toBlob(r,'image/jpeg',q));if(b&&b.size<=28e4)return b;if(q>.6)q-=.12;else s*=.8}throw 0}finally{URL.revokeObjectURL(u)}};
const form=k=>{$('#tf').dataset.k=k;$('#tft').textContent=k==='buy'?'填写求购信息':'填写卖号信息';$$('[data-fk]').forEach(d=>d.hidden=d.dataset.fk!==k)};
const trade=sig=>{D.title='账号交易专区 · 飞鱼手游';sd='sell';pics=[];form('sell');if(wall)draw();loadWall(sig);timers.push(setInterval(()=>D.hidden||loadWall(sig),2e4));D.addEventListener('visibilitychange',()=>D.hidden||loadWall(sig),{signal:sig});
 const f=$('#tf'),tip=$('#tfp'),my=$('#tfm'),sb=$('[type=submit]',f),grid=$('#tpg'),add=$('.tpa',grid),file=$('#tpf'),v=n=>f.elements[n].value.trim(),say=t=>{tip.textContent=t;if(t)tip.scrollIntoView({block:'nearest',behavior:sm})};let busy=0;
 const cus=()=>{const on=f.elements.game.value==='*';$('#tfc').hidden=!on;return on};f.elements.game.addEventListener('change',()=>{if(cus())f.elements.custom.focus()});
 const pv=()=>{$$('figure',grid).forEach(e=>e.remove());pics.forEach((p,i)=>{const e=D.createElement('figure');e.innerHTML=`<img src="${p.u}" alt="第 ${i+1} 张"><button type="button" aria-label="去掉第 ${i+1} 张">×</button>`;$('button',e).onclick=()=>{if(busy)return;URL.revokeObjectURL(p.u);pics.splice(i,1);pv()};grid.insertBefore(e,add)});add.hidden=pics.length>=6};
 file.addEventListener('change',async()=>{const a=[...file.files];file.value='';let bad=0;add.classList.add('wait');for(const x of a.slice(0,6-pics.length)){try{const b=await shrink(x);pics.push({b,u:URL.createObjectURL(b)});pv()}catch(_){bad++}}add.classList.remove('wait');tip.textContent=bad?bad+' 张图打不开，换一张再试。':a.length&&pics.length>=6?'最多 6 张，已经放满了。':''});
 f.addEventListener('reset',()=>{pics.forEach(p=>URL.revokeObjectURL(p.u));pics=[];pv();setTimeout(()=>{cus();tip.textContent='';my.hidden=true})});
 f.addEventListener('submit',async e=>{e.preventDefault();if(busy)return;const buy=f.dataset.k==='buy',o={kind:buy?'buy':'sell',game:cus()?v('custom'):v('game')};
  if(!o.game){say(cus()?'请写一下游戏名。':'请先选择游戏。');return (cus()?f.elements.custom:f.elements.game).focus()}
  const need=buy?[['budget','请写一下预算。']]:[['detail','请写一下账号亮点。'],['price','请填期望价。']];for(const [n,t] of need)if(!v(n)){say(t);return f.elements[n].focus()}
  if(buy)Object.assign(o,{budget:v('budget'),want:v('want'),server:v('buyserver')});else Object.assign(o,{server:v('server'),recharge:v('recharge'),detail:v('detail'),price:v('price')});
  busy=1;sb.disabled=true;try{o.imgs=[];if(!buy)for(let i=0;i<pics.length;i++){say(`正在传图 ${i+1}/${pics.length}…`);const p=pics[i];if(!p.id){const up=()=>api('/img',{method:'POST',body:p.b});p.id=(await up().catch(x=>/网络/.test(x.message)?up():Promise.reject(x))).img}o.imgs.push(p.id)}
   say('正在挂上去…');const r=await jpost('',o);keep1({...mine(),[r.item.id]:r.key});wall=[r.item,...(wall||[])];const t=script(r.item);f.reset();setTimeout(()=>{if(sig.aborted)return;sd=o.kind;draw();$('pre',my).textContent=t;$('#tfk').dataset.copy=t;my.hidden=false;const c=$(`[data-id="${r.item.id}"]`);if(c){to(c);c.classList.add('new')}},30);$('#say').textContent='挂牌成功，所有人都能看到。'}
  catch(x){if(/重新选/.test(x.message))pics.forEach(p=>p.id='');say(x.message)}busy=0;sb.disabled=false})};
/* 挂单上的按钮：看图、进群、举报、撤下（后两个要点两下，防误触） */
const deal=T=>{const c=T.closest('#tkr [data-id]');if(!c)return 0;const x=wall.find(x=>x.id===c.dataset.id);if(!x)return 0;const m=T.closest('[data-mi]');if(m){big(+m.dataset.mi,x.imgs.map(i=>({src:MK+'/img/'+i})),x.game+'账号截图','账号截图');return 1}
 const w=T.closest('[data-want]');if(w){clip(w,(x.kind==='buy'?'【我有这个号】\n':'【我想要这个号】\n')+script(x));$('#say').textContent='编号已复制，进群粘贴给客服。';return 2}
 const b=T.closest('[data-off],[data-flag]');if(!b)return 0;const off='off' in b.dataset;if(!b.dataset.sure){b.dataset.sure=1;b.textContent=off?'确定撤下？':'确定举报？';setTimeout(()=>{if(b.isConnected&&b.dataset.sure){delete b.dataset.sure;b.textContent=off?'撤下':'举报'}},4e3);return 1}
 b.disabled=true;delete b.dataset.sure;jpost(off?'/off':'/flag',{id:x.id,key:mine()[x.id]}).then(()=>{if(off){const k=mine();delete k[x.id];keep1(k);wall=wall.filter(y=>y!==x);draw()}else b.textContent='已举报'},e=>{b.disabled=false;b.textContent=e.message});return 1};
/* ---------- 进阶 4 · 殿堂大师版：固定高度 620px 双殿热充/冠名/礼券浮窗 ---------- */
let curG=null,mvRoll=0,mvHall='tiers',mvCopied=new Set();
const mvFmt=n=>Number(n||0).toLocaleString('zh-CN');
const saleExtra=gid=>{try{const o=JSON.parse(localStorage.getItem('fyn:'+gid)||'{}');return o&&typeof o==='object'&&!Array.isArray(o)?o:{}}catch(_){return {}}};
const saveSaleExtra=(gid,o)=>{try{localStorage.setItem('fyn:'+gid,JSON.stringify(o))}catch(_){}};
const hotExtra=()=>{try{const o=JSON.parse(localStorage.getItem('fyhot:plus')||'{}');return o&&typeof o==='object'&&!Array.isArray(o)?o:{}}catch(_){return {}}};
const HOT_EPOCH=1798560000000;
const dailyGrow=(k,lo,hi,now=Date.now())=>{const el=now-HOT_EPOCH;if(!(el>0))return 0;const days=Math.min(3650,Math.floor(el/864e5)),slot=Math.floor(el%864e5/6e4);const inc=d=>{let h=2166136261>>>0,s=k+':'+d;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619)>>>0;return lo+(h%(hi-lo+1))};let t=0;for(let d=1;d<=days;d++)t+=inc(d);return t+Math.floor(inc(days+1)*slot/1440)};
const hotVal=(gid,baseN,floorBase=0,snapN=null)=>{const p=hotExtra()[gid],plus=Number.isSafeInteger(p)&&p>0?p:0,rem=window.FYHOT&&Number(window.FYHOT[gid]),remN=Number.isFinite(rem)?rem:0;
 const fl=Number(floorBase)||0,sn=snapN!=null&&Number.isFinite(Number(snapN))?Number(snapN):Math.max(0,(Number(baseN)||0)-fl);
 const grow=dailyGrow('play:'+gid,2,3);
 return Math.max((Number(baseN)||0)+plus,fl+grow+Math.max(sn,remN)+plus)};
const paintHot=(root=app,flashId='')=>{if(!root)return;
 $$('[data-fyb]',root).forEach(b=>{const gid=b.dataset.fyb,v=hotVal(gid,b.dataset.n,b.dataset.base,b.dataset.snap),txt=mvFmt(v);if(b.textContent!==txt)b.textContent=txt;if(flashId&&gid===flashId){b.classList.remove('hit');void b.offsetWidth;b.classList.add('hit')}});
 $$('[data-rkb]',root).forEach(s=>{const gid=s.dataset.rkb,v=hotVal(gid,s.dataset.n,s.dataset.base,s.dataset.snap),txt=mvFmt(v)+' 人在玩';if(s.textContent!==txt)s.textContent=txt});
 const tk=$('#fy-tick',root);if(tk&&tk.dataset.gid){const gid=tk.dataset.gid,v=hotVal(gid,tk.dataset.n,tk.dataset.base,tk.dataset.snap),sp=$('a span',tk);if(sp&&G[gid])sp.textContent='🔥 '+G[gid].n+' · '+mvFmt(v)+' 人在玩'}};
const hitHot=gid=>{if(!gid||!G[gid])return;const m=hotExtra();m[gid]=(Number.isSafeInteger(m[gid])?m[gid]:0)+1;try{localStorage.setItem('fyhot:plus',JSON.stringify(m))}catch(_){}if(window.FYHOT&&Number.isFinite(Number(window.FYHOT[gid])))window.FYHOT[gid]=Number(window.FYHOT[gid])+1;paintHot(app,gid)};
addEventListener('fy:hot',()=>paintHot(app));
const syncTopBtnCnt=gid=>{const em=$('.mv-btn-tier em',app);if(!em||!curG||!window.M4)return;const ex=saleExtra(gid),top=window.M4.collectTiers(curG).reduce((m,t)=>Math.max(m,t.count!=null?t.count+(Number.isSafeInteger(ex[t.name])&&ex[t.name]>0?ex[t.name]:0):0),0);if(top)em.textContent=mvFmt(top)+'人'};
const bumpSale=(gid,saleName,clickedBn)=>{if(!gid||!saleName)return;const ex=saleExtra(gid);ex[saleName]=(Number.isSafeInteger(ex[saleName])?ex[saleName]:0)+1;saveSaleExtra(gid,ex);
 const applyEl=el=>{const base=Number(el.dataset.n)||Number(el.dataset.base)||Number(el.dataset.mvn)||0,next=base+ex[saleName];el._val=next;el.dataset.v=next;if(el.dataset.mvn!=null)el.dataset.mvn=next;mvSlot(el,mvFmt(next));el.classList.remove('hit');void el.offsetWidth;el.classList.add('hit');const box=el.closest('.bs');if(box){box.classList.remove('hit');void box.offsetWidth;box.classList.add('hit')}};
 const targets=new Set([...$$('.bn[data-sale]',app),...$$('.bn[data-sale]',D.getElementById('mv-ov')||app)].filter(el=>el.dataset.sale===saleName));if(clickedBn)targets.add(clickedBn);targets.forEach(applyEl);syncTopBtnCnt(gid)};
const mvScrollTo=el=>{if(!el)return;scrollTo({top:Math.max(0,el.getBoundingClientRect().top+scrollY-112),behavior:sm})};
const mvSlot=(el,txt)=>{if(!el||el._busy||FZ){if(el)el.textContent=txt;return}el._busy=true;const tk=el._tk=(el._tk||0)+1,plans=[];let html='',idx=0,maxEnd=0;for(const ch of String(txt)){if(ch>='0'&&ch<='9'){const steps=idx*5+8;let strip='';for(let k=0;k<steps-4;k++)strip+='<span>'+Math.floor(Math.random()*10)+'</span>';strip+=`<span>${ch}</span>`.repeat(5);const dur=640+idx*210;maxEnd=Math.max(maxEnd,dur);html+=`<span class="fy-col"><span class="fy-strip">${strip}</span></span>`;plans.push({travel:steps*1.5,dur});idx++}else html+=`<span class="fy-sep">${ch===' '?'&nbsp;':ch}</span>`}el.innerHTML=html;const box=el.closest('.bs');if(box){box.classList.remove('roll');void box.offsetWidth;box.classList.add('roll')}el.querySelectorAll('.fy-strip').forEach((strip,s)=>{const p=plans[s],t0=performance.now(),step=t=>{if(el._tk!==tk)return;const q=Math.min(1,(t-t0)/p.dur),e=q<.82?(1-Math.pow(1-q/.82,2.4)):1-Math.sin((q-.82)/.18*Math.PI)*.05;strip.style.transform=`translateY(-${Math.max(0,e*p.travel).toFixed(3)}em)`;if(q<1)requestAnimationFrame(step);else strip.style.transform=`translateY(-${p.travel}em)`};requestAnimationFrame(step)});setTimeout(()=>{if(el._tk===tk)el.textContent=txt;el._busy=false;if(box)setTimeout(()=>box.classList.remove('roll'),420)},maxEnd+100)};
const mvStartRoll=root=>{clearInterval(mvRoll);const ns=$$('.bn[data-mvn]',root);if(!ns.length||FZ)return;ns.forEach((n,i)=>setTimeout(()=>{if(n.isConnected)mvSlot(n,mvFmt(n.dataset.mvn))},90+i*130));mvRoll=setInterval(()=>{if(D.hidden||!root.isConnected||root.hidden)return;const a=$$('.bn[data-mvn]',root).filter(n=>!n._busy);if(!a.length)return;const p=a[Math.floor(Math.random()*a.length)];mvSlot(p,mvFmt(p.dataset.mvn))},2400)};
const closeMv=()=>{const o=$('#mv-ov');if(!o||o.hidden)return 0;o.hidden=true;clearInterval(mvRoll);mvCopied=new Set();H.style.overflow='';return 1};
const mvJump=(o,z,inst)=>{const bd=$('.mv-bd',o),t=bd&&$(`[data-zone="${z}"]`,bd);$$('[data-jump]',o).forEach(b=>b.classList.toggle('on',b.dataset.jump===z));$$('[data-hall]',o).forEach(b=>b.classList.toggle('on',(z==='crown'&&b.dataset.hall==='crown')||(z!=='crown'&&b.dataset.hall==='tiers')));if(bd&&t){bd._lk=performance.now()+(inst?250:600);const top=z==='crown'?Math.max(0,bd.scrollHeight-bd.clientHeight):Math.max(0,t.offsetTop-8);if(inst){bd.style.scrollBehavior='auto';bd.scrollTop=top;bd.style.scrollBehavior=''}else bd.scrollTo({top,behavior:sm})}};
const mvDoneBar=()=>{if(!curG)return;$$('.mv-done-bar',app).forEach(e=>e.remove());const st=$('.mv-strip',app),pr=$('.mv-pair',app),vc=window.M4.validCodes(curG),b=D.createElement('button');b.type='button';b.className='mv-done-bar';b.innerHTML=`<b>🎉 本次 ${vc.length} 个免费福利码已全复制完！</b><em>看热门档位 ▸</em>`;b.onclick=()=>openMv('tier');if(st)st.before(b);else if(pr)pr.after(b)};
const mvRenderCdk=o=>{if(!curG)return;const M=window.M4,list=M.validCodes(curG),done=list.filter(c=>mvCopied.has(c.code)).length,nx=list.find(c=>!mvCopied.has(c.code));const lv=$('.mv-live',o);if(lv)lv.innerHTML=`<span><i class="mv-dot"></i>本次已复制：${done} / ${list.length} 个</span><span>关掉重开随时可再领</span>`;const sg=$('.mv-segs',o);if(sg)sg.innerHTML=list.map(c=>`<i class="${mvCopied.has(c.code)?'on':nx&&c.code===nx.code?'cur':''}"></i>`).join('');const bd=$('.mv-bd',o);if(!bd)return;bd.innerHTML=list.map(c=>{const isD=mvCopied.has(c.code),isN=!isD&&nx&&c.code===nx.code,daily=/每日|每天/.test(c.desc||'');return `<div class="mv-tkt${isD?' done':isN?' next':''}" data-mcode="${esc(c.code)}"><div class="mv-tkt-top"><code>${esc(c.code)}</code>${isN?'<span class="tag">下一个</span>':''}${daily?'<span class="dtag">🔁 每日可领</span>':''}</div><button type="button" class="cb">${isD?'✓ 已复制':isN?'点此复制':'复制'}</button><p>${esc(c.desc||'进服在兑换码框粘贴领取')}</p></div>`}).join('')+'<div class="mv-cdk-tip">💡 标「🔁 每日可领」的兑换码每天都能重复领 · 点右上角 × 退出后再进即可重新逐张复制</div>'};
const mvRenderTier=(o,z)=>{if(!curG)return;const M=window.M4,ex=saleExtra(cur),tiers=M.collectTiers(curG).map(t=>t.count!=null?{...t,baseCount:t.count,count:t.count+(Number.isSafeInteger(ex[t.name])&&ex[t.name]>0?ex[t.name]:0)}:t),url=M.payUrl(curG),cr=M.extractCrown(curG),bd=$('.mv-bd',o);
 if(mvHall==='crown'){$$('[data-jump]',o).forEach(b=>b.classList.toggle('on',b.dataset.jump==='crown'));bd.innerHTML=M.crownCard(curG);bd.scrollTop=0;clearInterval(mvRoll);return}
 const byHot=tiers.slice().sort((a,b)=>(b.count||0)-(a.count||0)),rk=new Map(byHot.slice(0,3).map((t,i)=>[t.name,i]));
 const byP=(a,b)=>(a.price!=null?a.price:999999)-(b.price!=null?b.price:999999)||(b.count||0)-(a.count||0);
 const smL=tiers.filter(t=>M.spendGroup(t)==='small').sort(byP),mdL=tiers.filter(t=>M.spendGroup(t)==='mid').sort(byP),bgL=tiers.filter(t=>M.spendGroup(t)==='big').sort(byP);
 const med=['🥇 人气第1','🥈 人气第2','🥉 人气第3'];
 const card=(t,zn)=>{const ri=rk.has(t.name)?rk.get(t.name):-1,top1=ri===0,cls=ri===0?' king':ri===1?' r2':ri===2?' r3':'',tag=top1?'🔥 最多人先充':M.tierKind(t),cin=cr.hasReal&&(zn==='mid'||zn==='big')?'<em class="cr-in">✓ 计入冠名累充</em>':'',md=ri>=0&&ri<3?`<span class="mv-medal">${med[ri]}</span>`:'',cnt=t.count!=null?`<span class="bs${top1?' hot':''}"><b class="bn" data-sale="${esc(t.name)}" data-base="${t.baseCount}" data-mvn="${t.count}">${mvFmt(t.count)}</b> 人已购</span>`:'',bt=t.price!=null?'去充值 ¥'+t.price+' →':'去充值 →',act=url?`<a class="mv-go" href="${esc(url)}" ${X}>${esc(bt)}</a>`:'<button type="button" class="mv-go" data-jump-guide>游戏内充值</button>';
  return `<article class="mv-card${cls}"><div class="mv-ctop"><div class="mv-cpr"><strong>${esc(M.priceTxt(t))}</strong><em>${esc(tag)}</em>${cin}</div>${md}</div><div class="mv-cnm">${esc(t.name)}</div><div class="mv-cdes">${esc(t.snippet)}</div><div class="mv-cbot">${cnt}${act}</div></article>`};
 let h=`<div class="mv-zhead" data-zone="small"><div class="mv-zh-t"><b>⚡ 小氪起步 · ≤¥98</b><small>共 ${smL.length} 档 · 新手首选</small></div><div class="mv-zh-tip">💡 <strong>小白怎么买：</strong>刚进服先把这区高性价比小额礼包拿了，花小钱开局最顺手。</div></div>`+(smL.length?smL.map(t=>card(t,'small')).join(''):'<div class="mv-empty-note">本服起步礼包请下拉查看中氪区或进群咨询。</div>');
 h+=`<div class="mv-zhead mid" data-zone="mid"><div class="mv-zh-t"><b>🔥 中氪进阶 · ¥99-¥648</b><small>${mdL.length?'共 '+mdL.length+' 档 · 主力成型':'叠购/累充进阶'}</small></div><div class="mv-chain"><span>✓ 上方小氪核心全拉满</span> ➔ <span class="hi">+ 补本区中氪主力</span></div><div class="mv-zh-tip">💡 <strong>小白必看：</strong>走中氪 = <strong>默认先把上面的「小氪」全拉满</strong>，再按需补本区主力礼包，成型最快不踩坑！</div></div>`+(mdL.length?mdL.map(t=>card(t,'mid')).join(''):'<div class="mv-empty-note">本服以 ¥6–¥98 高性价比常驻礼包为主；中氪玩家把上方小氪礼包拉满后，可叠加购买平台币或限购礼包继续累计！</div>');
 h+=`<div class="mv-zhead big" data-zone="big"><div class="mv-zh-t"><b>💎 大氪冲榜 · ¥648以上</b><small>${bgL.length?'共 '+bgL.length+' 档 · 战力登顶':'大额累充冲榜'}</small></div><div class="mv-chain"><span>✓ 小氪全拉满</span> ➔ <span>✓ 中氪全拉满</span> ➔ <span class="hi">+ 冲本区大氪高阶</span></div><div class="mv-zh-tip">💡 <strong>小白必看：</strong>走大氪 = <strong>默认把「小氪 + 中氪」核心礼包全部拉满</strong>，再冲本区高阶累充与顶级资源！</div></div>`+(bgL.length?bgL.map(t=>card(t,'big')).join(''):'<div class="mv-empty-note">大氪玩家把上方全部高性价比常驻礼包拉满后，可按需持续直充平台币冲榜，大额返利与区服冠名请直接进群找客服核对！</div>');
 h+=`<div class="mv-zhead cr" data-zone="crown"><div class="mv-zh-t"><b>👑 冠名特权 · 至高荣耀</b><small>${esc(cr.badge)}</small></div><div class="mv-chain"><span>任意档位累计实充</span> ➔ <span>${esc(cr.thresholdTxt?'满 '+cr.thresholdTxt+'（上不封顶）':'达本服门槛（上不封顶）')}</span> ➔ <span class="hi">👑 冠名+全套豪礼</span></div></div>`+M.crownCard(curG);
 bd.innerHTML=h;
 bd.onscroll=()=>{if(performance.now()<(bd._lk||0))return;let a=bd.scrollTop+bd.clientHeight>=bd.scrollHeight-24?'crown':'small';if(a!=='crown')['small','mid','big','crown'].forEach(k=>{const e=$(`[data-zone="${k}"]`,bd);if(e&&e.offsetTop-bd.scrollTop<=42)a=k});$$('[data-jump]',o).forEach(b=>b.classList.toggle('on',b.dataset.jump===a));$$('[data-hall]',o).forEach(b=>b.classList.toggle('on',(a==='crown'&&b.dataset.hall==='crown')||(a!=='crown'&&b.dataset.hall==='tiers')))};
 mvStartRoll(o);if(z&&z!=='top')requestAnimationFrame(()=>mvJump(o,z,1));else{$$('[data-jump]',o).forEach((b,i)=>b.classList.toggle('on',!i));$$('[data-hall]',o).forEach(b=>b.classList.toggle('on',b.dataset.hall==='tiers'))}};
const ensureMv=()=>{let o=$('#mv-ov');if(o)return o;o=D.createElement('div');o.id='mv-ov';o.hidden=true;D.body.append(o);
 o.addEventListener('click',async e=>{const T=e.target;if(T===o||T.closest('.mv-x'))return closeMv();
  const mg=T.closest('.mv-card .mv-go');if(mg&&cur){const bn=$('.bn[data-sale]',mg.closest('.mv-card'));if(bn)bumpSale(cur,bn.dataset.sale,bn);hitHot(cur)}
  if(T.closest('.mv-ft .f1')&&cur)hitHot(cur);
  if(T.closest('[data-jump-guide]')){closeMv();return mvScrollTo($('#play-routes')||$('#guide'))}
  if(T.closest('[data-open-wel]')){closeMv();return wel.length?big(0):mvScrollTo($('#welfare'))}
  if(T.closest('[data-copy-crown]')&&curG)return copy(T.closest('[data-copy-crown]'),window.M4.extractCrown(curG).tpl,'✓ 已复制冠名申请模板 · 进群粘贴发客服');
  const jb=T.closest('[data-jump]');if(jb){if(jb.dataset.jump==='crown'){mvHall='crown';$$('[data-hall]',o).forEach(b=>b.classList.toggle('on',b.dataset.hall==='crown'));return mvRenderTier(o,'crown')}if(mvHall==='crown'){mvHall='tiers';$$('[data-hall]',o).forEach(b=>b.classList.toggle('on',b.dataset.hall==='tiers'));return mvRenderTier(o,jb.dataset.jump)}return mvJump(o,jb.dataset.jump,0)}
  const hb=T.closest('[data-hall]');if(hb){mvHall=hb.dataset.hall;$$('[data-hall]',o).forEach(b=>b.classList.toggle('on',b.dataset.hall===mvHall));return mvRenderTier(o,mvHall==='crown'?'crown':'top')}
  const tk=T.closest('[data-mcode]');if(tk&&curG){const code=tk.dataset.mcode,list=window.M4.validCodes(curG),was=mvCopied.has(code);mvCopied.add(code);const all=list.filter(c=>mvCopied.has(c.code)).length>=list.length;await copy(tk,code,all&&!was?'🎉 '+list.length+'个码已全复制完！自动收起':'✓ 已复制 '+code+' · 切回游戏粘贴');mvRenderCdk(o);if(all&&!was)setTimeout(()=>{if(!o.hidden){closeMv();mvDoneBar()}},480)}});return o};
const openMv=(mode,z)=>{if(!curG||!window.M4)return;const M=window.M4,o=ensureMv(),ex=saleExtra(cur),tiers=M.collectTiers(curG),vc=M.validCodes(curG),url=M.payUrl(curG),topCnt=tiers.reduce((m,t)=>Math.max(m,t.count!=null?t.count+(Number.isSafeInteger(ex[t.name])&&ex[t.name]>0?ex[t.name]:0):0),0);mvHall=mode==='crown'?'crown':'tiers';H.style.overflow='hidden';
 if(mode==='cdk'){clearInterval(mvRoll);mvCopied=new Set();o.innerHTML=`<div class="mv-box"><div class="mv-hd"><div class="mv-ht"><h3>🎁 ${esc(curG.name)} · ${vc.length}个福利码</h3><small>逐张点复制进服兑换 · 关掉重开可随时再领</small></div><div class="mv-hacts"><button type="button" class="mv-x" aria-label="关闭">×</button></div></div><div class="mv-live"></div><div class="mv-segs"></div><div class="mv-bd"></div></div>`;o.hidden=false;mvRenderCdk(o)}
 else{o.innerHTML=`<div class="mv-box"><div class="mv-hd"><div class="mv-ht"><h3>🔥 ${esc(curG.name)} · 荣耀热充榜</h3><small>点分区秒达 · 上下可一滑看全所有档位与冠名</small></div><div class="mv-hacts"><button type="button" class="mv-gbtn" data-jump-guide>看攻略 ↓</button><button type="button" class="mv-x" aria-label="关闭">×</button></div></div>${topCnt?`<div class="mv-live"><span><i class="mv-dot"></i>最高单档已累计 ${mvFmt(topCnt)} 人选购</span><span>真实档位 · 全量可见</span></div>`:''}<div class="mv-hall"><button type="button" class="${mvHall==='tiers'?'on':''}" data-hall="tiers">🔥 全部热充档位 (${tiers.length})</button><button type="button" class="cr ${mvHall==='crown'?'on':''}" data-hall="crown">👑 冠名专享特权</button></div><div class="mv-nav"><button type="button" class="on" data-jump="small">小氪<small>≤¥98</small></button><button type="button" data-jump="mid">中氪<small>99-648</small></button><button type="button" data-jump="big">大氪<small>¥648+</small></button><button type="button" class="cr" data-jump="crown">👑 冠名<small>至高荣耀</small></button></div><div class="mv-bd"></div><div class="mv-ft">${url?`<a class="f1" href="${esc(url)}" ${X}>选好了，去本服充值 →</a>`:'<button type="button" class="f1" data-jump-guide>游戏内按档位充值 · 看攻略 ↓</button>'}<button type="button" class="f2" data-jump-guide>继续逛攻略</button></div></div>`;o.hidden=false;mvRenderTier(o,mode==='crown'?'crown':z||'top')}};
/* ---------- 每进一页做的事 ---------- */
let spy=()=>{};
const boot=(id,sig,timers)=>{const on=(t,f,o)=>addEventListener(t,f,{signal:sig,...o});
 if(calm)$$('.rv',app).forEach(e=>e.classList.add('in'));else{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});$$('.rv',app).forEach(e=>io.observe(e));sig.addEventListener('abort',()=>io.disconnect())}
 /* 名字、标签的动效：只有看得见的才动 */
 const iv=$$('.gr.g,.cat h3',app);if(iv.length){const mo=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('in-view',e.isIntersecting)),{threshold:[0,.01]});iv.forEach(e=>mo.observe(e));sig.addEventListener('abort',()=>mo.disconnect())}
 /* 首页：年度最佳每次打开随机打乱顺序 + 真环形 GPU 循环轨道（只留 12 张实体卡、永远在单张卡宽内循环换位，彻底杜绝 iOS 4096px 图层溢出变空白、滚尽12张停止、以及长按松手卡停） */
 if(!id){const fb=$('#fy-best',app),vp=$('#fyb-vp',app),tr=$('#fyb-tr',app);if(fb&&vp&&tr){const cs=[...tr.children];if(cs.length>1){if(!FZ){for(let i=cs.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[cs[i],cs[j]]=[cs[j],cs[i]]}}cs.forEach((c,i)=>{c.style.setProperty('--bi',i);tr.append(c)});seen1(tr);const markAllOk=()=>$$('img',tr).forEach(im=>{if(im.complete&&im.naturalWidth>1)im.classList.add('ok')});const visImgs=cs.slice(0,Math.min(cs.length,innerWidth>=900?8:5)).map(c=>$('img',c)).filter(Boolean);const showRow=()=>{if(!sig.aborted){markAllOk();tr.dataset.ready='1'}};if(FZ||calm||visImgs.every(i=>i.classList.contains('ok')))showRow();else{const wait1=i=>i.classList.contains('ok')?Promise.resolve():new Promise(r=>{const done=()=>{i.decode?i.decode().then(()=>{i.classList.add('ok');r()},()=>{i.classList.add('ok');r()}):(i.classList.add('ok'),r())};if(i.complete&&i.naturalWidth>1)done();else{i.addEventListener('load',done,{once:true,signal:sig});i.addEventListener('error',r,{once:true,signal:sig})}});Promise.race([Promise.all(visImgs.map(wait1)),new Promise(r=>timers.push(setTimeout(r,320)))]).then(showRow)}timers.push(setTimeout(markAllOk,700));const stepW=()=>{const a=tr.children[0],b=tr.children[1];if(a&&b){const d=b.offsetLeft-a.offsetLeft;if(d>40)return d}return innerWidth>=900?169:112};let pos=0,vel=0,down=0,hover=0,cool=0,vis=1,raf=0,last=performance.now(),sx=0,sy=0,lx=0,lt=0,tDown=0,dragX=0,lockAxis=0,suppressClick=0,guard=0;const apply=()=>{const w=stepW();if(w>40){let n=0;while(pos>=w&&n++<16){tr.append(tr.firstElementChild);pos-=w}while(pos<0&&n++<16){tr.prepend(tr.lastElementChild);pos+=w}}tr.style.transform=`translate3d(${(-pos).toFixed(2)}px,0,0)`};const coolOff=(ms=700)=>{cool=performance.now()+ms};const endDrag=()=>{if(!down)return;down=0;clearTimeout(guard);vp.classList.remove('drag');if(Math.abs(dragX)>8||performance.now()-tDown>360){suppressClick=1;setTimeout(()=>{suppressClick=0},320)}coolOff(Math.abs(vel)>40?350:550)};const startPt=(cx,cy)=>{down=1;vel=0;sx=lx=cx;sy=cy;tDown=lt=performance.now();dragX=0;lockAxis=0;clearTimeout(guard);guard=setTimeout(()=>{if(down)endDrag()},6000)};const movePt=(cx,cy,ev)=>{if(!down)return;const dx=cx-lx,adx=Math.abs(cx-sx),ady=Math.abs(cy-sy);if(!lockAxis&&(adx>6||ady>6))lockAxis=adx>=ady?1:2;if(lockAxis===1){if(ev&&ev.cancelable)ev.preventDefault();vp.classList.add('drag');const now=performance.now(),dt=Math.max(8,now-lt);pos-=dx;vel=Math.max(-1400,Math.min(1400,(-dx/dt)*1000));dragX=cx-sx;lx=cx;lt=now;apply()}else if(lockAxis===2){endDrag()}};vp.addEventListener('touchstart',e=>{if(e.touches.length===1)startPt(e.touches[0].clientX,e.touches[0].clientY)},{passive:true,signal:sig});vp.addEventListener('touchmove',e=>{if(e.touches.length===1)movePt(e.touches[0].clientX,e.touches[0].clientY,e)},{passive:false,signal:sig});['touchend','touchcancel'].forEach(ev=>addEventListener(ev,endDrag,{passive:true,signal:sig}));vp.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0)startPt(e.clientX,e.clientY)},{passive:true,signal:sig});addEventListener('pointermove',e=>{if(down&&e.pointerType==='mouse')movePt(e.clientX,e.clientY,e)},{passive:false,signal:sig});['pointerup','pointercancel'].forEach(ev=>addEventListener(ev,e=>{if(e.pointerType==='mouse')endDrag()},{passive:true,signal:sig}));vp.addEventListener('contextmenu',e=>{e.preventDefault()},{signal:sig});vp.addEventListener('click',e=>{if(suppressClick){e.preventDefault();e.stopPropagation()}},{capture:true,signal:sig});vp.addEventListener('wheel',e=>{const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:0;if(!d)return;e.preventDefault();pos+=d;vel=0;coolOff(900);apply()},{passive:false,signal:sig});if(matchMedia('(hover:hover) and (pointer:fine)').matches){vp.addEventListener('mouseenter',()=>{hover=1},{signal:sig});vp.addEventListener('mouseleave',()=>{hover=0;coolOff(400)},{signal:sig})}const bo=new IntersectionObserver(es=>{vis=es[es.length-1].isIntersecting},{threshold:.05});bo.observe(fb);const fitNm=()=>$$('.fyb-meta',tr).forEach(m=>{const el=$('.fyb-nm',m);if(!el)return;el.style.transform='';const mw=m.clientWidth-6,sw=el.scrollWidth;if(mw>20&&sw>mw)el.style.transform=`scaleX(${Math.max(.74,mw/sw).toFixed(3)})`});fitNm();addEventListener('resize',fitNm,{passive:true,signal:sig});if(D.fonts&&D.fonts.ready)D.fonts.ready.then(()=>{if(!sig.aborted&&tr.isConnected)fitNm()});sig.addEventListener('abort',()=>{bo.disconnect();clearTimeout(guard);cancelAnimationFrame(raf)});apply();if(!calm){const step=now=>{if(sig.aborted)return;const dt=Math.min(.05,(now-last)/1e3);last=now;if(!down&&vis&&!D.hidden){if(Math.abs(vel)>8){pos+=vel*dt;vel*=Math.pow(.04,dt);apply()}else{vel=0;if(!hover&&now>=cool){pos+=30*dt;apply()}}}raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)}}}}
 /* 首页：首屏画完后，后台悄悄把剩下几 KB 的小图标也拉齐（非省流量模式），不抢首屏通道 */
 if(!id&&!FZ){const net=navigator.connection||{};if(!net.saveData&&!/2g/.test(net.effectiveType||''))timers.push(setTimeout(()=>{const lz=$$('img[loading="lazy"]',app);let k=0;const bump=()=>{if(sig.aborted||k>=lz.length)return;for(let n=0;n<8&&k<lz.length;n++)lz[k++].removeAttribute('loading');if(k<lz.length)timers.push(setTimeout(bump,220))};bump()},1400))}
 /* 首页：实时大厅战报条（轮播本站热玩与最新活动）+ 每分钟同步年度最佳/人气榜/战报条同源数字 */
 if(!id){paintHot(app);timers.push(setInterval(()=>D.hidden||paintHot(app),6e4));const tk=$('#fy-tick',app);if(tk&&!FZ){const items=[];$$('.rk a',app).slice(0,6).forEach(a=>{const h=a.getAttribute('href')||'',gid=h.slice(1),nm=$('b',a)?.textContent||'',sm=$('[data-rkb]',a),bs=sm&&sm.dataset.base!=null?Number(sm.dataset.base):0,sn=sm&&sm.dataset.snap!=null?Number(sm.dataset.snap):0;if(nm)items.push({b:'热玩',h,gid,n:sm?Number(sm.dataset.n)||0:0,base:bs,snap:sn,t:'🔥 '+nm+' · '+mvFmt(hotVal(gid,sm?sm.dataset.n:0,bs,sn))+' 人在玩'})});$$('.ear',app).slice(0,4).forEach(r=>{const g=$('.eaa b',r)?.textContent||'',hd=$('.eax strong',r)?.textContent||'';if(hd)items.push({b:'活动',h:'#events',gid:'',n:0,base:0,snap:0,t:'📢 '+(g?g+' · ':'')+hd})});if(items.length){tk.dataset.gid=items[0].gid||'';tk.dataset.n=items[0].n||0;tk.dataset.base=items[0].base||0;tk.dataset.snap=items[0].snap||0;paintHot(app)}if(items.length>1&&!calm){let ti=1;timers.push(setInterval(()=>{if(D.hidden||!tk.isConnected)return;const x=items[ti++%items.length],txt=x.gid&&G[x.gid]?'🔥 '+G[x.gid].n+' · '+mvFmt(hotVal(x.gid,x.n,x.base,x.snap))+' 人在玩':x.t;tk.dataset.gid=x.gid||'';tk.dataset.n=x.n||0;tk.dataset.base=x.base||0;tk.dataset.snap=x.snap||0;tk.innerHTML=`<span class="fy-tb">${esc(x.b)}</span><a class="fy-ta" href="${esc(x.h)}"><span>${esc(txt)}</span><em>直达 →</em></a>`},3200))}}}
 /* 首页：在屏幕里停住的游戏，600ms 后悄悄预热资料和前几张小图，点进去零等待瞬开 */
 if(!id){const T=new Map(),gl=$$('a.gr',app).filter(a=>G[a.getAttribute('href').slice(1)]),po=new IntersectionObserver(es=>es.forEach(({target:a,isIntersecting:v})=>{clearTimeout(T.get(a));if(v)T.set(a,setTimeout(()=>ahead(a.getAttribute('href').slice(1)),performance.now()<600?600-performance.now():260))}));gl.forEach(a=>po.observe(a));sig.addEventListener('abort',()=>{po.disconnect();T.forEach(t=>clearTimeout(t))})}
 /* 「飞鱼手游」四片砸进来：不只进站播一次，每次重新露出来都重播（滑上来、点回顶部、从别的页面或标签回来、关掉弹层） */
 const wk=$('.wmk',app);if(!calm&&wk){let seen=1;const hit=()=>{seen=1;wk.classList.add('off');void wk.offsetWidth;wk.classList.remove('off');splash()},
  splash=()=>window.FX&&[0,1,2,3].forEach(i=>timers.push(setTimeout(()=>FX.drop(-.36+i*.24,1.0+(i%2)*.12,1.1),260+i*150+(gating?420:0)))),shown=()=>{const r=wk.getBoundingClientRect();return r.bottom>r.height*.5&&r.top<innerHeight};
  const wo=new IntersectionObserver(es=>{const r=es[es.length-1].intersectionRatio;if(r<.02){seen=0;wk.classList.add('off')}else if(r>=.45&&!seen)hit()},{threshold:[0,.02,.45]});wo.observe(wk);sig.addEventListener('abort',()=>wo.disconnect());const wi=$('img',wk);if(wi.complete&&wi.naturalWidth>1)splash();else{wk.classList.add('off');const rdy=()=>{if(wi.naturalWidth<2)return;wi.removeEventListener('load',rdy);if(shown())hit();else seen=0};wi.addEventListener('load',rdy,{signal:sig})}
  on('ov',e=>{if(!e.detail&&shown())hit()});D.addEventListener('visibilitychange',()=>{if(!D.hidden&&shown())hit()},{signal:sig})}
 const bar=$('.bar',app),rail=$('.rail',app),cb=$$('[data-cat]',app),cs=cb.map(b=>$('#c'+b.dataset.cat));let cur=-1,lock=0;
 const set=c=>{if(c===cur)return;cur=c;cb.forEach((b,i)=>b.classList.toggle('on',i===c));const b=cb[c];rail.scrollTo({top:b.offsetTop-rail.clientHeight/2+30,behavior:sm})};
 cb.forEach((b,i)=>b.addEventListener('click',()=>{lock=performance.now()+900;set(i);cs[i].scrollIntoView({behavior:sm,block:'start'})}));
 spy=()=>{const scOn=scrollY>24;bar.classList.toggle('on',scOn);H.classList.toggle('sc',scOn);if(cb.length&&performance.now()>lock){let c=0;cs.forEach((s,i)=>{if(s.getBoundingClientRect().top<=124)c=i});set(c)}if(id&&!PG[id])tabs()};
 let tk=0;on('scroll',()=>{if(!tk)tk=requestAnimationFrame(()=>{tk=0;spy()})},{passive:true});
 /* 首页：倒计时、展开榜单 */
 const cds=$$('[data-exp]',app),ct=()=>cds.forEach(c=>{const d=+c.dataset.exp-Date.now();if(d<=0){const p=c.closest('[data-act],article');if(p)p.hidden=true;return}if(c.hidden)return;const s=Math.floor(d/1e3),p=n=>String(n).padStart(2,'0');c.textContent=d>=1728e5?'剩 '+Math.floor(d/864e5)+' 天':'剩 '+p(Math.floor(s/3600))+':'+p(Math.floor(s/60)%60)+':'+p(s%60);c.classList.toggle('u',d<864e5)});if(cds.length){ct();timers.push(setInterval(ct,1000))}
 $$('.more',app).forEach(m=>m.addEventListener('click',()=>{$$('li[hidden]',m.closest('.box,.wrap')).forEach(l=>l.hidden=false);m.remove()}));
 /* 「N 人已购」滚动数字：原版逐位老虎机 + 常亮流光 + 呼吸光晕 + 全部档位/充值钮点击实时+1同步 */
const roll=(gid,sig)=>{const ns=$$('.bn[data-sale]',app);syncTopBtnCnt(gid);if(!ns.length)return;
 const fmt=n=>Number(n).toLocaleString('zh-CN');
 const val=n=>{const e=saleExtra(gid)[n.dataset.sale];return (Number(n.dataset.n)||0)+(Number.isSafeInteger(e)&&e>0?e:0)};
 const inView=n=>{const r=n.getBoundingClientRect();return r.top<innerHeight+80&&r.bottom>-80};
 /* 逐位锁轮：每一位独立滚动、从左到右依次定格，末尾 5 格全是目标数字，绝不闪错值 */
 const slotTo=(el,txt)=>{
   if(FZ){el.textContent=txt;return 0}
   el._busy=true;
   const tk=el._tk=(el._tk||0)+1,parts=String(txt).split(''),plans=[];let html='',idx=0,maxEnd=0;
   for(const ch of parts){
     if(ch>='0'&&ch<='9'){
       const steps=idx*6+9;let strip='';
       for(let k=0;k<steps-4;k++)strip+='<span>'+Math.floor(Math.random()*10)+'</span>';
       strip+=`<span>${ch}</span>`.repeat(5);
       const dur=760+idx*260;maxEnd=Math.max(maxEnd,dur);
       html+=`<span class="fy-col"><span class="fy-strip">${strip}</span></span>`;
       plans.push({travel:steps*1.5,dur:dur});idx++;
     }else html+=`<span class="fy-sep">${ch===' '?'&nbsp;':ch}</span>`;
   }
   el.innerHTML=html;
   const box=el.closest('.bs');if(box){box.classList.remove('roll');void box.offsetWidth;box.classList.add('roll')}
   el.querySelectorAll('.fy-strip').forEach((strip,s)=>{
     const p=plans[s];setTimeout(()=>{
       if(el._tk!==tk)return;const t0=performance.now();
       const frame=t=>{if(el._tk!==tk)return;const q=Math.min(1,(t-t0)/p.dur),e=q<.82?(1-Math.pow(1-q/.82,2.4)):1-Math.sin((q-.82)/.18*Math.PI)*.05;
         strip.style.transform=`translateY(-${Math.max(0,e*p.travel).toFixed(3)}em)`;
         if(q<1)requestAnimationFrame(frame);else strip.style.transform=`translateY(-${p.travel}em)`};
       requestAnimationFrame(frame);
     },0);
   });
   setTimeout(()=>{if(el._tk===tk)el.textContent=txt;el._busy=false;if(box)setTimeout(()=>box.classList.remove('roll'),450)},maxEnd+120);
   return maxEnd+120;
 };
 ns.forEach(n=>{n._val=val(n);n.dataset.v=n._val;n.textContent=fmt(n._val);const box=n.closest('.bs');if(box)box.style.animationDelay=(Math.random()*6).toFixed(1)+'s'});
 if(!FZ){
   const io=new IntersectionObserver(es=>es.forEach(e=>{
     const n=e.target,box=n.closest('.bs');
     if(e.isIntersecting){
       n._visible=true;
       if(n._seen)return;n._seen=true;
       setTimeout(()=>{if(n._visible&&!D.hidden&&inView(n))slotTo(n,fmt(n._val))},Math.floor(Math.random()*360));
     }else{n._visible=false;n._seen=false;n._busy=false;n._tk=(n._tk||0)+1;if(box)box.classList.remove('roll')}
   }),{threshold:.05,rootMargin:'80px'});
   ns.forEach(n=>io.observe(n));sig.addEventListener('abort',()=>io.disconnect());
   /* 可见区循环滚：每 2.6 秒随机亮 1—2 个数字，用户盯几秒一定能看到滚动，不会只滚一次就静止 */
   const loop=setInterval(()=>{
     if(D.hidden)return;
     const vis=ns.filter(n=>n._visible&&!n._busy&&inView(n));if(!vis.length)return;
     const take=Math.min(vis.length,Math.random()<.35?2:1);
     for(let i=0;i<take;i++){const n=vis.splice(Math.floor(Math.random()*vis.length),1)[0];slotTo(n,fmt(n._val))}
   },2600);
   sig.addEventListener('abort',()=>clearInterval(loop));
 }
 $$('.tb,.ldr',app).forEach(tb=>{const n=$('.bn[data-sale]',tb),btn=$('.go',tb);if(!n||!btn)return;btn.addEventListener('click',()=>{bumpSale(gid,n.dataset.sale,n);hitHot(gid)})});
};
let tabs=()=>{};if(id===TD)trade(sig);else if(id===EV)D.title='最新活动 · 飞鱼手游';else if(id)tabs=page(id,sig,roll)||tabs;spy()};
/* ---------- 游戏页 ---------- */
const cache={},readyCache={};let verDirty=0;window.FRESH=()=>{verDirty=1;for(const k in cache){delete cache[k];delete readyCache[k]}};const data=id=>cache[id]||(cache[id]=Promise.race([fetch((RT?'/':'')+'d/'+id+'.json?v='+window.VER).then(r=>{if(!r.ok)throw Error(r.status);return r.json()}),new Promise((_,no)=>setTimeout(no,15e3,Error('慢')))]).then(window.GROW||(g=>g)).then(g=>(readyCache[id]=g)).catch(e=>{delete cache[id];delete readyCache[id];throw e}));
/* 一次只取一款，眼前的先取；小图每款备前三张、总共最多 8 款，不多花玩家流量。省流量模式和慢网不备 */
const ahead=(()=>{const Q=[],S=new Set();let on=0,c=0;const run=()=>{if(on||!Q.length)return;on=1;data(Q.pop()).then(g=>{if(g.welfare.length&&c++<8)g.welfare.slice(0,3).forEach(w=>{new Image().src=w.thumb})}).catch(()=>{}).then(()=>setTimeout(()=>{on=0;run()},150))};
 return id=>{const net=navigator.connection||{};if(S.has(id)||net.saveData||/[23]g/.test(net.effectiveType||''))return;S.add(id);Q.push(id);run()}})();
/* 小图都露面之后，再悄悄把前两张清晰大图备好：点开就是清楚的。省流量模式和慢网不备 */
const warm=(body,sig)=>{const L=$$('.pi img',body).slice(0,2),net=navigator.connection||{};if(!L.length||net.saveData||/[23]g/.test(net.effectiveType||''))return;const go=()=>{if(!sig.aborted)L.forEach(i=>W(i.dataset.full))};Promise.race([Promise.all(L.map(i=>i.classList.contains('ok')?1:new Promise(r=>i.addEventListener('load',r,{once:true,signal:sig})))),new Promise(r=>timers.push(setTimeout(r,6e3)))]).then(()=>timers.push(setTimeout(go,900)))};
const page=(id,sig,roll)=>{let x=G[id];const gi=$('#gi'),h=$('.gnm',app);const wireAjs=()=>{const ah=$('#ajs1');if(ah)$$ ('.ajs-x',ah).forEach(b=>b.onclick=()=>b.closest('details').removeAttribute('open'))};
 const top=()=>{D.title=x.n+' · 飞鱼手游';gi.src=x.i;gi.alt=x.n;h.dataset.t=x.n;h.firstElementChild.textContent=x.n;h.style.setProperty('--n',w(x.n));$('#gl').innerHTML=x.l.split('，').map((p,i,a)=>`<span>${esc(p)}${i<a.length-1?'，':''}</span>`).join('');$('#gm').textContent=x.m||'';
  const ghb=$('#ghb',app),ghbi=$('#ghbi',app);if(ghb){const bp=window.BP&&window.BP[id],ph=window.BPH&&window.BPH[id],art=bp||x.i;ghb.classList.toggle('soft',!bp);ghb.style.backgroundImage=ph?`url("${ph}")`:'';if(ghbi&&ghbi.getAttribute('src')!==art){ghbi.classList.remove('ok');ghbi.src=art;seen1(ghb)}}
  const hc=$('#hcta',app);if(hc){const cs=[x.r&&`<a class="c1" href="${esc(x.r)}" ${X}>注册账号</a>`,x.d&&`<a class="c2" href="${esc(x.d)}" ${X}>下载游戏</a>`].filter(Boolean);hc.classList.toggle('one',Boolean(x.r)^Boolean(x.d));hc.hidden=!cs.length;hc.innerHTML=cs.join('')}
  if(!x.q)return;const t=window.HEAD(x),iv=$('#inv');iv.hidden=!t.inv;iv.innerHTML=t.inv;$('#vp').innerHTML=t.vp;const ah=$('#ajs1');if(ah){ah.hidden=!t.ajs;ah.innerHTML=t.ajs||'';wireAjs()}$$('[data-q]',app).forEach(e=>e.href=x.q);
  [['data-r',x.r],['data-d',x.d],['data-p',x.p]].forEach(([k,u])=>$$('['+k+']',app).forEach(e=>{u?e.href=u:e.removeAttribute('href');e.closest('li').hidden=!u}))};
 const body=$('#gd'),tb=$$('.seg a',app),own=!!$('.sec,.pi',body);if(own)wireAjs();else top();
 const gh=$('.gh',app);if(gh)gh.style.setProperty('--gh',x.h||'#e6ab42');
 window.FX&&FX.tint(x.h);ls('fy2r',[id,...ls('fy2r').filter(i=>i!==id)].slice(0,12));
 const fb=$('#fav'),fv=()=>{const on=ls('fy2f').includes(id);fb.classList.toggle('on',on);fb.setAttribute('aria-pressed',on)};fb.addEventListener('click',()=>{const l=ls('fy2f');ls('fy2f',l.includes(id)?l.filter(i=>i!==id):[id,...l]);fv()});fv();
 let ss=[],tries=0,segLock=0;
 const setSeg=i=>ss.forEach((a,k)=>a[0].classList.toggle('on',k===i));
 tb.forEach(a=>a.addEventListener('click',e=>{const i=ss.findIndex(p=>p[0]===a);if(i<0)return;e.preventDefault();segLock=performance.now()+850;setSeg(i);mvScrollTo(ss[i][1]);if(a.getAttribute('href')==='#play-routes'&&curG)openMv('tier')},{signal:sig}));
 /* 正式站的网页自带攻略：资料没取到就留着原文悄悄重试，不许拿「没加载出来」把好好的内容换掉；
    同版本直进时原地更新人数续涨和看图数据，绝不把 SSR 整块清空重绘（避免页面跳动、关掉刚展开的攻略）。 */
 wn=x.n;wel=$$('.pi img',body).map(i=>{const sz=i.dataset.sz?i.dataset.sz.split('x').map(Number):null;return {src:i.dataset.full,thumb:i.getAttribute('src'),originalSrc:i.dataset.raw||'',size:sz&&sz[0]&&sz[1]?sz:null}});
 const renderG=g=>{if(sig.aborted)return;curG=g;const headDiff=g.x&&JSON.stringify({...G[id],...g.x})!==JSON.stringify(x);if(headDiff){x=Object.assign(G[id],g.x);top()}
  if(x.sp==='v3'){const slList=(window.SL&&window.SL[id])||[];if(!own||verDirty||!$('.sp3-wrap',body))body.innerHTML=window.SP3(x,g,slList);seen1(body);wel=[];wn=g.name;wireSp3(body,sig,slList);spy();dispatchEvent(new CustomEvent('filled',{detail:id}));return}
  const dk=$('#mv-deck',app);
  if(own&&!verDirty){const sc=new Map();[...(g.sales||[]),...(g.tierCards||[]).flatMap(c=>c.tiers)].forEach(s=>{if(s.count!=null)sc.set(s.name,s.count)});$$('.bn[data-sale]',app).forEach(el=>{const v=sc.get(el.dataset.sale);if(v!=null)el.dataset.n=v});if(dk&&!dk.childElementCount&&window.M4)dk.innerHTML=window.M4.deck(g)}
  else{const kept=new Map($$('.pi img.ok',body).map(i=>[i.getAttribute('src'),i]));body.innerHTML=window.DT(g);$$('.pi img',body).forEach(i=>{const o=kept.get(i.getAttribute('src'));if(o)i.replaceWith(o)});if(dk&&window.M4)dk.innerHTML=window.M4.deck(g)}
  seen1(body);wel=g.welfare;wn=g.name;roll(id,sig);
  const segEl=$('.seg',app),gl=tb.find(a=>a.getAttribute('href')==='#play-routes'||a.getAttribute('href')==='#guide');if(gl&&!$('#play-routes')&&$('#guide'))gl.setAttribute('href','#guide');
  const l=tb.find(a=>/^#(?:welfare|fy-firstbuy|fy-welfare-packs)$/.test(a.getAttribute('href')||''))||tb[2],at=g.welfare.length?'welfare':$('#fy-firstbuy')?'fy-firstbuy':$('#fy-welfare-packs')?'fy-welfare-packs':'';if(l){l.hidden=!at;l.textContent=at==='welfare'?'福利图':'礼包';l.setAttribute('href','#'+at)}
  ss=tb.filter(a=>!a.hidden).map(a=>[a,$(a.getAttribute('href'))]).filter(a=>a[1]);
  ss.sort((a,b)=>(a[1].compareDocumentPosition(b[1])&Node.DOCUMENT_POSITION_FOLLOWING)?-1:1);
  if(segEl)ss.forEach(p=>segEl.append(p[0]));
  warm(body,sig);calc(body,g);spy();dispatchEvent(new CustomEvent('filled',{detail:id}));
  if(RT&&own&&!tplReady('home')){const net=navigator.connection||{};if(!net.saveData&&!/[23]g/.test(net.effectiveType||''))timers.push(setTimeout(()=>loadTpl('home').catch(()=>{}),1500))}};
const wireSp3=(root,sig,slides)=>{const car=$('[data-sp3-car]',root),tr=$('[data-sp3-track]',root),dots=$$('[data-sp3-dot]',root);if(!car||!tr||tr._wired)return;tr._wired=1;const fi=$('.sp3-slide img',tr),fit=()=>{if(fi&&fi.naturalWidth&&fi.naturalHeight){const ar=Math.max(1.2,Math.min(2.2,fi.naturalWidth/fi.naturalHeight));car.style.setProperty('--sp3-ar',ar.toFixed(3))}};if(fi){if(fi.complete)fit();else fi.addEventListener('load',fit,{once:true,signal:sig})}const n=dots.length;let idx=0,sx=0,sy=0,dx=0,dragging=0,autoT=0;
 const goTo=i=>{if(!n)return;idx=(i+n)%n;tr.style.transform=`translate3d(${-idx*100}%,0,0)`;dots.forEach((d,k)=>{const on=k===idx;d.classList.toggle('on',on);d.setAttribute('aria-selected',on)})};
 const kick=()=>{clearInterval(autoT);if(n>1&&!calm)autoT=setInterval(()=>{if(!D.hidden&&!dragging&&tr.isConnected)goTo(idx+1)},4200)};
 dots.forEach((d,k)=>d.addEventListener('click',()=>{goTo(k);kick()},{signal:sig}));
 tr.addEventListener('touchstart',e=>{if(e.touches.length===1){sx=e.touches[0].clientX;sy=e.touches[0].clientY;dx=0;dragging=1;clearInterval(autoT)}},{passive:true,signal:sig});
 tr.addEventListener('touchmove',e=>{if(!dragging||e.touches.length!==1)return;dx=e.touches[0].clientX-sx;if(Math.abs(dx)>Math.abs(e.touches[0].clientY-sy)&&e.cancelable)e.preventDefault()},{passive:false,signal:sig});
 const end=()=>{if(!dragging)return;dragging=0;if(Math.abs(dx)>42)goTo(idx+(dx<0?1:-1));dx=0;kick()};
 tr.addEventListener('touchend',end,{passive:true,signal:sig});tr.addEventListener('touchcancel',end,{passive:true,signal:sig});
 sig.addEventListener('abort',()=>clearInterval(autoT));kick()};
 const fill=()=>{if(!own&&readyCache[id]&&!verDirty){renderG(readyCache[id]);return}if(own&&x.sp==='v3')wireSp3(body,sig,(window.SL&&window.SL[id])||[]);if(!own)body.innerHTML='<p class="ldg" role="status">正在打开攻略…</p>';data(id).then(renderG,()=>{if(sig.aborted)return;if(own){if(tries++<40)timers.push(setTimeout(fill,4e3));return}body.innerHTML='<p class="ldg">攻略没加载出来<br><button class="btn s p" type="button">再试一次</button></p>';$('button',body).onclick=fill;if(tries++<40)timers.push(setTimeout(fill,2500))})};fill();
 return ()=>{const s=$('.seg',app);if(!s)return;const hl=H.classList.contains('has-lrc'),dk=innerWidth>=900;s.classList.toggle('st',s.getBoundingClientRect().top<=(hl?(dk?102:98):(dk?60:56)));if(!ss.length||performance.now()<segLock)return;if(innerHeight+scrollY>=H.scrollHeight-28)return setSeg(ss.length-1);let c=0;ss.forEach((a,i)=>{if(a[1].getBoundingClientRect().top<=(hl?(dk?186:178):142))c=i});setSeg(c)}};
const calc=(r,g)=>$$('.calc',r).forEach(f=>{const a=$('[data-old]',f),b=$('[data-new]',f),o=$('output',f),ok=v=>/^\d{1,8}(?:\.\d{1,2})?$/.test(v),go=()=>{if(!a.value||!b.value){o.textContent='填好两个金额，就能看到预计补偿。';return}if(!ok(a.value)||!ok(b.value)){o.textContent='请填写非负人民币金额，最多两位小数。';return}const l=+a.value,n=+b.value,v=f.dataset.calc==='half-cap'?Math.min(l/2,n):l>=1000&&l<=5000&&n>=l?l:l>=5001&&n>5000?Math.min(l,n):null;o.textContent=v==null?'这个金额暂不满足转区条件，进群问客服能否转入。':'预计补偿：'+v.toFixed(2)+' 平台币。带上充值记录进群申请。'};a.addEventListener('input',go);b.addEventListener('input',go)});
/* ---------- 悬浮回顶部：首页、游戏文档、交易专区、搜索/歌单/收藏/福利大图里都有；外圈是看到哪儿了 ---------- */
{const u=$('#up');let k=0;const box=()=>{const o=$$('.ov').find(o=>!o.hidden);return o?$('.bdw',o):null};
 const see=()=>{k=0;const b=box(),y=b?b.scrollTop:scrollY,v=b?b.clientHeight:innerHeight,m=(b?b.scrollHeight:H.scrollHeight)-v;u.hidden=y<v*.7;u.classList.toggle('iov',!!b);u.style.setProperty('--p',m>0?Math.min(1,y/m).toFixed(3):0)},q=()=>{if(!k)k=requestAnimationFrame(see)};
 addEventListener('scroll',q,{capture:true,passive:true});addEventListener('ov',q);addEventListener('resize',q);
 /* 页面很长：先跳到离顶部不远，再滑上去，一下就到 */
 u.addEventListener('click',()=>{const b=box(),t=b||window,v=b?b.clientHeight:innerHeight;if((b?b.scrollTop:scrollY)>v*1.6)t.scrollTo({top:v*1.2,behavior:'instant'});t.scrollTo({top:0,behavior:sm});u.blur()})}
/* ---------- 翻页：不跳走、不重载，歌一直放 ---------- */
const TPL_KEY={home:'h',[EV]:'e',[TD]:'a'},TPL_SEL={home:'#th',[EV]:'#te',[TD]:'#ta'};
const tplCache={},tplPend={};
const tplReady=k=>!!(tplCache[k]||$(TPL_SEL[k]));
const loadTpl=k=>{if(tplCache[k])return Promise.resolve(tplCache[k]);const el=$(TPL_SEL[k]);if(el)return Promise.resolve(tplCache[k]=el.content);const u=window.TPL&&window.TPL[TPL_KEY[k]];if(!u)return Promise.reject(Error('缺模板'));return tplPend[k]||(tplPend[k]=Promise.race([fetch(u).then(r=>{if(!r.ok)throw Error(r.status);return r.text()}),new Promise((_,no)=>setTimeout(no,15e3,Error('慢')))]).then(html=>{const t=D.createElement('template');t.innerHTML=html;return (tplCache[k]=t.content)}).finally(()=>{delete tplPend[k]}))};
let cur=null,ctl,timers=[],keep=null,navSeq=0;
const parse=()=>{const h=location.hash.replace(/^#(?:t[\d.]+-)?(?:v\d-?)?/,'');if(G[h]||PG[h])return h;const p=RT&&h!=='home'?location.pathname.split('/')[1]:'';return G[p]||PG[p]?p:''};
const mount=(id,o,frag)=>{closeMv();curG=null;if(cur===''){const l=$$('a',app).filter(a=>a.getAttribute('href')==='#'+id&&a.id!=='rec'),i=Math.max(0,l.indexOf(o.a)),e=l[i];keep={y:scrollY,h:'#'+id,i,t:e&&e.offsetParent?e.getBoundingClientRect().top:null}}const back=cur&&!id;if(ctl)ctl.abort();timers.forEach(t=>{clearInterval(t);clearTimeout(t)});timers=[];ctl=new AbortController();cur=id;
 H.style.overflow='';H.classList.toggle('gp',!!id);H.classList.toggle('sp3',!!(id&&G[id]&&G[id].sp==='v3'));/* 正式站的网页里已经带着内容，第一次进来直接用，不重画，顺手收入内存模板缓存 */
 const s=app.dataset.s;app.removeAttribute('data-s');if(s===(id||'home')){$$('a[href^="/"]',app).forEach(a=>{const m=/^\/([\w-]*)\/?$/.exec(a.getAttribute('href'));if(m)a.setAttribute('href','#'+(m[1]||'home'))});if(TPL_KEY[s]&&!tplCache[s]){const t=D.createElement('template'),id0=t.content.ownerDocument;for(const n of app.childNodes)t.content.append(id0.importNode(n,true));tplCache[s]=t.content}}else if(frag)app.replaceChildren(frag.cloneNode(true));else app.replaceChildren($(PG[id]?PG[id][0]:id?'#tg':'#th').content.cloneNode(true));seen1(app);
 if(!calm&&!o.quiet&&!o.gate&&!o.vt){app.classList.remove('fy-in');void app.offsetWidth;app.classList.add('fy-in');timers.push(setTimeout(()=>app.classList.remove('fy-in'),280))}
 if(window.FX){FX.scene(window.SCN[id===EV?'e':id?'g':'h']);if(!id||PG[id])FX.tint(null)}
 const k=back&&keep;scrollTo({top:k?k.y:0,behavior:'instant'});if(!id)D.title=window.HT||'飞鱼手游';
 boot(id,ctl.signal,timers);if(o.at){const b=/^\w+$/.test(o.at)&&$(`[data-tab="${o.at}"]`,app);if(b)pane(b,1);else to($('#'+o.at))}
 if(k&&k.t!==null){const e=$$('a',app).filter(a=>a.getAttribute('href')===k.h&&a.id!=='rec')[k.i];if(e&&e.offsetParent&&k.y>0)scrollTo({top:scrollY+e.getBoundingClientRect().top-k.t,behavior:'instant'})}
 if(!o.quiet)try{if(RT){if(location.pathname!==at(id)||location.hash)history.pushState(null,'',at(id))}else if(location.hash!==at(id))location.hash=at(id)}catch(_){}
 dispatchEvent(new CustomEvent('page',{detail:id}))};
const vtMount=(id,o,frag)=>{const canVt=!calm&&!FZ&&!o.quiet&&!o.gate&&typeof D.startViewTransition==='function'&&cur!==null;
 if(!canVt)return mount(id,o,frag);
 const cls=id?'vt-go':'vt-bk';H.classList.remove('vt-go','vt-bk');H.classList.add(cls);
 const prep=id&&!PG[id]&&!readyCache[id]?Promise.race([data(id).catch(()=>null),new Promise(r=>setTimeout(r,110))]):Promise.resolve();
 try{const vt=D.startViewTransition(()=>prep.then(()=>mount(id,{...o,vt:1},frag)));vt.finished.catch(()=>{}).finally(()=>H.classList.remove(cls))}
 catch(_){H.classList.remove(cls);mount(id,o,frag)}};
const go=(id,o={})=>{if(cur===id){scrollTo({top:0,behavior:sm});return}
 const seq=++navSeq,tk=id?PG[id]?id:'':'home',s=app.dataset.s;
 if(s===(id||'home')||!tk)return vtMount(id,o,null);
 if(tplCache[tk])return vtMount(id,o,tplCache[tk]);
 const el=$(TPL_SEL[tk]);if(el)return vtMount(id,o,(tplCache[tk]=el.content));
 loadTpl(tk).then(frag=>{if(seq===navSeq)vtMount(id,o,frag)},()=>{if(seq===navSeq&&RT)location.href=at(id)})};
/* 进专区先换场：两片黑鳍从两边合拢，中间闪出专区名，再一下撕开——底下已经是另一个世界。返回、手机后退不拦，直接回 */
let gating=0;const enter=(id,o)=>{const g=$('#gate');if(calm||!PG[id]||cur===id)return go(id,o);if(gating)return;gating=1;const seq=++navSeq,tp=loadTpl(id).catch(()=>null);const b=$('b',g);b.dataset.t=$('i',b).textContent=PG[id][1];g.className='';g.hidden=false;void g.offsetWidth;g.className='in';
 setTimeout(()=>{tp.then(frag=>{const open=()=>{g.className='in out';setTimeout(()=>{g.hidden=true;g.className='';gating=0;H.style.removeProperty('--gd')},620)};if(seq!==navSeq)return open();H.style.setProperty('--gd','.42s');if(frag)mount(id,{...o,gate:1},frag);else if(RT)return location.href=at(id);requestAnimationFrame(()=>setTimeout(open,170))})},360)};
addEventListener('click',e=>{const T=e.target;if(!T.closest)return;
 if(T.closest('[data-mv-tier],[data-go-all]'))return openMv('tier');
 if(T.closest('[data-mv-cdk]'))return openMv('cdk');
 if(T.closest('[data-go-cr]'))return openMv('crown');
 const rz=T.closest('[data-rz]');if(rz)return openMv(rz.dataset.rz==='crown'?'crown':'tier',rz.dataset.rz);
 if(T.closest('[data-copy-crown]')&&curG&&window.M4)return copy(T.closest('[data-copy-crown]'),window.M4.extractCrown(curG).tpl,'✓ 已复制冠名申请模板 · 进群粘贴发客服');
 if(T.closest('[data-open-wel]'))return wel.length?big(0):mvScrollTo($('#welfare'));
 const regC=T.closest('#hcta .c1');if(regC&&cur&&G[cur]){const iv=$('#inv b',app),vc=(iv&&iv.textContent.trim())||G[cur].v||'';if(vc)copy(regC,vc,'✓ 已顺手为你复制邀请码 '+vc+' · 注册页直接粘贴')}
 if(cur&&G[cur]&&T.closest('#hcta a,.mv-ucard,[data-r],[data-d],[data-p],.pay'))hitHot(cur);
 const wingP=T.closest('.gk [data-p]');if(wingP&&curG){e.preventDefault();return openMv('tier')}
 const o=T.closest('[data-open]');if(o)return o.closest('#mus')?0:open(o.dataset.open);if(T.closest('[data-x]'))return close();
 if(T.closest('[data-clr]')){ls('fy2r',[]);return lib()}
 const tw=T.closest('[data-tw]');if(tw){e.preventDefault();side(tw.dataset.tw);if(!tw.closest('.tdt'))to($('.tdt'));return}const td=T.closest('[data-td]');if(td){e.preventDefault();const k=td.dataset.td;form(k);side(k);$('#tfm').hidden=true;$('#tfp').textContent='';return to($('#form'))}const dl=deal(T);if(dl===1)return;
 const c=T.closest('[data-copy]');if(c)return copy(c,c.dataset.copy);
 const tb=T.closest('[data-tab]');if(tb)return pane(tb);
 /* 一行一条：点开就地展开全文，同时只开一条；开在屏幕下半截就往上挪，让全文露出来 */
 const xp=T.closest('[data-xp]');if(xp){const r=xp.closest('[data-act]'),open=!r.classList.contains('open');$$('[data-act].open',app).forEach(x=>{if(x===r)return;x.classList.remove('open');$(':scope>.ead',x).hidden=true;$(':scope>[data-xp]',x).setAttribute('aria-expanded','false')});r.classList.toggle('open',open);$(':scope>.ead',r).hidden=!open;xp.setAttribute('aria-expanded',open);if(open){const t=$('.eatabs',app),top=t?t.getBoundingClientRect().bottom:80,y=r.getBoundingClientRect().top;if(y<top||y>innerHeight*.55)scrollBy({top:y-top-8,behavior:sm})}return}const l=T.closest('[data-lb]');if(l)return big(+l.dataset.lb);
 const tp=T.closest('[data-tp]');if(tp){const s=tp.closest('.sec');$$('[data-tp]',s).forEach(x=>x.classList.toggle('on',x===tp));$$('[data-tpc]',s).forEach(x=>x.hidden=x.dataset.tpc!==tp.dataset.tp);return}
 const pick=k=>{$$('[data-rt]').forEach(x=>{const y=x.dataset.rt===k;x.classList.toggle('on',y);x.setAttribute('aria-selected',y)});$$('[data-rtp]').forEach(x=>x.hidden=x.dataset.rtp!==k)};const rt=T.closest('[data-rt]');if(rt)return pick(rt.dataset.rt);
 const a=T.closest('a[href^="#"]');if(!a)return;e.preventDefault();const h=a.getAttribute('href').slice(1);if(G[h])hitHot(h);if(a.dataset.jump)pick(a.dataset.jump);if(h==='home'||PG[h]||G[h]){if(a.closest('.ov')&&shut()&&pad){pad=0;try{history.replaceState(null,'',at(h==='home'?'':h))}catch(_){}}return enter(h==='home'?'':h,{a,at:a.dataset.at})}if(h==='top')return scrollTo({top:0,behavior:sm});const tq=/^\w+$/.test(h)&&$(`[data-tab="${h}"]`,app);if(tq)return pane(tq,1);const t=D.getElementById(h);if(t){if(t.tagName==='DETAILS')t.open=true;t.scrollIntoView({behavior:sm,block:'start'})}});
addEventListener('pointerover',e=>{const a=e.target.closest&&e.target.closest('a[href^="#"]'),h=a&&a.getAttribute('href').slice(1);if(h&&G[h])data(h).then(g=>{if(e.pointerType==='mouse')g.welfare.slice(0,6).forEach(w=>{new Image().src=w.thumb})}).catch(()=>{})},{passive:true});
addEventListener('pointerdown',e=>{const a=e.target.closest&&e.target.closest('a[href^="#"]'),h=a&&a.getAttribute('href').slice(1);if(h&&G[h])data(h).catch(()=>{})},{passive:true});
addEventListener('keydown',e=>{if(e.key==='Escape'){if(closeMv())return;close()}if(e.key==='/'&&!/INPUT|TEXTAREA/.test(D.activeElement.tagName)){e.preventDefault();open('wall')}if(e.key==='Tab'){const o=$$('.ov').find(o=>!o.hidden);if(o){const f=$$('button,a[href],input',o).filter(n=>n.getClientRects().length),a=f[0],z=f[f.length-1];if(e.shiftKey&&D.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&D.activeElement===z){e.preventDefault();a.focus()}}}});
addEventListener('hashchange',()=>{const p=parse();if(p!==cur&&!(location.hash&&!p&&!/^#(home|v\d)?$/.test(location.hash))){shut();go(p,{quiet:1});if(RT)history.replaceState(null,'',at(p))}});
if(RT){addEventListener('popstate',()=>{const p=parse();if(p!==cur)go(p,{quiet:1});if(location.hash)history.replaceState(null,'',at(p))});const p=parse();if(location.hash||location.search)try{history.replaceState(null,'',at(p))}catch(_){}}
go(parse(),{quiet:1})})();

}catch(e){setTimeout(()=>{throw e})}
try{/* 试看链接不让放外站音乐：这种地方只摆歌单，不去碰音源 */
window.NOMUS=!/^(127\.0\.0\.1|localhost|(www\.)?feiyu5\.com)$/.test(location.hostname);
if(window.NOMUS){const r=document.getElementById('fy-music');r.id='fy-music-off';r.querySelector('[role=status]').textContent='这个试看链接放不了歌，正式网站点一下就响';r.querySelector('[data-music-play]').hidden=true;r.querySelector('[data-music-next]').hidden=true;const lp=r.querySelector('[data-music-loop]');if(lp)lp.hidden=true;r.querySelector('#mas').hidden=true;r.querySelector('.fy-music-panel').hidden=false;r.querySelectorAll('[data-music-track]').forEach(b=>b.disabled=true)}

}catch(e){setTimeout(()=>{throw e})}
try{(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.FYMusicShuffle=factory();})(typeof window==='undefined'?globalThis:window,function(){'use strict';
function clean(ids,saved){var pool=Array.from(new Set(ids.map(String))),key=pool.join(','),last=saved&&pool.includes(String(saved.last))?String(saved.last):null;
var remaining=saved&&saved.pool===key&&Array.isArray(saved.remaining)?Array.from(new Set(saved.remaining.map(String))).filter(function(id){return pool.includes(id)&&id!==last;}):[];
return {ids:pool,pool:key,remaining:remaining,last:last};}
function next(ids,saved,random){var state=clean(ids,saved),bag=state.remaining.slice();random=random||Math.random;if(!bag.length){bag=state.ids.slice();for(var i=bag.length-1;i>0;i--){var j=Math.floor(random()*(i+1));j=Math.max(0,Math.min(i,j));var item=bag[i];bag[i]=bag[j];bag[j]=item;}}
if(bag.length>1&&bag[0]===state.last){var other=bag.findIndex(function(id){return id!==state.last;}),first=bag[0];bag[0]=bag[other];bag[other]=first;}
var id=bag.shift()||null;return {id:id,state:{pool:state.pool,remaining:bag,last:id||state.last}};}
function remember(ids,saved,id){var state=clean(ids,saved);id=String(id);return {pool:state.pool,remaining:state.remaining.filter(function(other){return other!==id;}),last:state.ids.includes(id)?id:state.last};}
return {next:next,remember:remember};
});

}catch(e){setTimeout(()=>{throw e})}
try{(function(){'use strict';
window.FYMusicWave={attach:function(root,audio){
var host=root.querySelector('.fy-music-host'),bar=root.querySelector('.fy-music-bar'),panel=root.querySelector('.fy-music-panel'),disc=root.querySelector('.fy-music-disc'),title=root.querySelector('.fy-music-title')||root.querySelector('.fy-music-label strong');audio.controls=false;audio.hidden=true;host.hidden=true;
var canvas=document.createElement('canvas');canvas.className='fy-spectrum';canvas.hidden=true;canvas.setAttribute('role','img');canvas.setAttribute('aria-label','随歌曲节奏变化的音乐频谱');bar.insertBefore(canvas,root.querySelector('.fy-music-actions'));
var cover=document.createElement('img');cover.className='fy-music-cover';cover.alt='当前歌曲封面';cover.hidden=true;disc.appendChild(cover);
var strip=document.createElement('div');strip.className='fy-player-strip';strip.id='fy-music-controls';strip.hidden=true;strip.innerHTML='<span class="fy-player-time">0:00 / --:--</span><label class="fy-player-timeline"><span class="fy-player-sr">播放进度</span><input type="range" min="0" max="1000" step="1" value="0" aria-label="播放进度" disabled></label><button type="button" class="fy-player-next" aria-label="随机换一首"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 5 10 7-10 7zM18 5v14" fill="currentColor" stroke="currentColor" stroke-width="2"/></svg></button><button type="button" class="fy-player-mute" aria-label="静音"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4zM16 8q5 4 0 8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button><input class="fy-player-volume" type="range" min="0" max="1" step=".05" value="1" aria-label="音乐音量">';root.insertBefore(strip,panel);
var ctx=canvas.getContext('2d'),seek=strip.querySelector('.fy-player-timeline input'),time=strip.querySelector('.fy-player-time'),volume=strip.querySelector('.fy-player-volume'),mute=strip.querySelector('.fy-player-mute'),width=70,height=32,raf=0,lastFrame=0,features=null,request=0,abort,selected,hasPlayed=false,expanded=false,reduced=matchMedia('(prefers-reduced-motion: reduce)');
function clock(t){if(!Number.isFinite(t))return '--:--';t=Math.max(0,Math.floor(t));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0');}
function progress(){var duration=audio.duration,valid=Number.isFinite(duration)&&duration>0;seek.disabled=!valid;seek.value=valid?Math.round(audio.currentTime/duration*1000):0;seek.style.setProperty('--progress',seek.value/10+'%');seek.setAttribute('aria-valuetext',clock(audio.currentTime)+' / '+clock(duration));time.textContent=clock(audio.currentTime)+' / '+clock(duration);}
function power(band){if(!features)return 0;var at=Math.max(0,Math.min(features.frames-1,audio.currentTime/features.step)),first=Math.floor(at),next=Math.min(first+1,features.frames-1),fraction=at-first;return (features.samples[first*features.bands+band]*(1-fraction)+features.samples[next*features.bands+band]*fraction)/255;}
function paint(){if(!ctx||width<1)return;ctx.clearRect(0,0,width,height);canvas.dataset.spectrumMode=features?'track-spectrum':'unavailable';var bars=width<45?12:width<100?18:24,unit=width/bars,barWidth=Math.max(1,Math.min(5,unit-1)),colors=['#ff4b3b','#ff6a3c','#ff8f4a','#ffb766','#ffe0a8'];
for(var i=0;i<bars;i++){var level=0;if(features){var first=Math.floor(i*features.bands/bars),last=Math.max(first+1,Math.floor((i+1)*features.bands/bars));for(var band=first;band<last;band++)level=Math.max(level,power(band));}var tall=2+Math.pow(level,.65)*(height-4),x=(i+.5)*unit-barWidth/2;ctx.fillStyle=colors[Math.min(4,Math.floor(i/bars*5))];ctx.globalAlpha=features ? .55+level*.45 : .2;ctx.fillRect(x,height-tall-1,barWidth,tall);}ctx.globalAlpha=1;
}
function visible(){return !document.hidden&&!document.documentElement.classList.contains('fy-motion-suspended')&&!canvas.hidden;}
function stop(){cancelAnimationFrame(raf);raf=0;lastFrame=0;paint();}
function tick(now){raf=0;if(!visible()||audio.paused||audio.ended||root.dataset.musicState!=='playing'||reduced.matches){paint();return;}if(now-lastFrame>=32){lastFrame=now;paint();}raf=requestAnimationFrame(tick);}
function revealCover(){var show=hasPlayed&&cover.naturalWidth>0;cover.hidden=!show;disc.classList.toggle('has-cover',show);}
function sync(){strip.hidden=!expanded;if(root.dataset.musicState==='playing'&&selected){hasPlayed=true;title.textContent=selected.name;title.title=selected.name+' · '+selected.artist;title.setAttribute('aria-label','正在播放：'+selected.name+'，'+selected.artist);canvas.hidden=false;revealCover();}if(visible()&&!audio.paused&&!audio.ended&&root.dataset.musicState==='playing'&&!reduced.matches){if(!raf)raf=requestAnimationFrame(tick);}else stop();}
function resize(){var size=canvas.getBoundingClientRect();if(size.width<1)return;width=size.width;height=size.height;var scale=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.round(width*scale);canvas.height=Math.round(height*scale);if(ctx)ctx.setTransform(scale,0,0,scale,0,0);paint();sync();}
function track(t){request++;if(abort)abort.abort();selected=t;features=null;hasPlayed=false;title.textContent='听歌逛游戏';title.removeAttribute('aria-label');title.removeAttribute('title');canvas.hidden=true;strip.hidden=!expanded;disc.classList.remove('has-cover');cover.hidden=true;cover.removeAttribute('src');if(t.coverUrl){var coverUrl=new URL(t.coverUrl,location.origin+'/');if(coverUrl.origin===location.origin&&/^\/assets\/music-covers\/[a-z0-9_-]+\.jpg$/i.test(coverUrl.pathname)){cover.src=coverUrl.href;cover.alt=t.name+' · '+t.artist+'，歌曲封面';}}progress();paint();if(!t.waveUrl||typeof AbortController!=='function')return;var url;try{url=new URL(t.waveUrl,location.origin+'/');}catch(e){return;}if(url.origin!==location.origin||!/^\/assets\/music-wave\/[a-z0-9_-]+\.json$/i.test(url.pathname))return;var current=request;abort=new AbortController();fetch(url.href,{credentials:'omit',signal:abort.signal}).then(function(r){if(!r.ok)throw Error('spectrum unavailable');return r.json();}).then(function(data){if(current!==request||data.v!==2||data.bands!==24||!(data.step>=.05&&data.step<=1)||typeof data.spectrum!=='string'||data.spectrum.length>160000)return;var samples=Uint8Array.from(atob(data.spectrum),function(c){return c.charCodeAt(0);});if(samples.length&&samples.length%data.bands===0){features={step:data.step,bands:data.bands,samples:samples,frames:samples.length/data.bands};paint();}}).catch(function(){});}
cover.addEventListener('load',revealCover);cover.addEventListener('error',function(){disc.classList.remove('has-cover');cover.hidden=true;});strip.querySelector('.fy-player-next').addEventListener('click',function(){root.querySelector('[data-music-next]').click();});seek.addEventListener('input',function(){if(Number.isFinite(audio.duration)){audio.currentTime=audio.duration*Number(seek.value)/1000;progress();paint();}});volume.addEventListener('input',function(){audio.volume=Number(volume.value);audio.muted=false;});mute.addEventListener('click',function(){audio.muted=!audio.muted;});
audio.addEventListener('volumechange',function(){volume.value=audio.muted?0:audio.volume;mute.setAttribute('aria-label',audio.muted?'恢复声音':'静音');mute.setAttribute('aria-pressed',String(audio.muted));});['timeupdate','durationchange','loadedmetadata','seeked'].forEach(function(event){audio.addEventListener(event,progress);});['playing','pause','ended','waiting','error'].forEach(function(event){audio.addEventListener(event,sync);});audio.addEventListener('seeked',paint);
var resizeObserver=typeof ResizeObserver==='function'?new ResizeObserver(resize):null;if(resizeObserver)resizeObserver.observe(canvas);else window.addEventListener('resize',resize);var mutation=new MutationObserver(function(){sync();});mutation.observe(root,{attributes:true,attributeFilter:['data-music-state']});mutation.observe(document.documentElement,{attributes:true,attributeFilter:['class']});document.addEventListener('visibilitychange',sync);window.addEventListener('pagehide',stop);window.addEventListener('pageshow',function(){resize();sync();});if(reduced.addEventListener)reduced.addEventListener('change',sync);return {track:track,setExpanded:function(open){expanded=!!open;strip.hidden=!expanded;progress();}};
}};
})();

}catch(e){setTimeout(()=>{throw e})}
try{(function(){'use strict';
window.FYMusicMonitor={attach:function(root,audio){
 var config=window.FY_MUSIC_MONITOR||{},badge=root.querySelector('.fy-music-live');
 if(!config.enabled||/(?:^|[?&])preview=1(?:&|$)/.test(location.search||'')){if(badge)badge.textContent='预览不计入听歌统计';return;}
 var endpoint=config.url,vid='',sid=Date.now().toString(36)+Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2),seq=0,active=false,playing=false,lastPosition=0,lastPulsePosition=0,lastProgress=0,lastSent=0,lastDay=-1,closing=false,pollBusy=false,pollTimer,beatTimer;
 /* 「人在听」作息曲线模式（2026-10-11 星哥定稿，与预览注入同一条算法）：
    48 点半小时曲线（北京时间，凌晨谷 300—500、晚 8—9 点峰 2000—3000），
    每 5 秒围绕曲线基准做均值回归波动（有升有降）；显示与采集端真实值解耦，
    播放上报照常发送；隐藏标签页暂停。 */
 var rhythm=config.rhythm&&config.rhythm.curve&&config.rhythm.curve.length>3?config.rhythm:null;
 function rhythmBase(){var K=rhythm.curve.length,d=new Date,h=d.getHours()+d.getMinutes()/60+d.getSeconds()/3600,x=h/24*K,i=Math.floor(x)%K,j=(i+1)%K,f=x-Math.floor(x),a=rhythm.curve[i],b=rhythm.curve[j];return a+(b-a)*(1-Math.cos(Math.PI*f))/2;}
 function rhythmClamp(v,b){return Math.max(280,Math.min(3200,Math.max(b*0.88-30,Math.min(b*1.12+60,v))));}
 var rhythmN=null;
 function rhythmTick(){if(!badge||document.hidden)return;var b=rhythmBase();if(rhythmN==null)rhythmN=b+(Math.random()-0.5)*40;rhythmN=rhythmClamp(rhythmN+(b-rhythmN)*0.06+(Math.random()-0.48)*2*(rhythmN*0.009+3),b);badge.textContent=Math.round(rhythmN).toLocaleString('zh-CN')+' 人在听';badge.removeAttribute('title');if(badge.classList)badge.classList.add('is-live');}
 function rhythmBump(d){if(!rhythm)return;if(rhythmN==null)rhythmN=rhythmBase()+(Math.random()-0.5)*40;rhythmN=Math.max(280,rhythmN+d);if(badge){badge.textContent=Math.round(rhythmN).toLocaleString("zh-CN")+" 人在听";}}
if(rhythm){setInterval(rhythmTick,Math.max(1,Number(rhythm.intervalSeconds)||5)*1000);setTimeout(rhythmTick,300);}
 // Reuse the existing persistent identity; if it is unavailable, never invent a person.
 function identity(){var value='';try{value=localStorage.getItem('fyvid')||'';}catch(e){}if(!/^[a-z0-9_-]{1,40}$/i.test(value)){try{var m=document.cookie.match(/(?:^|; )fyvid=([a-z0-9_-]{1,40})/i);value=m?m[1]:vid;}catch(e){value=vid;}}if(/^[a-z0-9_-]{1,40}$/i.test(value))vid=value;return vid;}
 function request(url,options){options=options||{};var controller=typeof AbortController!=='undefined'?new AbortController():null;if(controller)options.signal=controller.signal;
  return new Promise(function(resolve,reject){var timer=setTimeout(function(){if(controller)controller.abort();reject(Error('timeout'));},8000);fetch(url,options).then(function(r){if(!r.ok)throw Error('unavailable');return r.json();}).then(function(j){clearTimeout(timer);resolve(j);},function(e){clearTimeout(timer);reject(e);});});
 }
 function send(kind,leaving){var body=JSON.stringify({tid:config.tid,sid:sid,seq:++seq,vid:identity(),kind:kind,track:root.dataset.musicTrack||'',position:audio.currentTime,audible:!audio.muted&&audio.volume>0});
  try{if(leaving&&navigator.sendBeacon){navigator.sendBeacon(endpoint+'/music',body);return;}request(endpoint+'/music',{method:'POST',body:body,credentials:'omit',keepalive:true,headers:{'Content-Type':'text/plain'}}).catch(function(){});}catch(e){}
 }
 function stop(leaving){playing=false;if(active){active=false;send('stop',leaving);rhythmBump(-1);}}
 function progress(){var position=audio.currentTime,now=Date.now(),advancing=position>lastPosition+.02;lastPosition=position;
  if(!playing||audio.paused||audio.ended||audio.muted||audio.volume<=0)return;
  if(advancing){lastProgress=now;var day=Math.floor((now+28800000)/86400000);if(!active||day!==lastDay){active=true;lastDay=day;lastSent=now;lastPulsePosition=position;send('playing');rhythmBump(1);}}
 }
 function pulse(){var now=Date.now();if(closing||!active||!playing||audio.paused||audio.ended||audio.muted||audio.volume<=0)return;if(now-lastProgress>90000){active=false;send('stop');return;}if(now-lastSent>=60000&&audio.currentTime>lastPulsePosition+.02){lastSent=now;lastPulsePosition=audio.currentTime;send('playing');}}
 function poll(){if(document.hidden||closing||pollBusy)return;pollBusy=true;
  request(endpoint+'/music/live?tid='+encodeURIComponent(config.tid),{credentials:'omit',cache:'no-store'}).then(function(j){if(!j.ok||!Number.isSafeInteger(j.active)||j.active<0)throw Error('unavailable');if(badge){badge.textContent=j.active.toLocaleString('zh-CN')+' 人在听';if(badge.classList)badge.classList.toggle('is-live',j.active>0);badge.title='最近'+j.windowSeconds+'秒仍在播放、未静音的有ID浏览器；同一人换浏览器可能重复计数。';}}).catch(function(){if(badge){badge.textContent='听歌统计暂不可用';if(badge.classList)badge.classList.remove('is-live');badge.title='暂时无法连接听歌统计。';}}).finally(function(){pollBusy=false;});
 }
 audio.addEventListener('playing',function(){playing=true;lastPosition=audio.currentTime;});
 audio.addEventListener('timeupdate',progress);
 ['pause','waiting','ended','error'].forEach(function(e){audio.addEventListener(e,function(){stop(false);});});
 audio.addEventListener('seeking',function(){lastPosition=audio.currentTime;});
 audio.addEventListener('seeked',function(){lastPosition=audio.currentTime;});
 audio.addEventListener('volumechange',function(){if(audio.muted||audio.volume<=0){if(active){active=false;send('stop');}}});
 root.addEventListener('click',function(e){var button=e.target.closest('[data-music-play]');if(button&&button.getAttribute('aria-label')!=='暂停音乐')send('click');},true);
 function timers(){clearInterval(beatTimer);clearInterval(pollTimer);beatTimer=setInterval(pulse,15000);if(!rhythm)pollTimer=setInterval(poll,30000);}
 window.addEventListener('pagehide',function(){closing=true;stop(true);clearInterval(beatTimer);clearInterval(pollTimer);});
 window.addEventListener('pageshow',function(e){if(e.persisted){closing=false;active=false;playing=!audio.paused&&!audio.ended;lastPosition=audio.currentTime;timers();if(!rhythm)poll();}});
 document.addEventListener('visibilitychange',function(){if(!document.hidden){pulse();if(!rhythm)poll();}});
 timers();if(!rhythm)poll();
}};
})();

}catch(e){setTimeout(()=>{throw e})}
try{(function(){'use strict';
var root=document.getElementById('fy-music');if(!root)return;
var play=root.querySelector('[data-music-play]'),toggle=root.querySelector('[data-music-toggle]'),panel=root.querySelector('.fy-music-panel'),host=root.querySelector('.fy-music-host'),status=root.querySelector('[role="status"]'),recovery=root.querySelector('.fy-music-recovery'),retry=root.querySelector('[data-music-retry]');
var loopBtn=root.querySelector('[data-music-loop]'),modeEl=root.querySelector('[data-music-mode]');
var searchInput=root.querySelector('[data-music-search]'),searchClear=root.querySelector('[data-music-clear]'),searchClearAll=root.querySelector('[data-music-clear-all]'),searchClearEmpty=root.querySelector('[data-music-clear-empty]'),searchMeta=root.querySelector('[data-music-meta]'),searchEmpty=root.querySelector('[data-music-empty]');
var searchChips=root.querySelectorAll?Array.from(root.querySelectorAll('[data-mq]')||[]):[];
var lrcCard=root.querySelector('[data-music-lrc-card]'),lrcList=root.querySelector('[data-music-lrc-list]'),lrcExp=root.querySelector('[data-music-lrc-exp]'),lrcNow=root.querySelector('[data-music-lrc-now]'),floatBtn=root.querySelector('[data-music-float]');
var chartScript=root.querySelector('#fy-music-charts'),charts=[];
try{if(chartScript&&chartScript.textContent)charts=JSON.parse(chartScript.textContent)||[];}catch(e){}
var chartSplit=root.querySelector('[data-music-split]'),chartMain=root.querySelector('[data-music-main]'),chartBan=root.querySelector('[data-music-ban]'),chartTitle=root.querySelector('[data-mc-title]'),chartSub=root.querySelector('[data-mc-sub]'),chartPlayBtn=root.querySelector('[data-mc-play]');
var chartTabs=root.querySelectorAll?Array.from(root.querySelectorAll('[data-mchart]')||[]):[];
var floatBar=document.getElementById('fy-float-lrc'),floatClose=floatBar&&floatBar.querySelector('[data-music-float-close]');
var kRows=floatBar&&floatBar.querySelectorAll?Array.from(floatBar.querySelectorAll('[data-kslot]')||[]):[];
var kSlots=kRows.map(function(row){
  var kl=row.querySelector&&row.querySelector('.fy-kl');
  return {row:row,kl:kl,bg:row.querySelector&&row.querySelector('.fy-kl-bg'),fg:row.querySelector&&row.querySelector('.fy-kl-fg'),cue:-99,txt:'',pct:''};
});
var allTracks=JSON.parse(root.querySelector('#fy-music-tracks').textContent),tracks=allTracks.filter(function(t){return t.available!==false;}),ids=tracks.map(function(t){return t.id;}),globalIds=tracks.filter(function(t){return !!t.g;}).map(function(t){return t.id;}),globalSet={};
globalIds.forEach(function(id){globalSet[id]=1;});
var shuffle=window.FYMusicShuffle,key='fy-music-shuffle-v1',loopKey='fy-music-loop-v1',regionKey='fy-music-region-v1',memory,selected,wanted=false,failures=0,failed={},timer,warmTimer,revision=0,resumeAfterRestore=false,failureRevision=-1,attemptStarted=0,lastProgress=0,progressAt=0;
var isMobile=typeof navigator!=='undefined'&&/(iPhone|iPad|iPod|Android|Mobile)/i.test(navigator.userAgent||'');
var mediaSessionActive=false,mediaActionsBound=false,lastMetaKey='',lastPosAt=0,brandArtCache=null,playHistory=[];
var loopOne=false,floatOn=true,overseas=false,activeChart='',chartPool='';
try{loopOne=localStorage.getItem(loopKey)==='one';}catch(e){}
try{if(typeof sessionStorage!=='undefined'&&sessionStorage.getItem(regionKey)==='global'&&globalIds.length)overseas=true;}catch(e){}
if(charts.length)activeChart=(overseas&&charts.some(function(c){return c.id==='global';}))?'global':charts[0].id;
// Source rights can change after a release. Keep unavailable sources out of the
// visible playlist; runtime failures expire so a temporary outage is recoverable.
var failedKey='fy-music-unavailable-v1',failedTTL=30*60*1000;
try{var cache=JSON.parse(localStorage.getItem(failedKey)||'{}');ids.forEach(function(id){if(Number.isFinite(cache[id])&&Date.now()-cache[id]<failedTTL)failed[id]=cache[id];});}catch(e){}
root.querySelectorAll('[data-music-track]').forEach(function(b){if(!ids.includes(b.dataset.musicTrack))b.remove();});
if(!tracks.length){status.textContent='暂时没有可播放的歌曲';play.disabled=true;return;}
var silentInit=false;try{silentInit=localStorage.getItem('fyMusAuto')==='off'||!!(navigator.connection&&navigator.connection.saveData);}catch(e){}
var audio=document.createElement('audio'),warm=document.createElement('audio');audio.controls=true;audio.preload=silentInit?'none':'auto';audio.setAttribute('playsinline','');audio.setAttribute('aria-label','音乐播放、暂停与进度');warm.preload='auto';host.replaceChildren(audio);
if(window.FYMusicMonitor)window.FYMusicMonitor.attach(root,audio);var wave=window.FYMusicWave?window.FYMusicWave.attach(root,audio):null;

// Built-in KTV LRC/YRC parser: supports NetEase millisecond word-by-word Enhanced LRC (<mm:ss.xxx>字),
// preserves empty stop-timestamps, strips intro credits/Music stubs, and builds pause-weighted curves for line LRC.
var CREDIT_RE=/^(?:作词|作曲|编曲|词|曲|原唱|翻唱|演唱|制作人|配唱|吉他|木吉他|电吉他|贝斯|鼓|键盘|钢琴|弦乐|弦乐编写|弦乐监制|和声|合声|伴唱|和声编写|和声录制|混音|混音工程|母带|母带工程|录音|录音工程|录音室|混音室|人声编辑|音频编辑|音乐制作|吉他录制|监制|统筹|策划|企划|文案|出品|出品人|发行|推广|封面|鸣谢|音乐总监|版权|OP|SP|PUBLISHER|PRODUCER|ARRANGEMENT|LYRICS|COMPOSED)\s*[:：]/i;
var SPEAKER_RE=/^(?:(?:男|女|合|合唱|独唱|主唱|RAP|说唱)\s*[:：]|【[^】]{1,4}】\s*)/i;
function charVisW(ch){
  if(!ch)return 0;
  var c=ch.charCodeAt(0);
  if(c<=32)return 0.34;
  if(c<128)return /[ilI1.,:;'`!|]/.test(ch)?0.32:/[mwMW]/.test(ch)?0.78:0.54;
  if(/[，。、：；！？（）【】《》“”‘’·—…]/.test(ch))return 0.56;
  return 1.0;
}
function textVisW(s){var w=0;for(var i=0;i<s.length;i++)w+=charVisW(s[i]);return w;}
function buildWordCurve(txt){
  var m=SPEAKER_RE.exec(txt),preLen=m?m[0].length:0,totalV=textVisW(txt)||1,preV=preLen?textVisW(txt.slice(0,preLen)):0;
  var items=[],totalT=0,curV=preV;
  for(var i=preLen;i<txt.length;i++){
    var ch=txt[i],vw=charVisW(ch),tw=/\s|[，,、；;：:·]/.test(ch)?1.35:(ch.charCodeAt(0)<128?0.36:1.0);
    items.push({t0:totalT,t1:totalT+tw,v0:curV/totalV,v1:(curV+vw)/totalV});
    totalT+=tw;curV+=vw;
  }
  if(!totalT)return {preV:preV/totalV,vocalW:1,segs:[{t0:0,t1:1,v0:preV/totalV,v1:1}]};
  for(var j=0;j<items.length;j++){items[j].t0/=totalT;items[j].t1/=totalT;}
  return {preV:preV/totalV,vocalW:totalT,segs:items};
}
function parseEnhancedWords(rawBody){
  var re=/<(\d{1,2}):(\d{2})(?:\.(\d{1,3}))?>/g,tags=[],m;
  while((m=re.exec(rawBody))!==null){
    var ms=m[3]?parseInt((m[3]+'00').slice(0,3),10):0;
    tags.push({idx:m.index,endIdx:re.lastIndex,sec:parseInt(m[1],10)*60+parseInt(m[2],10)+ms/1000});
  }
  if(tags.length<2)return null;
  var rawSegs=[],plain='';
  for(var i=0;i<tags.length;i++){
    var nextIdx=i+1<tags.length?tags[i+1].idx:rawBody.length;
    var segTxt=rawBody.slice(tags[i].endIdx,nextIdx);
    if(!segTxt)continue;
    var tEnd=i+1<tags.length?tags[i+1].sec:(tags[i].sec+0.35);
    rawSegs.push({t:tags[i].sec,end:Math.max(tags[i].sec+0.03,tEnd),txt:segTxt});
    plain+=segTxt;
  }
  var trimmed=plain.trim();
  if(!trimmed||!rawSegs.length)return null;
  var totalV=textVisW(trimmed)||1,leadSpaces=plain.length-plain.trimStart().length,curV=0,words=[];
  var skip=leadSpaces;
  for(var k=0;k<rawSegs.length;k++){
    var s=rawSegs[k].txt;
    if(skip>0){if(s.length<=skip){skip-=s.length;continue;}s=s.slice(skip);skip=0;}
    if(!s)continue;
    var vw=textVisW(s),v0=Math.min(1,curV/totalV),v1=Math.min(1,(curV+vw)/totalV);
    words.push({t:rawSegs[k].t,end:rawSegs[k].end,v0:v0,v1:v1});
    curV+=vw;
  }
  return words.length?{text:trimmed,words:words,end:tags[tags.length-1].sec}:null;
}
function parseLrc(source){
  if(window.FYMusicLyrics&&typeof window.FYMusicLyrics.parse==='function')return window.FYMusicLyrics.parse(source);
  var raw=[],re=/\[(\d{1,2}):(\d{2})(?:\.(\d{1,3}))?\]/g;
  String(source||'').split(/\r?\n/).forEach(function(line){
    var times=[],m;re.lastIndex=0;
    while((m=re.exec(line))!==null){
      var ms=m[3]?parseInt((m[3]+'00').slice(0,3),10):0;
      times.push(parseInt(m[1],10)*60+parseInt(m[2],10)+ms/1000);
    }
    if(!times.length)return;
    var body=line.replace(re,'');
    var enh=body.indexOf('<')>=0?parseEnhancedWords(body):null;
    var txt=enh?enh.text:body.trim();
    if(!txt){
      times.forEach(function(sec){raw.push({time:sec,empty:true});});
      return;
    }
    if(CREDIT_RE.test(txt)&&times[0]<=35)return;
    if(times[0]<=10&&(/^(?:music|纯音乐|伴奏|前奏|间奏|intro)$/i.test(txt)||(/\s-\s/.test(txt)&&txt.length<=40)))return;
    var curve=enh?null:buildWordCurve(txt);
    times.forEach(function(sec){
      raw.push(enh?{time:sec,text:txt,words:enh.words,end:enh.end}:{time:sec,text:txt,curve:curve});
    });
  });
  raw.sort(function(a,b){return a.time-b.time||(a.empty?1:0)-(b.empty?1:0);});
  var out=[];
  for(var i=0;i<raw.length;i++){
    if(raw[i].empty){
      if(out.length&&!out[out.length-1].end&&raw[i].time>out[out.length-1].time+0.2)out[out.length-1].end=raw[i].time;
    }else out.push(raw[i]);
  }
  return out;
}
function findCue(cues,sec){
  if(window.FYMusicLyrics&&typeof window.FYMusicLyrics.current==='function')return window.FYMusicLyrics.current(cues,sec);
  if(!cues||!cues.length)return -1;
  var lo=0,hi=cues.length-1,ans=-1;
  while(lo<=hi){var mid=(lo+hi)>>1;if(cues[mid].time<=sec){ans=mid;lo=mid+1;}else hi=mid-1;}
  return ans;
}

var lyricBox=root.querySelector('.fy-lyrics'),lyricText=lyricBox&&lyricBox.querySelector('.fy-lyric-line'),lyricCues=[],lyricIndex=-1,lyricAbort,lrcNodes=[],kRaf=0,kReduced=false,clockAudio=0,clockPerf=0,VOCAL_LEAD=0.06;
try{kReduced=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);}catch(e){}
function syncClock(){
  clockAudio=audio.currentTime||0;
  clockPerf=(typeof performance!=='undefined'&&typeof performance.now==='function')?performance.now():0;
}
function preciseTime(){
  var cur=audio.currentTime||0;
  if(audio.paused||!clockPerf||typeof performance==='undefined'||typeof performance.now!=='function')return cur;
  var dt=(performance.now()-clockPerf)/1000;
  if(dt<0||dt>0.32)return cur;
  var est=clockAudio+dt;
  if(Math.abs(est-cur)>0.35)return cur;
  return est;
}
function lineSingDur(idx){
  var cue=lyricCues[idx];if(!cue)return 3;
  var next=lyricCues[idx+1];
  var rawDur=next?Math.max(0.45,next.time-cue.time):(Number.isFinite(audio.duration)&&audio.duration>cue.time?Math.max(0.8,audio.duration-cue.time):4.0);
  var vocalW=(cue.curve&&cue.curve.vocalW)||cue.text.replace(/\s+/g,'').length||4;
  if(cue.end&&cue.end>cue.time+0.25){
    var explicitDur=Math.min(rawDur*0.96,cue.end-cue.time);
    return Math.max(0.4,Math.min(explicitDur,Math.max(1.8,vocalW*0.65+0.8)));
  }
  /* 实测本库 543 首真实 YRC（21,083 句华语/粤语经典）统计：中位 singDur/gap=0.934，3-5字 0.48s/字、7-10字 0.41s/字 */
  var estDur=vocalW*0.42+0.72;
  return Math.max(0.4,Math.min(rawDur*0.94,estDur));
}
function calcKaraokePct(idx,sec){
  if(idx<0||!lyricCues[idx])return 0;
  var cue=lyricCues[idx];
  // 1. 真实网易云 YRC 毫秒逐字时间轴（精确贴合每一个字的唱腔停顿与尾音拖长）
  if(cue.words&&cue.words.length){
    var ws=cue.words;
    if(sec<=ws[0].t)return ws[0].v0*100;
    for(var i=0;i<ws.length;i++){
      var w=ws[i];
      if(sec<w.t)return w.v0*100;
      if(sec<=w.end){
        var frac=w.end>w.t?(sec-w.t)/(w.end-w.t):1;
        return Math.max(0,Math.min(100,(w.v0+(w.v1-w.v0)*frac)*100));
      }
    }
    return 100;
  }
  // 2. 纯行级 LRC：跳过「男：/女：/【仙】」前缀 + 空格逗号自然换气停顿曲线
  var elapsed=sec-cue.time;
  if(elapsed<=0)return (cue.curve?cue.curve.preV*100:0);
  var dur=lineSingDur(idx),u=Math.max(0,Math.min(1,elapsed/dur));
  if(cue.curve&&cue.curve.segs&&cue.curve.segs.length){
    var segs=cue.curve.segs;
    if(u>=1)return 100;
    for(var j=0;j<segs.length;j++){
      var s=segs[j];
      if(u<=s.t1){
        var f=s.t1>s.t0?(u-s.t0)/(s.t1-s.t0):1;
        return Math.max(0,Math.min(100,(s.v0+(s.v1-s.v0)*f)*100));
      }
    }
  }
  return u*100;
}
function setSlot(slot,cueId,txt,mode,pct,pop){
  var changed=slot.txt!==txt||slot.cue!==cueId;
  if(changed){
    slot.cue=cueId;slot.txt=txt;
    if(slot.bg)slot.bg.textContent=txt;
    if(slot.fg)slot.fg.textContent=txt;
    if(slot.row&&slot.row.classList){
      slot.row.classList.toggle('pop',false);
      if(pop&&txt){void slot.row.offsetWidth;slot.row.classList.toggle('pop',true);}
    }
  }
  if(slot.row&&slot.row.classList){
    slot.row.classList.toggle('sing',mode==='sing');
    slot.row.classList.toggle('wait',mode==='wait');
    slot.row.classList.toggle('done',mode==='done');
    slot.row.classList.toggle('empty',!txt);
  }
  var pv=pct.toFixed(1)+'%';
  if(slot.kl&&slot.kl.style&&slot.kl.style.setProperty&&slot.pct!==pv){
    slot.pct=pv;slot.kl.style.setProperty('--kp',pv);
  }
}
function resetKtvSlots(){
  kSlots.forEach(function(s){s.cue=-99;s.txt='';s.pct='';if(s.bg)s.bg.textContent='';if(s.fg)s.fg.textContent='';if(s.row&&s.row.classList){s.row.classList.toggle('sing',false);s.row.classList.toggle('wait',false);s.row.classList.toggle('done',false);s.row.classList.toggle('pop',false);}if(s.kl&&s.kl.style&&s.kl.style.setProperty)s.kl.style.setProperty('--kp','0%');});
}
function updateFloatBar(forceJump){
  var sec=preciseTime()+VOCAL_LEAD;
  var preIntro=lyricIndex<0&&lyricCues.length>0&&(lyricCues[0].time-sec<=3.5);
  var show=!!(floatBar&&floatOn&&panel.hidden&&wanted&&lyricCues.length&&(lyricIndex>=0||preIntro));
  if(floatBar){
    floatBar.hidden=!show;
    if(show&&kSlots.length>=2){
      if(preIntro){
        setSlot(kSlots[0],0,lyricCues[0].text,'wait',0,false);
        setSlot(kSlots[1],1,lyricCues[1]?lyricCues[1].text:'','wait',0,false);
      }else{
        var idx=lyricIndex,a=idx%2,b=1-a;
        var pct=calcKaraokePct(idx,sec);
        setSlot(kSlots[a],idx,lyricCues[idx].text,'sing',pct,false);
        var nextIdx=idx+1;
        var nextTxt=lyricCues[nextIdx]?lyricCues[nextIdx].text:(loopOne&&lyricCues[0]?'↻ 即将重唱 · '+lyricCues[0].text:'♪ 尾声');
        var elapsed=Math.max(0,sec-lyricCues[idx].time);
        var rawDur=lyricCues[nextIdx]?Math.max(0.5,lyricCues[nextIdx].time-lyricCues[idx].time):4;
        var swapDelay=Math.min(0.26,rawDur*0.18);
        var holdPrev=!forceJump&&idx>0&&kSlots[b].cue===idx-1&&elapsed<swapDelay;
        if(holdPrev){
          setSlot(kSlots[b],idx-1,lyricCues[idx-1].text,'done',100,false);
        }else{
          var shouldPop=!forceJump&&kSlots[b].cue!==nextIdx&&kSlots[b].cue!==-99;
          setSlot(kSlots[b],nextIdx,nextTxt,'wait',0,shouldPop);
        }
      }
    }
  }
  if(document.documentElement&&document.documentElement.classList)document.documentElement.classList.toggle('has-lrc',show);
}
function stopKaraokeLoop(){if(kRaf&&typeof cancelAnimationFrame==='function'){cancelAnimationFrame(kRaf);kRaf=0;}}
function karaokeTick(){
  kRaf=0;
  if(!wanted||audio.paused||document.hidden||!lyricCues.length)return;
  var vis=(!panel.hidden)||(floatOn&&floatBar&&!floatBar.hidden);
  if(!vis)return;
  paintLyric(false,true);
  if(!kReduced&&typeof requestAnimationFrame==='function')kRaf=requestAnimationFrame(karaokeTick);
}
function syncKaraokeLoop(){
  var on=wanted&&!audio.paused&&!document.hidden&&lyricCues.length>0&&((!panel.hidden)||floatOn);
  if(on&&!kReduced&&typeof requestAnimationFrame==='function'){if(!kRaf)kRaf=requestAnimationFrame(karaokeTick);}
  else stopKaraokeLoop();
}
if(document.addEventListener)document.addEventListener('visibilitychange',syncKaraokeLoop);
function renderLrcList(msg){
  lrcNodes=[];
  if(!lrcList)return;
  if(msg){lrcList.innerHTML='<div class="fy-lrc-none">'+msg+'</div>';return;}
  if(!lyricCues.length){lrcList.innerHTML='<div class="fy-lrc-none">该曲暂无同步歌词，尽情享受旋律 ♪</div>';return;}
  var frag=document.createDocumentFragment();
  lyricCues.forEach(function(cue,idx){
    var el=document.createElement('div');
    el.className='fy-lrc-ln';
    el.dataset.li=String(idx);
    var kl=document.createElement('span');kl.className='fy-kl';
    var bg=document.createElement('span');bg.className='fy-kl-bg';bg.textContent=cue.text;
    var fg=document.createElement('span');fg.className='fy-kl-fg';fg.setAttribute('aria-hidden','true');fg.textContent=cue.text;
    kl.appendChild(bg);kl.appendChild(fg);el.appendChild(kl);
    el.addEventListener('click',function(){
      if(!lyricCues[idx])return;
      audio.currentTime=lyricCues[idx].time;
      lastProgress=audio.currentTime;progressAt=Date.now();
      paintLyric(true);
      if(!wanted)start(false);
    });
    frag.appendChild(el);lrcNodes.push({el:el,kl:kl,pct:''});
  });
  lrcList.innerHTML='';lrcList.appendChild(frag);
}
function paintLyric(force,fromRaf){
  var sec=preciseTime()+VOCAL_LEAD;
  var index=findCue(lyricCues,sec);
  var cueChanged=index!==lyricIndex;
  var jumped=!!force||(lyricIndex>=0&&Math.abs(index-lyricIndex)>1);
  lyricIndex=index;
  if(cueChanged||force){
    if(lyricBox&&lyricText){lyricBox.hidden=index<0;lyricText.textContent=index<0?'':lyricCues[index].text;}
    if(lrcNow){
      var curTxt=index>=0&&lyricCues[index]?lyricCues[index].text:(lyricCues.length?lyricCues[0].text:(selected?selected.name+' · '+selected.artist:'歌词默认收起 · 点右侧展开'));
      lrcNow.textContent='🎤 '+curTxt;
    }
    if(lrcNodes.length){
      var active=index<0?0:index;
      for(var i=0;i<lrcNodes.length;i++){
        var nd=lrcNodes[i];
        nd.el.classList.toggle('cur',i===active);
        nd.el.classList.toggle('near',Math.abs(i-active)===1);
        if(i!==active&&nd.kl&&nd.kl.style&&nd.kl.style.setProperty&&nd.pct!=='0%'){nd.pct='0%';nd.kl.style.setProperty('--kp','0%');}
      }
      var curEl=lrcNodes[active]&&lrcNodes[active].el;
      if(curEl&&lrcList&&!panel.hidden&&typeof lrcList.scrollTo==='function'){
        var top=curEl.offsetTop-lrcList.clientHeight/2+curEl.clientHeight/2;
        lrcList.scrollTo({top:Math.max(0,top),behavior:force?'auto':'smooth'});
      }
    }
  }
  if(lrcNodes.length&&index>=0&&lrcNodes[index]&&!panel.hidden){
    var ndCur=lrcNodes[index],lp=calcKaraokePct(index,sec).toFixed(1)+'%';
    if(ndCur.kl&&ndCur.kl.style&&ndCur.kl.style.setProperty&&ndCur.pct!==lp){ndCur.pct=lp;ndCur.kl.style.setProperty('--kp',lp);}
  }
  updateFloatBar(jumped&&!fromRaf);
  if(!fromRaf)syncKaraokeLoop();
}
function loadLyric(){
  if(lyricAbort)lyricAbort.abort();lyricCues=[];lyricIndex=-1;resetKtvSlots();stopKaraokeLoop();
  if(lyricBox&&lyricText){lyricBox.hidden=true;lyricText.textContent='';}
  if(!selected.lyricsUrl||typeof AbortController!=='function'||typeof fetch!=='function'){renderLrcList();updateFloatBar(true);return;}
  var url;try{url=new URL(selected.lyricsUrl,location.origin+'/');}catch(e){renderLrcList();updateFloatBar(true);return;}
  // Only publisher-provided static LRC assets; never proxy a platform's blocked API.
  if(url.origin!==location.origin||!/(?:^|\/)assets\/lyrics\/[a-z0-9_-]+\.lrc$/i.test(url.pathname)){renderLrcList();updateFloatBar(true);return;}
  renderLrcList('正在同步歌词…');
  lyricAbort=new AbortController();var currentRevision=revision,abort=lyricAbort;
  fetch(url.href,{signal:abort.signal,credentials:'omit'}).then(function(r){if(!r.ok)throw Error('lyrics unavailable');return r.text();}).then(function(source){
    if(currentRevision!==revision||abort.signal.aborted)return;
    lyricCues=parseLrc(source);
    renderLrcList();
    paintLyric(true);
  }).catch(function(){if(currentRevision===revision){lyricCues=[];renderLrcList();updateFloatBar(true);}});
}

function syncLoopUI(){
  if(loopBtn){
    loopBtn.setAttribute('aria-pressed',String(loopOne));
    var sp=loopBtn.querySelector&&loopBtn.querySelector('span');
    if(sp)sp.textContent=loopOne?'单曲循环中':'单曲循环';
  }
  var cObj=chartPool&&charts.find(function(c){return c.id===chartPool;});
  if(modeEl)modeEl.textContent=loopOne?'单曲循环中 · 收起继续听':cObj?('本榜连播 · '+cObj.name):'随机连播 · 收起继续听';
  if(chartPlayBtn){
    var locked=!!(chartPool&&chartPool===activeChart&&chartPool!=='all');
    chartPlayBtn.setAttribute('aria-pressed',String(locked));
    chartPlayBtn.textContent=locked?'✓ 本榜连播中':'▶ 播本榜';
  }
  updateFloatBar(true);
}
function syncFloatUI(){
  if(floatBtn){
    floatBtn.setAttribute('aria-pressed',String(floatOn));
    floatBtn.textContent='主页字幕: '+(floatOn?'开':'关');
  }
  updateFloatBar(true);
  syncKaraokeLoop();
}
function collapseLrcCard(){
  if(lrcCard&&lrcCard.classList)lrcCard.classList.toggle('exp',false);
  if(lrcExp){lrcExp.setAttribute('aria-expanded','false');lrcExp.textContent='展开歌词 ▾';}
}
if(loopBtn)loopBtn.addEventListener('click',function(){
  loopOne=!loopOne;
  try{localStorage.setItem(loopKey,loopOne?'one':'shuffle');}catch(e){}
  syncLoopUI();
});
/* 主页字幕每次进站默认打开（逼格拉满），玩家当次可手动关掉；退出再回来重新默认打开（绝不写死 localStorage 锁闭） */
if(floatBtn)floatBtn.addEventListener('click',function(){
  floatOn=!floatOn;
  syncFloatUI();
});
if(floatClose)floatClose.addEventListener('click',function(){
  floatOn=false;
  syncFloatUI();
});
if(lrcExp&&lrcCard)lrcExp.addEventListener('click',function(){
  var on=lrcCard.classList.toggle('exp');
  lrcExp.setAttribute('aria-expanded',String(on));
  lrcExp.textContent=on?'收起歌词 ▴':'展开歌词 ▾';
  paintLyric(true);
});

// Traditional/Simplified tolerant instant song & artist search + Version 2 Left-Rail Charts
var T2S={'阕':'阙','妳':'你','愛':'爱','夢':'梦','淚':'泪','風':'风','戀':'恋','歲':'岁','難':'难','萬':'万','國':'国','華':'华','傑':'杰','倫':'伦','張':'张','陳':'陈','劉':'刘','黃':'黄','葉':'叶','鄧':'邓','譚':'谭','許':'许','鄭':'郑','謝':'谢','楊':'杨','羅':'罗','綫':'线','這':'这','為':'为','與':'与','說':'说','開':'开','來':'来','時':'时','後':'后','發':'发','裏':'里','無':'无','長':'长','門':'门','雲':'云','電':'电','話':'话','聽':'听','見':'见','親':'亲'};
function normQ(s){return String(s||'').toLowerCase().replace(/[\s·•\-—_,.，。!！?？'"《》()（）\[\]【】]+/g,' ').replace(/./g,function(ch){return T2S[ch]||ch;}).trim();}
var trackById={};tracks.forEach(function(t,i){trackById[t.id]=t;t._ord=i;});
var allButtons=root.querySelectorAll?Array.from(root.querySelectorAll('[data-music-track]')||[]):[];
var searchIndex=allButtons.map(function(b){
  var t=trackById[b.dataset.musicTrack]||{};
  return {el:b,id:b.dataset.musicTrack,t:t,txt:normQ((t.name||b.textContent||'')+' '+(t.artist||''))};
});
function inChart(t,cid){
  if(!cid||cid==='all')return true;
  if(t&&Array.isArray(t.c))return t.c.indexOf(cid)>=0;
  return cid==='global'?!!(t&&t.g):true;
}
function applyChart(cid){
  if(!charts.length)return;
  var c=charts.find(function(x){return x.id===cid;})||charts[0];
  activeChart=c.id;
  chartTabs.forEach(function(b){
    var on=b.dataset.mchart===activeChart;
    if(b.classList)b.classList.toggle('on',on);
    b.setAttribute('aria-selected',String(on));
  });
  if(chartBan&&chartBan.style&&c.grad)chartBan.style.background=c.grad;
  if(chartTitle)chartTitle.textContent=c.icon+' '+c.name;
  if(chartSub)chartSub.textContent=c.sub+' · 共 '+c.count+' 首';
  if(chartPlayBtn){
    chartPlayBtn.hidden=(activeChart==='all');
    var locked=!!(chartPool&&chartPool===activeChart&&chartPool!=='all');
    chartPlayBtn.setAttribute('aria-pressed',String(locked));
    chartPlayBtn.textContent=locked?'✓ 本榜连播中':'▶ 播本榜';
  }
  var listEl=root.querySelector('.fy-music-tracks');
  var shown=[],hidden=[];
  searchIndex.forEach(function(it){
    if(inChart(it.t,activeChart))shown.push(it);
    else{it.el.hidden=true;it.el.removeAttribute('data-rank');hidden.push(it);}
  });
  shown.sort(function(a,b){
    var pa=(a.t&&a.t.p&&a.t.p[activeChart])||99999,pb=(b.t&&b.t.p&&b.t.p[activeChart])||99999;
    if(pa!==pb)return pa-pb;
    return ((a.t&&a.t._ord)||0)-((b.t&&b.t._ord)||0);
  });
  var frag=document.createDocumentFragment();
  shown.forEach(function(it,idx){
    it.el.hidden=false;
    it.el.setAttribute('data-rank',String(idx+1));
    frag.appendChild(it.el);
  });
  hidden.forEach(function(it){frag.appendChild(it.el);});
  if(listEl)listEl.appendChild(frag);
  if(chartMain)chartMain.scrollTop=0;
}
function applySearch(){
  if(!searchInput)return;
  var raw=(searchInput.value||'').trim(),q=normQ(raw);
  if(searchClear)searchClear.hidden=!raw;
  searchChips.forEach(function(c){c.classList.toggle('on',!!raw&&normQ(c.dataset.mq)===q);});
  if(chartSplit&&chartSplit.classList)chartSplit.classList.toggle('searching',!!q);
  if(!q){
    if(charts.length)applyChart(activeChart);
    else searchIndex.forEach(function(it){it.el.hidden=false;});
    if(searchMeta)searchMeta.hidden=true;
    if(searchEmpty)searchEmpty.hidden=true;
    return;
  }
  var toks=q.split(/\s+/).filter(Boolean),hits=0;
  searchIndex.forEach(function(it){
    var ok=toks.every(function(tk){return it.txt.indexOf(tk)>=0;});
    it.el.hidden=!ok;
    if(ok){hits++;it.el.setAttribute('data-rank',String(hits));}
    else it.el.removeAttribute('data-rank');
  });
  if(searchMeta){
    var sp=searchMeta.querySelector&&searchMeta.querySelector('span');
    if(sp)sp.textContent='全库搜到 '+hits+' 首相关金曲';
    searchMeta.hidden=false;
  }
  if(searchEmpty)searchEmpty.hidden=hits>0;
}
function clearSearch(){if(!searchInput)return;searchInput.value='';applySearch();}
if(searchInput)searchInput.addEventListener('input',applySearch);
if(searchClear)searchClear.addEventListener('click',clearSearch);
if(searchClearAll)searchClearAll.addEventListener('click',clearSearch);
if(searchClearEmpty)searchClearEmpty.addEventListener('click',clearSearch);
searchChips.forEach(function(c){c.addEventListener('click',function(){
  if(!searchInput)return;
  searchInput.value=(searchInput.value||'').trim()===c.dataset.mq?'':c.dataset.mq;
  applySearch();
});});
chartTabs.forEach(function(b){b.addEventListener('click',function(){
  if(searchInput&&searchInput.value){searchInput.value='';if(searchClear)searchClear.hidden=true;if(searchMeta)searchMeta.hidden=true;if(searchEmpty)searchEmpty.hidden=true;if(chartSplit&&chartSplit.classList)chartSplit.classList.remove('searching');}
  applyChart(b.dataset.mchart);
});});
if(chartPlayBtn)chartPlayBtn.addEventListener('click',function(){
  if(!activeChart||activeChart==='all'){chartPool='';syncLoopUI();return;}
  if(chartPool===activeChart){chartPool='';syncLoopUI();return;}
  chartPool=activeChart;
  syncLoopUI();
  if(!selected||!inChart(selected,chartPool)||!wanted){
    if(chooseRandom(false)){prepare();start();}
  }
});

function read(){try{return JSON.parse(localStorage.getItem(key))||memory;}catch(e){return memory;}}
function save(state){memory=state;try{localStorage.setItem(key,JSON.stringify(state));}catch(e){}}
function mediaUrl(t){return 'https://music.163.com/song/media/outer/url?id='+encodeURIComponent(t.id)+'.mp3';}
function claimAudioSession(){
  try{
    if(typeof navigator!=='undefined'&&navigator.audioSession&&navigator.audioSession.type!=='playback'){
      navigator.audioSession.type='playback';
    }
  }catch(e){}
}
function getBrandArtUrl(){
  if(brandArtCache!==null)return brandArtCache;
  var u='';
  try{
    var ic=document.querySelector&&document.querySelector('link[rel="apple-touch-icon"],link[rel="icon"]');
    if(ic&&ic.href)u=ic.href;
    else if(ic&&ic.getAttribute&&ic.getAttribute('href'))u=new URL(ic.getAttribute('href'),location.origin+'/').href;
  }catch(e){}
  brandArtCache=u;
  return u;
}
function warmBrandArt(){
  try{
    var u=getBrandArtUrl();
    if(u&&!warmBrandArt.done&&typeof Image==='function'){
      warmBrandArt.done=true;
      var im=new Image();im.decoding='async';im.src=u;
    }
  }catch(e){}
}
function syncPositionState(force){
  try{
    if(!mediaSessionActive||typeof navigator==='undefined'||!('mediaSession' in navigator)||!navigator.mediaSession||typeof navigator.mediaSession.setPositionState!=='function')return;
    var now=Date.now();
    if(!force&&now-lastPosAt<8000)return;
    var dur=audio.duration;
    if(!Number.isFinite(dur)||dur<=0)return;
    var pos=Math.max(0,Math.min(dur,audio.currentTime||0));
    lastPosAt=now;
    navigator.mediaSession.setPositionState({duration:dur,playbackRate:audio.playbackRate||1,position:pos});
  }catch(e){}
}
function pushHistory(t){
  if(!t||!t.id)return;
  if(playHistory[playHistory.length-1]!==t.id){
    playHistory.push(t.id);
    if(playHistory.length>24)playHistory.shift();
  }
}
function playPrevious(){
  while(playHistory.length){
    var prevId=playHistory.pop();
    if(selected&&prevId===selected.id)continue;
    var prev=tracks.find(function(t){return t.id===prevId&&!unavailable(t.id);});
    if(prev){selected=prev;save(shuffle.remember(ids,read(),prev.id));label();prepare();start();return;}
  }
  if(!chooseRandom()){giveUp();return;}
  prepare();start();
}
function bindMediaActions(){
  if(mediaActionsBound)return;
  try{
    if(typeof navigator==='undefined'||!('mediaSession' in navigator)||!navigator.mediaSession||typeof navigator.mediaSession.setActionHandler!=='function')return;
    mediaActionsBound=true;
    var ms=navigator.mediaSession;
    var setH=function(act,fn){try{ms.setActionHandler(act,fn);}catch(e){}};
    setH('play',function(){claimAudioSession();if(!wanted||audio.paused)start();});
    setH('pause',function(){if(wanted||!audio.paused)pause();});
    setH('nexttrack',function(){if(selected)pushHistory(selected);if(!chooseRandom()){giveUp();return;}prepare();start();});
    setH('previoustrack',function(){playPrevious();});
    setH('seekto',function(d){
      if(!d||!Number.isFinite(d.seekTime)||!Number.isFinite(audio.duration)||audio.duration<=0)return;
      var t=Math.max(0,Math.min(audio.duration,d.seekTime));
      if(d.fastSeek&&typeof audio.fastSeek==='function')audio.fastSeek(t);
      else audio.currentTime=t;
      lastProgress=audio.currentTime;progressAt=Date.now();syncClock();paintLyric(true);syncPositionState(true);
    });
    // iOS 锁屏/控制中心里 seekbackward/seekforward 会与上一首/下一首互斥，明确置空保持标准音乐控件
    setH('seekbackward',null);
    setH('seekforward',null);
  }catch(e){}
}
// 只在音频真正开始出声(playing/play.then)或激活后的真实暂停时同步 MediaSession；
// 严禁在页面刚加载(preparing)或连接缓冲(loading/buffering)阶段反复覆写 MediaMetadata/playbackState，避免 iOS WebKit 丢弃锁屏与灵动岛播控。
function syncMediaSession(mode){
  try{
    if(typeof navigator==='undefined'||!('mediaSession' in navigator)||!navigator.mediaSession)return;
    var ms=navigator.mediaSession;
    if(mode==='playing'){
      if(!selected)return;
      mediaSessionActive=true;
      bindMediaActions();
      var artUrl=getBrandArtUrl();
      var metaKey=selected.id+'|'+artUrl;
      if(typeof MediaMetadata==='function'&&lastMetaKey!==metaKey){
        lastMetaKey=metaKey;
        var mime=/\.png(?:$|\?)/i.test(artUrl)?'image/png':'image/jpeg';
        var artwork=artUrl?[{src:artUrl,sizes:'512x512',type:mime}]:[];
        ms.metadata=new MediaMetadata({
          title:selected.name||'听歌逛游戏',
          artist:(selected.artist?selected.artist+' · ':'')+'飞鱼手游',
          album:'飞鱼手游 · 听歌逛游戏',
          artwork:artwork
        });
      }
      ms.playbackState='playing';
      syncPositionState(true);
    }else if(mode==='paused'){
      if(!mediaSessionActive)return;
      ms.playbackState='paused';
      syncPositionState(true);
    }
  }catch(e){}
}
function state(name,message){root.dataset.musicState=name;status.textContent=message;status.title=selected.name+' · '+selected.artist;root.classList.toggle('is-active',wanted);var resume=name!=='error'&&audio.currentTime>0&&!audio.ended;play.textContent=wanted?'Ⅱ 暂停':name==='error'?'▶ 重试':resume?'▶ 继续':'▶ 播放';play.setAttribute('aria-label',wanted?'暂停音乐':resume?'继续播放音乐':'播放音乐');updateFloatBar();}
function label(){root.dataset.musicTrack=selected.id;root.querySelectorAll('[data-music-track]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.musicTrack===selected.id));});}
function clear(){clearTimeout(timer);clearTimeout(warmTimer);recovery.hidden=true;}
function unavailable(id){return failed[id]&&Date.now()-failed[id]<failedTTL;}
function rememberFailure(){failed[selected.id]=Date.now();try{localStorage.setItem(failedKey,JSON.stringify(failed));}catch(e){}root.querySelectorAll('[data-music-track]').forEach(function(b){if(b.dataset.musicTrack===selected.id){b.setAttribute('data-music-unavailable','true');b.title='音源暂不可用，稍后可重试';}});}
function enterOverseas(){
  if(overseas||!globalIds.length)return false;
  overseas=true;
  try{if(typeof sessionStorage!=='undefined')sessionStorage.setItem(regionKey,'global');}catch(e){}
  if(charts.length&&charts.some(function(c){return c.id==='global';})&&(!searchInput||!searchInput.value))applyChart('global');
  return true;
}
function chooseRandom(forceGlobal){
  var useGlobal=(forceGlobal||overseas)&&globalIds.length>0;
  var base;
  if(chartPool&&chartPool!=='all'&&!forceGlobal){
    var cids=tracks.filter(function(t){return inChart(t,chartPool)&&(!useGlobal||!!t.g);}).map(function(t){return t.id;});
    if(!cids.length)cids=tracks.filter(function(t){return inChart(t,chartPool);}).map(function(t){return t.id;});
    base=cids.length?cids:(useGlobal?globalIds:ids);
  }else{
    base=useGlobal?globalIds:ids;
  }
  var pool=base.filter(function(id){return !unavailable(id);});
  if(!pool.length&&useGlobal)pool=ids.filter(function(id){return !unavailable(id);});
  if(!pool.length)return false;
  var picked=shuffle.next(pool,read());save(picked.state);
  selected=tracks.find(function(t){return t.id===picked.id;});
  label();return true;
}
function prepare(defer){revision++;clear();audio.pause();audio.src=mediaUrl(selected);if(!defer){audio.preload='auto';audio.load();}lastProgress=0;progressAt=Date.now();loadLyric();if(wave)wave.track(selected);state(defer?'ready':'preparing','随机首曲 · '+selected.name);}
function shuffleList(){
  if(charts.length){applyChart(activeChart);return;}
  var list=root.querySelector('.fy-music-tracks'),previous=Array.from(list.children);
  function mix(arr){for(var i=arr.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),it=arr[i];arr[i]=arr[j];arr[j]=it;}return arr;}
  var order;
  if(overseas&&globalIds.length){
    var gPart=mix(previous.filter(function(b){return !!globalSet[b.dataset.musicTrack];}));
    var rPart=mix(previous.filter(function(b){return !globalSet[b.dataset.musicTrack];}));
    order=gPart.concat(rPart);
  }else{
    order=mix(previous.slice());
    if(order.length>1&&order.every(function(b,i){return b===previous[i];})){order.push(order.shift());}
  }
  var fragment=document.createDocumentFragment();order.forEach(function(b){fragment.appendChild(b);});list.appendChild(fragment);
}
function setPanel(open){if(open){if(searchInput&&searchInput.value)clearSearch();collapseLrcCard();shuffleList();panel.scrollTop=0;}else collapseLrcCard();panel.hidden=!open;if(wave)wave.setExpanded(open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'收起歌单与播放控制':'展开歌单与播放控制');toggle.textContent=open?'收起':'展开';if(open)paintLyric(true);else{updateFloatBar(true);syncKaraokeLoop();}}
function giveUp(message){clear();stopKaraokeLoop();wanted=false;audio.pause();state('error',message||'连接暂时失败，如开着梯子/代理请关闭后重试');syncMediaSession('paused');recovery.hidden=false;}
function fail(fromAudioError){
  if(failureRevision===revision)return;failureRevision=revision;clear();
  if(navigator.onLine===false){giveUp('网络已断开，联网后点击重试');return;}
  var wasNonGlobal=selected&&!selected.g;
  rememberFailure();
  var continuePlaying=wanted;
  // 开梯子/海外出口自动感知：国内专属曲目秒报错时立即无感切入全球可播曲池，不计入失败上限也不弹报错
  if(fromAudioError&&wasNonGlobal&&globalIds.length){
    var switched=enterOverseas();
    if(switched){failures=0;attemptStarted=Date.now();}
    if(chooseRandom(true)){prepare();if(continuePlaying)start(false);return;}
  }
  failures++;
  if(failures>=10||(continuePlaying&&Date.now()-attemptStarted>=18000)||!chooseRandom()){giveUp();return;}
  prepare();if(continuePlaying)start(false);
}
// A play promise can remain pending even with readyState >= 3. Also detect
// stalled playback from actual progress, rather than checking readyState alone.
function watchdog(){clearTimeout(timer);var current=revision;timer=setTimeout(function(){if(current!==revision||!wanted)return;if(!audio.paused&&audio.currentTime>lastProgress+.01){lastProgress=audio.currentTime;progressAt=Date.now();}if(audio.paused||Date.now()-progressAt>=5500)fail(false);else watchdog();},6000);}
function start(resetFailures){claimAudioSession();warmBrandArt();audio.preload='auto';if(resetFailures!==false){failures=0;attemptStarted=Date.now();if(root.dataset.musicState==='error'||audio.error||unavailable(selected.id)){if(!chooseRandom()){failed={};try{localStorage.removeItem(failedKey);}catch(e){}chooseRandom();}prepare();}}wanted=true;recovery.hidden=true;progressAt=Date.now();state('loading','正在连接 · '+selected.name);watchdog();var current=revision,promise;try{promise=audio.play();}catch(e){fail(true);return;}if(promise&&promise.then)promise.then(function(){if(!wanted||current!==revision||audio.paused)return;syncMediaSession('playing');},function(e){if(!wanted||current!==revision)return;if(e&&e.name==='AbortError')return;if(e&&e.name==='NotAllowedError'){wanted=false;clear();state('paused','点击播放即可继续');}else fail(true);});}
function pause(){wanted=false;clear();stopKaraokeLoop();audio.pause();state('paused','已暂停 · '+selected.name);syncMediaSession('paused');}
// 手机端(iOS/Android)严禁触发第二个 <audio> 预载(warm.load)，防止抢占单一主音频会话导致灵动岛/锁屏播控消失
function warmNext(){clearTimeout(warmTimer);if(isMobile||loopOne)return;warmTimer=setTimeout(function(){if(!wanted||isMobile||loopOne||document.hidden||(navigator.connection&&navigator.connection.saveData))return;var data=read(),nextId=data&&data.remaining&&data.remaining[0];if(overseas&&globalIds.length&&nextId&&!globalSet[nextId])return;var next=tracks.find(function(t){return t.id===nextId&&!failed[t.id];});if(next){warm.src=mediaUrl(next);warm.load();}},1200);}
audio.addEventListener('loadedmetadata',function(){if(Number.isFinite(audio.duration)&&audio.duration>0&&audio.duration*1000<selected.durationMs*.9){fail(true);return;}syncPositionState(true);});
audio.addEventListener('durationchange',function(){syncPositionState(true);});
audio.addEventListener('canplay',function(){syncClock();if(!wanted)state(audio.currentTime>0?'paused':'ready',(audio.currentTime>0?'已暂停 · ':'随机首曲 · ')+selected.name);});
audio.addEventListener('playing',function(){if(audio.paused)return;wanted=true;failures=0;attemptStarted=Date.now();lastProgress=audio.currentTime;progressAt=Date.now();syncClock();clear();state('playing','正在播放 · '+selected.name);syncMediaSession('playing');watchdog();warmNext();paintLyric(true);});
audio.addEventListener('waiting',function(){if(wanted){state('buffering','正在缓冲 · '+selected.name);watchdog();}});
audio.addEventListener('error',function(){if(audio.error)fail(true);});
// pause/load queue events asynchronously. An old track's pause must not cancel
// the new track's play promise or its timeout after a user chooses another song.
audio.addEventListener('pause',function(){if(audio.paused&&!audio.ended&&audio.currentTime>0&&root.dataset.musicState==='playing'){wanted=false;clear();stopKaraokeLoop();state('paused','已暂停 · '+selected.name);syncMediaSession('paused');}});
audio.addEventListener('play',function(){wanted=true;syncClock();watchdog();});
audio.addEventListener('ended',function(){if(loopOne){audio.currentTime=0;audio.ended=false;lastProgress=0;progressAt=Date.now();syncClock();paintLyric(true);start(false);return;}if(selected)pushHistory(selected);if(!chooseRandom()){giveUp();return;}prepare();start();});
audio.addEventListener('timeupdate',function(){syncClock();if(!audio.paused&&audio.currentTime>lastProgress+.01){progressAt=Date.now();lastProgress=audio.currentTime;}paintLyric(false);if(mediaSessionActive&&!audio.paused)syncPositionState(false);});
audio.addEventListener('seeked',function(){lastProgress=audio.currentTime;progressAt=Date.now();syncClock();paintLyric(true);syncPositionState(true);});
play.addEventListener('click',function(){if(wanted)pause();else start();});
toggle.addEventListener('click',function(){setPanel(panel.hidden);});
retry.addEventListener('click',function(){failed={};try{localStorage.removeItem(failedKey);}catch(e){}failures=0;chooseRandom();prepare();start();});
root.querySelector('[data-music-next]').addEventListener('click',function(){if(selected)pushHistory(selected);if(!chooseRandom()){giveUp();return;}prepare();start();});
root.querySelectorAll('[data-music-track]').forEach(function(b){b.addEventListener('click',function(){var track=tracks.find(function(t){return t.id===b.dataset.musicTrack;});if(!track)return;if(selected.id===track.id){if(!wanted)start();return;}if(selected)pushHistory(selected);selected=track;save(shuffle.remember(ids,read(),track.id));label();prepare();start();});});
window.addEventListener('pagehide',function(){resumeAfterRestore=wanted;floatOn=true;syncFloatUI();pause();if(warm.getAttribute&&warm.getAttribute('src')){warm.removeAttribute('src');warm.load();}setPanel(false);});
window.addEventListener('pageshow',function(e){if(e.persisted){lastMetaKey='';floatOn=true;syncFloatUI();setPanel(false);label();if(resumeAfterRestore){resumeAfterRestore=false;start(false);}else state(audio.currentTime>0?'paused':'ready',(audio.currentTime>0?'已暂停 · ':'随机首曲 · ')+selected.name);}});
if(charts.length)applyChart(activeChart);
syncLoopUI();syncFloatUI();
if(!chooseRandom()){selected=tracks[0];label();giveUp('音源暂时不可用，点击重试');}else prepare(silentInit);
})();

}catch(e){setTimeout(()=>{throw e})}
try{/* 顶栏里的音乐：封面（点它播放/暂停）、歌名、跟着歌跳的波纹（点它开歌单）。每一页顶栏都留了 .ms 空位，换页时整条搬过去，歌不断。
   进站默认播放；手机浏览器规定「没碰过屏幕不许出声」，被拦就等第一下触碰再响。怕打扰的在歌单里关掉，以后都安静。 */
(()=>{const r=document.getElementById('fy-music'),m=document.getElementById('mp');if(!r||!m)return;
const $=(s,c=m)=>c.querySelector(s),KEY='fyMusAuto',mus=document.getElementById('mus'),app=document.getElementById('app'),ls={get:k=>{try{return localStorage.getItem(k)}catch(_){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(_){}}};
const t=$('[data-music-toggle]',r),p=$('[data-music-play]',r),au=$('audio',r),sw=$('#mas',r),tip=$('.mpt'),active=()=>r.classList.contains('is-active');
/* 把 <audio> 一次性固定在 body 外的 1×1 透明槽位（绝不放进 display:none 隐藏弹窗，也不随换页搬家），确保 iOS 灵动岛/控制中心/锁屏与安卓媒体通知稳固在线 */
if(au&&document.body){let dk=document.getElementById('fy-au-dock');if(!dk){dk=document.createElement('div');dk.id='fy-au-dock';dk.setAttribute('aria-hidden','true');dk.style.cssText='position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0;pointer-events:none;overflow:hidden';document.body.append(dk)}au.hidden=false;dk.append(au)}
m.append($('.fy-music-bar',r));const cv=$('.fy-spectrum');if(cv)$('.mpn').append(cv);m.hidden=false;
const place=()=>{const s=mus.hidden?app.querySelector('.ms'):$('.ms',mus);if(s&&m.parentNode!==s)s.append(m)};new MutationObserver(place).observe(app,{childList:true});place();
let auto=ls.get(KEY)!=='off',wait=0,told=0;
const paint=()=>{sw.setAttribute('aria-checked',auto);$('small',sw).textContent=auto?'进站自动放歌 · 点此关':'已关自动放歌 · 点此开'},set=v=>{auto=v;ls.set(KEY,v?'on':'off');paint();if(!v)idle()};
paint();
/* 状态照抄到播放条上 */
const sync=()=>{const s=r.dataset.musicState||'';m.dataset.s=s;m.classList.toggle('on',active());if(s==='error')idle();if(s==='playing'){idle();if(bc)bc.postMessage(1)}};
/* 开了两个页面只响一个 */
let bc=null;try{bc=new BroadcastChannel('fy-music');bc.onmessage=()=>{if(active())p.click()}}catch(_){}
/* 移动端只用标准 touchend/click/keydown 触发首播，避免 iOS 上 pointerup 提前占位却拿不到完整音频会话激活权 */
const EV=['touchend','click','keydown'],first=e=>{if(!e.isTrusted||e.target.closest&&e.target.closest('#mp,#mus,a[target=_blank]'))return;if(!active())go()},idle=()=>{if(!wait)return;wait=0;m.classList.remove('wt');EV.forEach(k=>removeEventListener(k,first,true))};
const isIOS=/iPhone|iPad|iPod/i.test(navigator.userAgent||'');let softUp=0,softCap=0;
const stopSoft=()=>{clearInterval(softUp);clearTimeout(softCap);softUp=softCap=0};
const go=()=>{soft();p.click()};
/* 自动响起时声音从 0.18 轻柔推到 0.7（绝不从 0 起播，避免安卓 Chrome 误判静音不弹锁屏/通知栏播放器；iOS 音量由系统硬件控制无需定时改写） */
const soft=()=>{if(!au||isIOS)return;stopSoft();let v=.18;au.volume=v;softUp=setInterval(()=>{if(au.paused)return;v+=.06;au.volume=Math.min(.7,v);if(v>=.7){clearInterval(softUp);softUp=0}},110);softCap=setTimeout(()=>{stopSoft();if(au.volume<.7&&!au.muted)au.volume=.7},5e3)};
new MutationObserver(sync).observe(r,{attributes:true,attributeFilter:['data-music-state','class']});sync();
if(au)au.addEventListener('timeupdate',()=>m.style.setProperty('--p',au.duration?au.currentTime/au.duration:0));
const hush=()=>{tip.hidden=true};
m.addEventListener('click',e=>{const b=e.target.closest('[data-mp]'),k=b&&b.dataset.mp;if(k==='off'){set(false);$('span',tip).textContent='好了，以后进来都是安静的';b.hidden=true;setTimeout(hush,2600)}
 if(e.isTrusted&&e.target===p){idle();stopSoft();if(au&&!isIOS&&au.volume<.2)au.volume=.7;if(!active()&&auto&&!told){told=1;tip.hidden=false;setTimeout(()=>{if(!$('button',tip).hidden)hush()},7e3)}else if(active())hush()}});
sw.addEventListener('click',()=>set(!auto));
addEventListener('ov',e=>{const open=t.getAttribute('aria-expanded')==='true',on=e.detail==='mus';place();if(on!==open)t.click()});
if(auto&&!(navigator.connection&&navigator.connection.saveData)){wait=1;m.classList.add('wt');EV.forEach(k=>addEventListener(k,first,{capture:true,passive:true}));go()}
})();

}catch(e){setTimeout(()=>{throw e})}
try{var webVitals=function(t){"use strict";let n=-1;const e=()=>n,i=t=>{addEventListener("pageshow",e=>{e.persisted&&(n=e.timeStamp,t(e))},!0)},o=(t,n,e,i)=>{let o,s;return a=>{n.value>=0&&(a||i)&&(s=n.value-(o??0),(s||void 0===o)&&(o=n.value,n.delta=s,n.rating=((t,n)=>t>n[1]?"poor":t>n[0]?"needs-improvement":"good")(n.value,e),t(n)))}},s=t=>{requestAnimationFrame(()=>requestAnimationFrame(()=>t()))},a=()=>{const t=performance.getEntriesByType("navigation")[0];if(t&&t.responseStart>0&&t.responseStart<performance.now())return t},r=()=>a()?.activationStart??0;let c=-1;const f=new Set,h=()=>"hidden"!==document.visibilityState||document.prerendering?1/0:0,d=t=>{if("hidden"===document.visibilityState){if("visibilitychange"===t.type)for(const t of f)t();isFinite(c)||(c="visibilitychange"===t.type?t.timeStamp:0,removeEventListener("prerenderingchange",d,!0))}},l=(t=!1)=>{if(t&&(c=1/0),c<0){const t=r(),n=document.prerendering?void 0:globalThis.performance.getEntriesByType("visibility-state").find(n=>"hidden"===n.name&&n.startTime>=t)?.startTime;c=n??h(),addEventListener("visibilitychange",d,!0),addEventListener("prerenderingchange",d,!0),i(()=>{setTimeout(()=>{c=h()})})}return{get firstHiddenTime(){return c},onHidden(t){f.add(t)}}},g=(t,n=-1,i,o=0,s,c,f)=>{const h=a(),d=h?.navigationId||0;let l="navigate";i?l=i:e()>=0?l="back-forward-cache":h&&(document.prerendering||r()>0?l="prerender":document.wasDiscarded?l="restore":h.type&&(l=h.type.replace(/_/g,"-")));return{name:t,value:n,rating:"good",delta:0,entries:[],id:`v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,navigationType:l,navigationId:o||d,navigationInteractionId:s,navigationURL:c||h?.name,navigationStartTime:f||0}},u=new WeakMap;function v(t,n){let e=u.get(n);return e||(e=new WeakMap,u.set(n,e)),e.get(t)||e.set(t,new n),e.get(t)}class m{t;i=0;o=[];h(t){if(t.hadRecentInput)return;const n=this.o[0],e=this.o.at(-1);this.i&&n&&e&&t.startTime-e.startTime<1e3&&t.startTime-n.startTime<5e3?(this.i+=t.value,this.o.push(t)):(this.i=t.value,this.o=[t]),this.t?.(t)}}const p=(t,n,e={})=>{try{const i=t.filter(t=>PerformanceObserver.supportedEntryTypes.includes(t));if(i.length>0){const t=new PerformanceObserver(t=>{queueMicrotask(()=>{const e=t.getEntries();i.length>1&&e.sort((t,n)=>t.startTime+t.duration-(n.startTime+n.duration)),n(e)})});for(const n of i)t.observe({type:n,buffered:!0,...e});return t}}catch{}},b=t=>globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation")&&"function"==typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint&&t&&t.reportSoftNavs,T=(t,n)=>{if(t.set(n.navigationId,n),t.size>2){const n=t.keys().next().value;void 0!==n&&t.delete(n)}},y=t=>{let n=!1;return()=>{n||(t(),n=!0)}};class _{l}const E=t=>{document.prerendering?addEventListener("prerenderingchange",t,!0):t()},M=[1800,3e3],L=(t,n={})=>{const a=b(n);E(()=>{const c=v(n,_),f=l();let h,d=g("FCP");const u=p(["paint"],t=>{for(const n of t)"first-contentful-paint"===n.name&&(u.disconnect(),n.startTime<f.firstHiddenTime&&(d.value=Math.max(n.startTime-r(),0),d.entries.push(n),d.navigationId=n.navigationId||d.navigationId,h(!0)))});if(u&&(h=o(t,d,M,n.reportAllChanges),i(i=>{d=g("FCP",-1,"back-forward-cache",d.navigationId,d.navigationInteractionId,d.navigationURL,e()),h=o(t,d,M,n.reportAllChanges),s(()=>{d.value=performance.now()-i.timeStamp,h(!0)})})),a){p(["soft-navigation"],e=>{e.forEach(e=>{c.l&&e.navigationId&&T(c.l,e);const i=Math.max((e.presentationTime||e.paintTime||0)-e.startTime,0);d=g("FCP",i,"soft-navigation",e.navigationId,e.interactionId,e.name,e.startTime),h=o(t,d,M,n.reportAllChanges),h(!0)})},n)}})},w=[.1,.25];let P=0,I=1/0,k=0;const C=t=>{for(const n of t)n.interactionId&&(I=Math.min(I,n.interactionId),k=Math.max(k,n.interactionId),P=k?(k-I)/7+1:0)};let F;const N=()=>F?P:performance.interactionCount??0,B=()=>{"interactionCount"in performance||F||(F=p(["event"],C,{durationThreshold:0}))};class S{u=0;v=[];m=new Map;p;T;_(){return N()-this.u}M(){this.u=N(),this.v.length=0,this.m.clear()}L(t){const n=this._(),e=Math.min(this.v.length-1,Math.floor(n/50));return!n||-1!==e||"soft-navigation"!==t&&"back-forward-cache"!==t?this.v[e]:{P:8,id:-1,entries:[]}}h(t){if(this.p?.(t),!t.interactionId)return;const n=this.v.at(-1);let e=this.m.get(t.interactionId);if(e||this.v.length<10||t.duration>n.P){if(e?t.duration>e.P?(e.entries=[t],e.P=t.duration):t.duration===e.P&&t.startTime===e.entries[0].startTime&&e.entries.push(t):(e={id:t.interactionId,entries:[t],P:t.duration},this.m.set(e.id,e),this.v.push(e)),this.v.sort((t,n)=>n.P-t.P),this.v.length>10){const t=this.v.splice(10);for(const n of t)this.m.delete(n.id)}this.T?.(e)}}}const q=t=>{const n="requestIdleCallback"in globalThis?1e3:0,e=globalThis.requestIdleCallback||setTimeout,i=globalThis.cancelIdleCallback||clearTimeout;if("hidden"===document.visibilityState)t();else{const o=y(t);let s=-1;const a=()=>{i(s),o()};addEventListener("visibilitychange",a,{once:!0,capture:!0}),s=e(()=>{removeEventListener("visibilitychange",a,{capture:!0}),o()},{timeout:n})}},A=[200,500];class H{p;l;h(t){this.p?.(t)}}const O=[2500,4e3],U=[800,1800],V=t=>{document.prerendering?E(()=>V(t)):"complete"!==document.readyState?addEventListener("load",()=>V(t),!0):setTimeout(t)};return t.CLSThresholds=w,t.FCPThresholds=M,t.INPThresholds=A,t.LCPThresholds=O,t.TTFBThresholds=U,t.onCLS=(t,n={})=>{const a=l();L(y(()=>{let r,c=g("CLS",0);const f=v(n,m),h=(e,i,s,a,h)=>{c=g("CLS",0,e,i,s,a,h),f.i=0,r=o(t,c,w,n.reportAllChanges)},d=(t=!1)=>{f.i>c.value&&(c.value=f.i,c.entries=f.o),r(t)},l=t=>{d(!0),h("soft-navigation",t.navigationId,t.interactionId,t.name,t.startTime)},u=t=>{for(const n of t)"soft-navigation"!==n.entryType?f.h(n):l(n);d()},T=["layout-shift"];b(n)&&T.push("soft-navigation");const y=p(T,u);y&&(r=o(t,c,w,n.reportAllChanges),a.onHidden(()=>{u(y.takeRecords()),r(!0)}),i(()=>{h("back-forward-cache",c.navigationId,c.navigationInteractionId,c.navigationURL,e()),s(r)}),setTimeout(r))}))},t.onFCP=L,t.onINP=(t,n={})=>{if(!globalThis.PerformanceEventTiming||!("interactionId"in PerformanceEventTiming.prototype))return;const s=l();E(()=>{B();let a,r=g("INP");const c=v(n,S),f=(e,i,s,f,h)=>{c.M(),r=g("INP",-1,e,i,s,f,h),a=o(t,r,A,n.reportAllChanges)},h=()=>{const t=c.L(r.navigationType);t&&t.P!==r.value&&(r.value=t.P,r.entries=t.entries,a())},d=t=>{h(),a(!0),f("soft-navigation",t.navigationId,t.interactionId,t.name,t.startTime)},l=(t,n=!1)=>{q(()=>{for(const n of t)"soft-navigation"!==n.entryType?c.h(n):d(n);h(),n&&a(!0)})},u=["event","first-input"];b(n)&&u.push("soft-navigation");const m=p(u,l,{...n,durationThreshold:n.durationThreshold??40});a=o(t,r,A,n.reportAllChanges),m&&(s.onHidden(()=>{l(m.takeRecords(),!0)}),i(()=>{f("back-forward-cache",r.navigationId,r.navigationInteractionId,r.navigationURL,e())}))})},t.onLCP=(t,n={})=>{let a=!1;const c=b(n);E(()=>{let f,h=l(),d=g("LCP");const u=v(n,H),m=(e,i,s,r,c)=>{d=g("LCP",-1,e,i,s,r,c),f=o(t,d,O,n.reportAllChanges),a=!1,"soft-navigation"===e&&(h=l(!0))},b=t=>{u.l&&t.navigationId&&T(u.l,t),a||f(!0),m("soft-navigation",t.navigationId,t.interactionId,t.name,t.startTime);const n=t.getLargestInteractionContentfulPaint?.();n&&y([n])},y=t=>{n.reportAllChanges||c||(t=t.slice(-1));for(const n of t){if(!n)continue;if("soft-navigation"===n.entryType){b(n);continue}let t=0,e=[],i=n.startTime;if("largest-contentful-paint"===n.entryType)t=Math.max(n.startTime-r(),0),u.h(n),e=[n];else if("interaction-contentful-paint"===n.entryType){const o=n;if(!d.navigationId)continue;if("interactionId"in o&&o.interactionId!=d.navigationInteractionId)continue;i=o.largestContentfulPaint?.renderTime||0,t=Math.max(i-n.startTime,0),o.largestContentfulPaint&&(u.h(o.largestContentfulPaint),e=[o.largestContentfulPaint])}i<h.firstHiddenTime&&(d.value=t,d.entries=e,f())}},_=["largest-contentful-paint"];c&&_.push("interaction-contentful-paint","soft-navigation");const E=p(_,y);if(E){f=o(t,d,O,n.reportAllChanges);const r=["keydown","click","visibilitychange"],h=t=>{if(t.isTrusted&&!a){const t=d.id;q(()=>{if(!a){if(!c){E.disconnect();for(const t of r)removeEventListener(t,h,{capture:!0})}t===d.id&&(a=!0,f(!0))}})}};for(const t of r)addEventListener(t,h,{capture:!0});i(i=>{m("back-forward-cache",d.navigationId,d.navigationInteractionId,d.navigationURL,e()),f=o(t,d,O,n.reportAllChanges),s(()=>{d.value=performance.now()-i.timeStamp,a=!0,f(!0)})})}})},t.onTTFB=(t,n={})=>{const s=b(n);let c=g("TTFB"),f=o(t,c,U,n.reportAllChanges);V(()=>{const h=a();if(h){const a=h.responseStart;if(c.value=Math.max(a-r(),0),c.entries=[h],f(!0),i(()=>{c=g("TTFB",0,"back-forward-cache",c.navigationId,c.navigationInteractionId,c.navigationURL,e()),f=o(t,c,U,n.reportAllChanges),f(!0)}),s){p(["soft-navigation"],e=>{e.forEach(e=>{e.navigationId&&(c=g("TTFB",0,"soft-navigation",e.navigationId,e.interactionId,e.name,e.startTime),c.entries=[e],f=o(t,c,U,n.reportAllChanges),f(!0))})},n)}}})},t}({});
//# sourceMappingURL=web-vitals.iife.js.map
;(function(){if(!window.webVitals)return;var g=document.title&&location.pathname.split("/")[1]||"home";function r(m){window.dispatchEvent(new CustomEvent("fy:telemetry",{detail:{stage:m.name.toLowerCase(),gid:g,value:Math.round(m.value*(m.name==="CLS"?1000:1))}}));}webVitals.onLCP(r);webVitals.onINP(r);webVitals.onCLS(r);})();
}catch(e){setTimeout(()=>{throw e})}
