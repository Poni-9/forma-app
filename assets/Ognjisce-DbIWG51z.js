import{r as g,j as e}from"./vendor-Iq1R9A-R.js";import{t as p}from"./index-7TgzkJ3_.js";import{u as at,js as Q,S as ot,dY as V,F as U,jt as nt}from"./start-ByEKCYxs.js";import{u as rt,r as Y,y as lt,m as tt,s as ct,z as ht,A as I,B as K,a as q,t as ft}from"./ogenj-cu2gnwEq.js";import{s as ut,m as dt,l as pt,c as mt,I as vt}from"./ogenj-DW10-Uy6.js";const xt="attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}",gt=`precision highp float;
uniform vec2 uRes;uniform float uT,uPow,uFlare,uDead,uBase,uSeed,uCold,uNL,uNW,uLt;
uniform vec4 uL[7];uniform vec4 uLm[7];uniform vec3 uWp[5];
float h(vec2 p){p=fract(p*vec2(123.34,456.21)+uSeed);p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),u.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),u.x),u.y);}
float fbm(vec2 p){float v=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<5;i++){v+=a*n(p);p=m*p;a*=.5;}return v;}
float fb3(vec2 p){float v=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<3;i++){v+=a*n(p);p=m*p;a*=.5;}return v/.875;}
void over(inout vec3 c,inout float a,vec3 col,float k){c=col*k+c*(1.-k);a=k+a*(1.-k);}
vec3 fireL(vec2 p,float fl){float d=length((p-vec2(0.,.12))*vec2(1.,1.25));return vec3(1.,.46,.17)*(.12+1.15*uPow+.7*uFlare)*exp(-d*3.4)*fl*(1.-uCold);}
void main(){
  float s=uRes.y,px=1.7/s;
  vec2 p=vec2((gl_FragCoord.x-.5*uRes.x)/s,(gl_FragCoord.y-uBase*uRes.y)/s);
  float t=uT,pw=uPow*(1.-uCold);
  float fl=.9+.1*sin(t*13.)*sin(t*7.3+1.);
  vec3 c=vec3(0.);float a=0.;
  /* svetloba na tleh in sij */
  float gr=exp(-pow((p.y+.012)/.055,2.))*exp(-pow(p.x/(.36+.24*pw),2.))*(.05+.36*pw+.25*uFlare)*fl*(1.-uCold);
  c+=vec3(1.,.36,.10)*gr;a=max(a,gr*.55);
  float gl=exp(-3.2*length(vec2(p.x*1.05,(p.y-.16)*1.2))/(.42+.3*pw))*(.05+.42*pw)*(1.+.6*uFlare)*(1.-uCold);
  c+=vec3(1.,.40,.12)*gl*.55*fl;a=max(a,gl*.42);
  /* senca in pepel pod ognjiščem */
  float sh=exp(-pow((p.y+.006)/.03,2.))*smoothstep(.42,.1,abs(p.x));
  over(c,a,vec3(.02,.015,.012),sh*.55);
  float ash=exp(-pow((p.y-.002)/.018,2.))*smoothstep(.32,.06,abs(p.x));
  vec3 ashc=mix(vec3(.10,.095,.095),vec3(.30,.28,.27),n(p*vec2(90.,60.))*.7+n(p*vec2(23.,17.))*.3);
  over(c,a,ashc*(.55+.45*uCold)+fireL(p,fl)*.25,ash*.85);
  /* žerjavica */
  float bed=exp(-pow((p.y-.004)/.022,2.))*smoothstep(.30,.0,abs(p.x));
  float cn=n(vec2(p.x*34.,t*.5))*n(vec2(p.x*11.+3.,t*.31+2.));
  float coal=bed*smoothstep(.05,.8,cn)*max(pw,.32*(1.-uDead))*(1.-uCold);
  c+=vec3(1.,.24,.04)*coal*1.7;a=max(a,coal*.8);
  /* plamen */
  vec4 F=vec4(0.);
  if(pw>.002&&abs(p.x)<.6&&p.y>-.05&&p.y<.95){
    float H=mix(.16,.62,pw)*(1.+.30*uFlare);
    float W=mix(.08,.22,pw)*(1.+.12*uFlare);
    float n1=fbm(vec2(p.x*3.0,p.y*2.1-t*1.7));
    float n2=fbm(vec2(p.x*7.2+n1*2.4,p.y*5.2-t*3.1));
    float n3=fb3(vec2(p.x*17.+n2*1.5,p.y*11.-t*5.6));
    float yH=p.y/H;
    float x=p.x+(n1-.5)*.36*smoothstep(0.,1.,yH)*H;
    float hx=fb3(vec2(x*6.5+uSeed,t*.85));
    float Hl=H*(.36+1.1*hx);
    float yN=p.y/Hl;
    float env=W*pow(clamp(1.-p.y/(H*1.3),0.,1.),.62)*(.55+.45*smoothstep(-.25,.22,yH));
    float body=1.-abs(x)/max(env,.0015);
    float f=min(body*1.6,(1.-yN)*1.4);
    f+=(n2-.5)*1.3*clamp(yH+.15,0.,1.2)+(n3-.5)*.5*clamp(yH+.1,0.,1.);
    f*=smoothstep(.0,.05,p.y);
    f=clamp(f,0.,1.);
    float hh=clamp(f*(1.1-.85*clamp(yH,0.,1.1)),0.,1.);
    vec3 fc=vec3(.95,.20,.02)*smoothstep(.0,.38,hh)+vec3(.05,.40,.10)*smoothstep(.28,.72,hh)+vec3(0.,.28,.36)*smoothstep(.68,1.,hh);
    float fa=smoothstep(.0,.55,hh);
    F=vec4(fc*fa*mix(1.15,1.05,uLt),fa*mix(.7,.97,uLt));
  }
  c=F.rgb+c*(1.-F.a);a=F.a+a*(1.-F.a);
  /* polena v ognju (od strani): zoglenela, razpoke žarijo; neprižgana: lubje */
  float cov=0.;
  for(int i=0;i<7;i++){
    if(float(i)>=uNL)break;
    vec4 L=uL[i];vec2 A=L.xy,B=L.zw;vec2 ba=B-A;float len=length(ba);vec2 dir=ba/len;vec2 nr=vec2(-dir.y,dir.x);if(nr.y<0.)nr=-nr;
    vec2 q=p-A;float u=dot(q,dir),v=dot(q,nr);
    vec4 M=uLm[i];float lit=M.x,sd=M.y,chr=M.z;
    float r=M.w*(1.+.14*(n(vec2(u*9.,float(i)*3.7))-.5));
    vec2 dd=vec2(abs(u-len*.5)-len*.5,abs(v)-r);
    float d=length(max(dd,0.))+min(max(dd.x,dd.y),0.)-.006;
    float ec=length(vec2((u-len)/(r*.55),v/r));
    d=min(d,(ec-1.)*r*.55);
    if(d>px)continue;
    float k=smoothstep(px,-px,d);
    float vv=clamp(v/r,-1.,1.),top=smoothstep(-1.,.9,vv);
    float bk=fb3(vec2(u*48.+sd*9.,vv*1.5+sd));
    float st=n(vec2(u*120.+sd*3.,vv*5.));
    vec3 wood=mix(vec3(.08,.052,.032),vec3(.30,.20,.12),bk*.75+st*.25);
    vec3 FLc=fireL(p,fl);
    vec3 moon=vec3(.07,.08,.11)*(1.+1.6*uCold);
    vec3 col=wood*(.30+.70*top)*(1.-.4*pow(abs(vv),3.))*(1.+.8*uCold)+FLc*(.25+.75*top)*(.35+.65*bk)*.8+moon*top*(.6+.4*bk);
    if(ec<1.){
      float rg=.5+.5*sin(ec*22.+n(vec2(ec*6.,sd))*4.);
      vec3 face=mix(vec3(.20,.13,.08),vec3(.38,.27,.17),rg*.6)*(1.-smoothstep(.78,.95,ec)*.75);
      col=mix(col,face*(.45+.55*smoothstep(-1.,1.,vv))+FLc*.55,smoothstep(1.,.9,ec));
    }
    col=mix(col,col*.3+vec3(.012,.01,.01),chr*.85);
    if(lit>.001){
      float cr=fb3(vec2(u*20.+sd*5.,vv*1.8+sd*2.));
      float crack=1.-smoothstep(.0,.035,abs(cr-.5));
      float pulse=.5+.5*sin(t*1.6+u*13.+sd*6.);
      float under=smoothstep(.2,-1.,vv);
      float em=crack*lit*pulse*(.2+.8*under)*(.5+.5*n(vec2(u*14.+sd,vv*3.)));
      col+=vec3(1.,.28,.04)*(em*.95+under*lit*.22*(.6+.4*n(vec2(u*9.,t*.7))));
      col+=vec3(1.,.7,.35)*pow(em,3.)*.35;
      if(ec<1.){float ring=smoothstep(.62,.9,ec)*smoothstep(1.,.9,ec);col+=vec3(1.,.35,.06)*ring*lit*pulse*.9;}
    }
    over(c,a,col,k);cov=max(cov,k);
  }
  /* plameni ližejo tudi spredaj */
  c+=F.rgb*.42*cov;
  /* drva ob ognju, ki še čakajo: tri četrt pogled — čelo spredaj, deblo gre nazaj (risano od zadaj naprej) */
  float cs=exp(-pow((p.y+.004)/.018,2.))*smoothstep(.2,.0,abs(p.x-.7))*step(.5,uNW);
  over(c,a,vec3(.015,.012,.01),cs*.55);
  for(int i=0;i<5;i++){
    if(float(i)>=uNW)break;
    vec3 w=uWp[i];vec2 C=w.xy;float R=w.z;float fi=float(i);
    vec2 bk=vec2(.095,.034);
    vec2 pa=p-C;float hb=clamp(dot(pa,bk)/dot(bk,bk),0.,1.);
    float db=length(pa-bk*hb)-R*(1.+.08*(n(vec2(hb*7.,fi*3.))-.5));
    vec2 qf=pa/vec2(R*.74,R);float e=length(qf);float an=atan(qf.y,qf.x);
    float df=(e-1.)*R*.74;
    if(min(db,df)>px)continue;
    vec3 FLc=fireL(p,fl);
    if(db<px){
      float vv=clamp(dot(pa-bk*hb,vec2(-bk.y,bk.x)/length(bk))/R,-1.,1.);
      float top=smoothstep(-1.,.9,vv);
      float str=fb3(vec2(hb*9.+fi*4.,vv*2.5));
      vec3 bark=mix(vec3(.07,.045,.028),vec3(.22,.15,.09),str)*(.35+.65*top)*(1.-.35*pow(abs(vv),3.))*(1.-.35*hb);
      over(c,a,bark+FLc*(.2+.5*top)*(1.-hb*.6)+vec3(.05,.055,.08)*top,smoothstep(px,-px,db));
    }
    if(df<px){
      float rg=.5+.5*sin(e*17.+n(vec2(an*2.,fi*2.))*3.+n(vec2(e*4.,fi*2.))*5.);
      float ck=(1.-smoothstep(.0,.03,abs(n(vec2(an*1.5+fi*7.,2.))-.5)))*smoothstep(.15,.5,e)*step(e,.82);
      vec3 face=mix(vec3(.30,.20,.12),vec3(.44,.32,.2),rg*.25+n(pa*140.)*.2)*(1.-ck*.55);
      float brk=smoothstep(.8,.92,e);
      vec3 col=mix(face,vec3(.07,.045,.03)*(.6+.8*n(vec2(an*9.,e*4.))),brk);
      float lf=clamp(-qf.x*.5+.5,0.,1.);
      col=col*(.42+.38*smoothstep(-1.,1.,qf.y))+FLc*(.35+1.1*lf)*mix(1.,.55,brk)+vec3(.05,.055,.08);
      over(c,a,col,smoothstep(px,-px,df));
    }
  }
  /* dim (ugasnjen ali skoraj ugasnjen) */
  float dm=uDead*(1.-pw*.9)*(1.-uCold);
  if(dm>.01){
    float sx=p.x+(fbm(vec2(p.y*2.2,t*.25))-.5)*.35*p.y;
    float col=exp(-pow(sx/(.05+.16*p.y),2.))*smoothstep(.0,.08,p.y)*smoothstep(.75,.15,p.y);
    float sm=col*smoothstep(.35,.75,fbm(vec2(p.x*5.,p.y*3.-t*.55)))*dm*.42;
    c+=vec3(.42,.41,.44)*sm;a=max(a,sm);
  }
  gl_FragColor=vec4(c,a);
}`,bt=`attribute vec4 a;uniform vec2 uRes;uniform float uPx;varying float vL;varying float vH;
void main(){vL=a.z;vH=a.w;gl_Position=vec4(a.x/uRes.x*2.-1.,a.y/uRes.y*2.-1.,0.,1.);gl_PointSize=mix(1.4,3.8,a.w)*(.55+.45*a.z)*uPx;}`,yt=`precision mediump float;varying float vL;varying float vH;
void main(){vec2 q=gl_PointCoord-.5;float d=length(q);float k=smoothstep(.5,.0,d);vec3 c=mix(vec3(1.,.35,.06),vec3(1.,.86,.5),vL*vH);gl_FragColor=vec4(c*k*vL,k*vL*.9);}`,G=[[-.3,.035,.21,.16],[.3,.035,-.21,.16],[-.27,.13,.27,.115],[-.17,0,.05,.3],[.17,0,-.05,.3],[-.25,.215,.23,.24]],jt=[[-.2,.03,.12,.07],[.19,.025,-.1,.08]],X=.05,_=.056;function Z(f){const t=Math.max(0,Math.min(5,f)),a=t<=2?t:t===3?2:3,s=t-a,i=_*1.5,o=.62,r=[];for(let c=a-1;c>=0;c--)r.push([o+(c-(a-1)/2)*i,_]);for(let c=s-1;c>=0;c--)r.push([o+(c-(s-1)/2)*i,_+_*1.72]);return r}const kt=()=>{try{return typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};class wt{constructor(t,a={}){this.canvas=t,this.fps=a.fps??60,this.base=a.base??.18,this.dpr=Math.min(2,typeof devicePixelRatio=="number"?devicePixelRatio:1),this.scale=a.scale??.75;let s=null;try{s=t.getContext("webgl",{premultipliedAlpha:!0,alpha:!0,antialias:!1,powerPreference:"low-power"})}catch{s=null}this.ok=!!s&&this.init(s),this.ok&&(this.ro=typeof ResizeObserver=="function"?new ResizeObserver(()=>this.resize()):null,this.ro?.observe(t),this.io=typeof IntersectionObserver=="function"?new IntersectionObserver(i=>{this.visible=i.some(o=>o.isIntersecting),this.kick()},{rootMargin:"40px"}):null,this.io?.observe(t),document.addEventListener("visibilitychange",this.onVis),t.addEventListener("webglcontextlost",this.onLost,!1),this.resize(),this.kick())}ok;gl=null;prog=null;pprog=null;buf=null;pbuf=null;u={};pu=null;ppx=null;raf=0;t0=performance.now();last=0;pow=0;target=0;flare=0;dead=0;deadTarget=0;sparks=[];visible=!0;io=null;ro=null;still=kt();fps;base;scale;dpr;seed=Math.random()*10;nL=0;nW=0;cold=!1;lit=new Float32Array(7);fly=null;hold=null;aL=new Float32Array(28);aLm=new Float32Array(28);aWp=new Float32Array(15);init(t){const a=(i,o)=>{const r=t.createShader(i);return t.shaderSource(r,o),t.compileShader(r),t.getShaderParameter(r,t.COMPILE_STATUS)?r:(console.warn("ogenj shader",t.getShaderInfoLog(r)),null)},s=(i,o)=>{const r=a(t.VERTEX_SHADER,i),c=a(t.FRAGMENT_SHADER,o);if(!r||!c)return null;const u=t.createProgram();return t.attachShader(u,r),t.attachShader(u,c),t.linkProgram(u),t.getProgramParameter(u,t.LINK_STATUS)?u:null};if(this.prog=s(xt,gt),this.pprog=s(bt,yt),!this.prog)return!1;this.gl=t,this.buf=t.createBuffer(),t.bindBuffer(t.ARRAY_BUFFER,this.buf),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);for(const i of["uRes","uT","uPow","uFlare","uDead","uBase","uSeed","uCold","uNL","uNW","uL","uLm","uWp","uLt"])this.u[i]=t.getUniformLocation(this.prog,i);return this.pprog&&(this.pbuf=t.createBuffer(),this.pu=t.getUniformLocation(this.pprog,"uRes"),this.ppx=t.getUniformLocation(this.pprog,"uPx")),t.enable(t.BLEND),!0}onVis=()=>this.kick();onLost=t=>{t.preventDefault(),cancelAnimationFrame(this.raf),this.raf=0};resize(){const t=this.canvas,a=t.getBoundingClientRect(),s=this.dpr*this.scale,i=Math.max(1,Math.round(a.width*s)),o=Math.max(1,Math.round(a.height*s));(t.width!==i||t.height!==o)&&(t.width=i,t.height=o),this.kick(!0)}set(t,a=0){this.target=Math.max(0,Math.min(1,t)),this.deadTarget=typeof a=="boolean"?a?1:0:Math.max(0,Math.min(1,a)),(this.still||this.last===0)&&(this.pow=this.target,this.dead=this.deadTarget),this.kick(!0)}scene(t,a,s=!1){t=Math.max(0,Math.min(6,Math.round(t))),a=Math.max(0,Math.min(5,Math.round(a))),this.hold&&(t!==this.nL||a!==this.nW)&&(this.hold=null);const i=this.last===0;if(this.nL=t,this.nW=a,this.cold=s,i||this.still)for(let o=0;o<7;o++)this.lit[o]=o<t&&!s?1:0;this.kick(!0)}get effN(){return this.hold?this.hold.n:this.nL}get effW(){return this.hold?this.hold.w:this.nW}toss(t=!1){return new Promise(a=>{if(!this.ok){a();return}const s=this.effN,i=this.effW;if(s>=6){this.burst(t),a();return}const o=Z(i),r=o.length?o[o.length-1]:[.62,.05];if(this.still){this.land(s,i,t),a();return}this.fly={t0:performance.now(),dur:680,from:r,n:s,w:i,big:t,done:a},this.canvas.dataset.fly="1",this.kick(!0)})}land(t,a,s){this.hold={n:t+1,w:Math.max(0,a-1),until:performance.now()+5e3},this.lit[t]=this.still?1:.04;const[i,o,r,c]=G[t];this.spawnP((i+r)/2,(o+c)/2+.02,s)}spawnP(t,a,s){const i=this.canvas.width,o=this.canvas.height;this.spawn(i/2+t*o,o*this.base+a*o,s)}burst(t=!1,a){const s=this.canvas.getBoundingClientRect(),i=this.dpr*this.scale;this.spawn((a?a.x:s.width/2)*i,(s.height-(a?a.y:s.height*(1-this.base)))*i,t)}spawn(t,a,s){if(this.flare=Math.min(1.4,this.flare+(s?1.2:.65)),this.still){this.kick(!0);return}const i=this.dpr*this.scale,o=s?90:42;for(let r=0;r<o;r++){const c=Math.PI/2+(Math.random()-.5)*(s?1.9:1.3),u=(s?2.6:1.9)*(.45+Math.random())*i;this.sparks.push({x:t+(Math.random()-.5)*30*i,y:a,vx:Math.cos(c)*u,vy:Math.sin(c)*u,life:1,max:.9+Math.random()*(s?1.6:1.1),heat:Math.random()})}this.kick(!0)}kick(t=!1){if(!this.ok)return;const a=this.visible&&document.visibilityState!=="hidden",s=this.cold&&!this.fly&&!this.sparks.length&&this.flare<.01;if(this.still||!a||s){cancelAnimationFrame(this.raf),this.raf=0,(t||this.still||s)&&this.frame(performance.now(),!0);return}this.raf||(this.raf=requestAnimationFrame(this.loop))}loop=t=>{this.raf=requestAnimationFrame(this.loop),!(t-this.last<1e3/this.fps-2)&&this.frame(t,!1)};frame(t,a){const s=this.gl;if(!s||!this.prog)return;const i=this.last?Math.min(.1,(t-this.last)/1e3):.016;this.last=t;const o=1-Math.exp(-i*2.2);this.pow+=(this.target-this.pow)*o,this.dead+=(this.deadTarget-this.dead)*(1-Math.exp(-i*1.2)),this.flare*=Math.exp(-i*1.6),this.hold&&t>this.hold.until&&(this.hold=null);let r=this.effN,c=this.effW,u=null;if(this.fly){const n=this.fly,d=Math.min(1,(t-n.t0)/n.dur),m=d<.5?4*d*d*d:1-Math.pow(-2*d+2,3)/2,[v,M,x,L]=G[n.n],j=(v+x)/2,W=(M+L)/2,P=Math.atan2(L-M,x-v),H=Math.hypot(x-v,L-M),[R,S]=n.from,E=Math.max(S,W)+.36,N=1-m,$=N*N*R+2*N*m*((R+j)/2)+m*m*j,D=N*N*S+2*N*m*E+m*m*W,B=P-2.5*(1-m),T=H*(.5+.5*Math.min(1,m*1.5)),O=Math.cos(B)*T/2,k=Math.sin(B)*T/2;u=[$-O,D-k,$+O,D+k],r=n.n,c=Math.max(0,n.w-1),d>=1&&(this.fly=null,u=null,delete this.canvas.dataset.fly,this.land(n.n,n.w,n.big),r=this.effN,c=this.effW,n.done())}const w=1-Math.exp(-i*1.5);for(let n=0;n<7;n++){const d=n<r&&!this.cold?1:0;this.lit[n]+=(d-this.lit[n])*(d>this.lit[n]?w:1)}const l=r===0&&!this.cold,y=l?2+(u?1:0):Math.min(7,r+(u?1:0));for(let n=0;n<y;n++){const d=!!u&&n===y-1,m=d?u:l?jt[n]:G[n];this.aL.set(m,n*4),this.aLm[n*4]=d?0:l?.35*(1-this.dead):this.lit[n],this.aLm[n*4+1]=n*1.37+this.seed,this.aLm[n*4+2]=d?0:l?1:this.cold?0:.35+.65*this.lit[n],this.aLm[n*4+3]=l&&!d?X*.78:X}const h=Z(c);h.forEach(([n,d],m)=>{this.aWp[m*3]=n,this.aWp[m*3+1]=d,this.aWp[m*3+2]=_});const F=this.canvas.width,b=this.canvas.height;s.viewport(0,0,F,b),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.useProgram(this.prog),s.blendFunc(s.ONE,s.ONE_MINUS_SRC_ALPHA),s.bindBuffer(s.ARRAY_BUFFER,this.buf);const A=s.getAttribLocation(this.prog,"a");s.enableVertexAttribArray(A),s.vertexAttribPointer(A,2,s.FLOAT,!1,0,0);const C=a&&this.still?4.2:(t-this.t0)/1e3;s.uniform2f(this.u.uRes,F,b),s.uniform1f(this.u.uT,C),s.uniform1f(this.u.uPow,this.pow),s.uniform1f(this.u.uFlare,Math.min(1,this.flare)),s.uniform1f(this.u.uDead,this.dead),s.uniform1f(this.u.uBase,this.base),s.uniform1f(this.u.uSeed,this.seed),s.uniform1f(this.u.uCold,this.cold?1:0),s.uniform1f(this.u.uLt,document.documentElement.getAttribute("data-theme")==="light"?1:0),s.uniform1f(this.u.uNL,y),s.uniform1f(this.u.uNW,h.length),s.uniform4fv(this.u.uL,this.aL),s.uniform4fv(this.u.uLm,this.aLm),s.uniform3fv(this.u.uWp,this.aWp),s.drawArrays(s.TRIANGLES,0,3),s.disableVertexAttribArray(A),this.still||this.drawSparks(i,F,b)}drawSparks(t,a,s){const i=this.gl;if(!this.pprog||!this.pbuf)return;const o=this.dpr*this.scale;let c=(this.pow*14+this.flare*20)*t;for(;c>0;){if(Math.random()<c){const h=s*this.base;this.sparks.push({x:a/2+(Math.random()-.5)*90*o*(.4+this.pow),y:h+(.15+Math.random()*.5)*s*.55*this.pow,vx:(Math.random()-.5)*1.1*o,vy:(.7+Math.random()*1.3)*o,life:1,max:.7+Math.random()*1.3,heat:Math.random()})}c-=1}const u=[],w=[],l=(performance.now()-this.t0)/1e3;for(const h of this.sparks)h.life-=t/h.max,!(h.life<=0)&&(h.vx+=(Math.sin(l*3.1+h.heat*17+h.y*.031)*.09+(Math.random()-.5)*.12)*o,h.vy*=.995,h.x+=h.vx*60*t,h.y+=h.vy*60*t,!(h.y>s+10)&&(u.push(h),w.push(h.x,h.y,h.life,h.heat)));if(this.sparks=u.slice(-260),!w.length)return;i.useProgram(this.pprog),i.blendFunc(i.ONE,i.ONE),i.bindBuffer(i.ARRAY_BUFFER,this.pbuf),i.bufferData(i.ARRAY_BUFFER,new Float32Array(w),i.DYNAMIC_DRAW);const y=i.getAttribLocation(this.pprog,"a");i.enableVertexAttribArray(y),i.vertexAttribPointer(y,4,i.FLOAT,!1,0,0),i.uniform2f(this.pu,a,s),i.uniform1f(this.ppx,o),i.drawArrays(i.POINTS,0,w.length/4),i.disableVertexAttribArray(y)}destroy(){cancelAnimationFrame(this.raf),this.raf=0,this.io?.disconnect(),this.ro?.disconnect(),document.removeEventListener("visibilitychange",this.onVis),this.canvas.removeEventListener("webglcontextlost",this.onLost);try{this.gl?.getExtension("WEBGL_lose_context")?.loseContext()}catch{}this.gl=null}}const J=[[-16,-26,4],[15,26,2],[-3,0,-6],[26,-14,-12],[-27,14,-13],[5,6,-18]],Lt=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function Mt({a:f,x:t,y:a,ini:s,lit:i,fresh:o,id:r}){return e.jsxs("g",{className:`og-log${o?" og-fresh":""}${i?" og-lit":""}`,transform:`translate(${t} ${a+20}) rotate(${f})`,children:[e.jsx("rect",{x:"-58",y:"-10",width:"116",height:"20",rx:"9.5",fill:`url(#og-bark-${r})`}),i&&e.jsxs(e.Fragment,{children:[e.jsx("rect",{className:"og-ember",x:"-54",y:"-10",width:"108",height:"11",rx:"6",fill:`url(#og-emb-${r})`}),e.jsx("path",{className:"og-ember",d:"M-46 -4 L-30 -6 L-22 -3 L-6 -7 M10 -5 L26 -7 L40 -4 M-36 4 L-20 2 L-8 5 M18 3 L34 5",stroke:"#ff7a1f",strokeWidth:"1.6",fill:"none",filter:`url(#og-gl-${r})`}),e.jsx("path",{d:"M-46 -4 L-30 -6 L-22 -3 L-6 -7 M10 -5 L26 -7 L40 -4 M-36 4 L-20 2 L-8 5 M18 3 L34 5",stroke:"#ffc27a",strokeWidth:".7",fill:"none",opacity:".75"})]}),e.jsx("ellipse",{cx:"58",cy:"0",rx:"6",ry:"10",fill:`url(#og-cut-${r})`}),s&&e.jsx("text",{x:"58",y:"3.2",textAnchor:"middle",className:"og-ini",children:s})]})}function Nt({cold:f}){return e.jsxs("g",{className:`og-ash${f?" cold":""}`,children:[e.jsx("ellipse",{cx:"0",cy:"29",rx:"54",ry:"8",fill:"#5e5856",opacity:".55"}),e.jsx("rect",{x:"-40",y:"17",width:"46",height:"10",rx:"5",transform:"rotate(-9 -17 22)",fill:"#2b2624"}),e.jsx("rect",{x:"-40",y:"17",width:"46",height:"4",rx:"2",transform:"rotate(-9 -17 22)",fill:"#4a4442"}),e.jsx("rect",{x:"-4",y:"19",width:"42",height:"9",rx:"4.5",transform:"rotate(8 17 23)",fill:"#262120"}),e.jsx("rect",{x:"-4",y:"19",width:"42",height:"3.5",rx:"1.75",transform:"rotate(8 17 23)",fill:"#433d3b"}),!f&&e.jsxs(e.Fragment,{children:[e.jsx("circle",{cx:"-14",cy:"24",r:"2.4",fill:"#ff5a14",className:"og-ember"}),e.jsx("circle",{cx:"12",cy:"25",r:"2",fill:"#ff7a1f",className:"og-ember"}),e.jsx("circle",{cx:"-2",cy:"27",r:"1.6",fill:"#ff4a0a",className:"og-ember"}),e.jsx("circle",{cx:"22",cy:"24",r:"1.4",fill:"#ff6a1a",className:"og-ember"})]})]})}const et=g.forwardRef(function({power:t,dead:a,logs:s,compact:i=!1,bare:o=!1,cold:r=!1,wait:c=0,children:u,label:w},l){const y=g.useRef(null),h=g.useRef(null),F=g.useRef(null),b=g.useRef(null),[A,C]=g.useState(!0),[n]=g.useState(()=>Math.random().toString(36).slice(2,7)),d=o?.2:i?.24:.2;g.useEffect(()=>{if(!y.current)return;const v=new wt(y.current,{base:d,fps:i?30:o?40:60,scale:i?.6:o?.85:.75});if(!v.ok){C(!1);return}return b.current=v,v.scene(s.length,c,r),v.set(t,a),()=>{v.destroy(),b.current=null}},[i]),g.useEffect(()=>{b.current?.set(t,a)},[t,a]),g.useEffect(()=>{b.current?.scene(s.length,c,r)},[s.length,c,r]),g.useImperativeHandle(l,()=>({vrzi:async(v,M)=>{if(b.current){await b.current.toss(M);return}const x=h.current,L=F.current;if(!x||!L)return;const j=L.getBoundingClientRect(),W=x.getBoundingClientRect(),P=v?.getBoundingClientRect(),H=()=>b.current?.burst(M,{x:j.left+j.width/2-W.left,y:j.top+j.height*.45-W.top});if(!P||Lt()||typeof document.body.animate!="function"){H();return}const R=document.createElement("div");R.className="og-fly",R.innerHTML='<svg viewBox="-62 -14 124 28" width="92" height="21" aria-hidden="true"><defs><linearGradient id="og-fb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3a24"/><stop offset=".5" stop-color="#33200f"/><stop offset="1" stop-color="#170d06"/></linearGradient></defs><rect x="-58" y="-10" width="116" height="20" rx="9.5" fill="url(#og-fb)"/><ellipse cx="58" cy="0" rx="6" ry="10" fill="#8a6240"/></svg>';const S=P.left+P.width/2,E=P.top+P.height/2,N=j.left+j.width/2,$=j.top+j.height*.5;R.style.cssText=`position:fixed;left:${S-46}px;top:${E-10}px;z-index:9999;pointer-events:none;filter:drop-shadow(0 6px 10px rgba(0,0,0,.5))`,document.body.appendChild(R);const D=Math.min(E,$)-Math.max(70,Math.abs(N-S)*.35+60),B=[],T=14;for(let O=0;O<=T;O++){const k=O/T,z=1-k,st=z*z*S+2*z*k*((S+N)/2)+k*k*N,it=z*z*E+2*z*k*D+k*k*$;B.push({transform:`translate(${st-S}px, ${it-E}px) rotate(${-24+250*k}deg) scale(${1-.28*k})`,opacity:k>.93?.2:1})}await R.animate(B,{duration:760,easing:"cubic-bezier(.45,.05,.55,.95)",fill:"forwards"}).finished.catch(()=>{}),R.remove(),H()}}),[]);const m=s.length;return e.jsxs("div",{ref:h,className:`og-scena${i?" compact":""}${o?" bare":""}${r?" cold":""}${A?"":" css"}`,style:{"--moc":String(Math.max(.06,t*(1-a*.8)))},"data-n":s.length,"data-w":c,role:"img","aria-label":w,children:[e.jsx("div",{className:"og-glow","aria-hidden":"true"}),A?e.jsx("canvas",{ref:y,className:"og-cv","aria-hidden":"true"}):e.jsxs("div",{className:"og-css","aria-hidden":"true",style:{"--h":String(t)},children:[e.jsx("i",{}),e.jsx("i",{}),e.jsx("i",{})]}),!A&&e.jsxs("svg",{ref:F,className:"og-pile",viewBox:"-120 -60 240 120","aria-hidden":"true",style:{bottom:o?"2%":i?"10%":"5.2%"},children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:`og-bark-${n}`,x1:"0",y1:"0",x2:"0",y2:"1",children:[e.jsx("stop",{offset:"0",stopColor:"#4a3020"}),e.jsx("stop",{offset:".5",stopColor:"#2b1a0f"}),e.jsx("stop",{offset:"1",stopColor:"#120a05"})]}),e.jsxs("linearGradient",{id:`og-emb-${n}`,x1:"0",y1:"0",x2:"0",y2:"1",children:[e.jsx("stop",{offset:"0",stopColor:"#ff9a3c",stopOpacity:".95"}),e.jsx("stop",{offset:".5",stopColor:"#ff5a14",stopOpacity:".55"}),e.jsx("stop",{offset:"1",stopColor:"#ff3b0a",stopOpacity:"0"})]}),e.jsxs("radialGradient",{id:`og-cut-${n}`,children:[e.jsx("stop",{offset:"0",stopColor:"#8a6240"}),e.jsx("stop",{offset:".5",stopColor:"#6e4a2c"}),e.jsx("stop",{offset:".52",stopColor:"#4f331d"}),e.jsx("stop",{offset:".74",stopColor:"#644226"}),e.jsx("stop",{offset:".76",stopColor:"#3f2816"}),e.jsx("stop",{offset:"1",stopColor:"#22150b"})]}),e.jsx("filter",{id:`og-gl-${n}`,x:"-20%",y:"-50%",width:"140%",height:"200%",children:e.jsx("feGaussianBlur",{stdDeviation:"1.6"})})]}),m===0&&e.jsx(Nt,{cold:a>.5}),s.slice(0,J.length).map((v,M)=>{const[x,L,j]=J[M];return e.jsx(Mt,{id:n,a:x,x:L,y:j,ini:i||o?"":v.ini,lit:!v.cold,fresh:v.fresh},v.key)})]}),u]})});function Ft(f){return f.find(t=>{const a=tt(t);return a&&!a.jutri&&!a.log})??f[0]??null}function At({onPick:f,onClose:t}){return e.jsxs(ot,{open:!0,onClose:t,label:p("Kaj je bilo danes?"),children:[e.jsx("h2",{className:"h3",style:{margin:"0 0 6px"},children:p("Kaj je bilo danes?")}),e.jsx("p",{className:"muted",style:{margin:"0 0 14px"},children:p("Danes v FORMAI ne vidim treninga. Poleno je tvoja beseda — izberi, kar drži.")}),e.jsxs("div",{className:"og-ask",children:[e.jsxs("button",{type:"button","data-t":"ogenj-vrzi-trening",onClick:()=>f("t"),children:[e.jsx("b",{children:p("Trening")}),e.jsx("small",{children:p("izven aplikacije ali še ni zabeležen")})]}),e.jsxs("button",{type:"button","data-t":"ogenj-vrzi-pocitek",onClick:()=>f("p"),children:[e.jsx("b",{children:p("Dan počitka")}),e.jsx("small",{children:p("vsaj 15 minut gibanja: sprehod, raztezanje")})]})]})]})}const Rt=[{key:"a",ini:"",cold:!0},{key:"b",ini:"",cold:!0},{key:"c",ini:"",cold:!0}];function St(){const f=()=>{V("tap"),Q({})},t=()=>{nt(!0),U(p("Skrito. Ogenj najdeš v Vadbe → Skupni ogenj."),"ok",5e3)};return e.jsxs("section",{className:"og-band cold","aria-label":p("Skupni ogenj"),children:[e.jsx("button",{type:"button",className:"og-band-fire","data-t":"danes-ogenj-prizgi",onClick:f,"aria-label":p("Skupni ogenj še ne gori — prižgi ga in povabi prijatelje"),children:e.jsx(et,{bare:!0,cold:!0,power:0,dead:0,logs:Rt,label:p("Ognjišče, ki še ni gorelo"),children:e.jsx("div",{className:"og-hud",children:e.jsxs("div",{className:"og-streak og-vab",children:[e.jsx("span",{className:"og-kick",children:p("Skupni ogenj")}),e.jsx("b",{children:p("še ne gori")})]})})})}),e.jsxs("div",{className:"og-band-row",children:[e.jsxs("p",{className:"og-band-st",children:[p("Z 1–5 prijatelji. Gori samo, ko danes trenirate vsi.")," ",e.jsx("button",{type:"button",className:"og-skrij","data-t":"danes-ogenj-skrij",onClick:t,children:p("Skrij")})]}),e.jsxs("button",{type:"button",className:"og-go","data-t":"danes-ogenj-prizgi",onClick:f,children:[e.jsx(vt,{width:16,height:16}),p("Prižgi")]})]})]})}function Wt(){const f=at(),t=rt(),a=f.user?.uid??null,s=g.useRef(null),[i,o]=g.useState(!1),[r,c]=g.useState(null),[u,w]=g.useState(!1);g.useEffect(()=>{Y(a)},[a,f.today]),g.useEffect(()=>{if(!a)return;const x=()=>{document.visibilityState==="visible"&&Y(a)};return document.addEventListener("visibilitychange",x),()=>document.removeEventListener("visibilitychange",x)},[a]);const l=Ft(t.fires),y=g.useMemo(()=>lt(f.plan,f.activities,f.today),[f.plan,f.activities,f.today]);if(!a)return null;if(!l)return e.jsx(St,{});const h=tt(l),F=ut(l),b=ct(l),A=dt(f.profile.name,f.user?.name),C=ht(l),n=l.state==="ugasnil"&&!I(l),d=async x=>{if(!h||i)return;w(!1),o(!0),V("tap"),await s.current?.vrzi(null,I(l)+1>=K(l)),c(h.uid);const L=await ft(l.id,x,null,A);if(o(!1),setTimeout(()=>c(null),1400),!L.ok){U(p("Ni uspelo — poskusi čez minuto."),"err");return}V("ok"),L.lit&&U(p("Ogenj gori! {0}. dan.",L.fire?.streak??1),"ok",6e3)},m=!!h&&!h.log&&!h.jutri,v=()=>{y.seen?d("t"):w(!0)},M=l.members.filter(x=>!x.log&&!x.jutri).length;return e.jsxs("section",{className:`og-band${C?" lit":""}${n?" dead":""}`,"aria-label":p("Skupni ogenj »{0}«",l.name),children:[e.jsx("button",{type:"button",className:"og-band-fire","data-t":"danes-ogenj",onClick:()=>Q({f:l.id}),"aria-label":`${l.name}: ${q(l)}`,children:e.jsx(et,{ref:s,bare:!0,power:F.power,dead:F.dead,logs:pt(l,r),wait:M,label:q(l),children:e.jsxs("div",{className:"og-hud",children:[e.jsx("div",{className:"og-streak",children:b.n>0?e.jsxs(e.Fragment,{children:[e.jsx("b",{className:"og-n",children:b.n}),e.jsx("span",{children:b.label})]}):e.jsx("span",{className:"og-kick",children:b.label})}),e.jsxs("div",{className:"og-best",children:[e.jsx("span",{children:l.name}),e.jsxs("b",{children:[I(l),"/",K(l)]}),l.best>b.n&&e.jsx("small",{children:p("rekord {0}",l.best)})]})]})})}),e.jsxs("div",{className:"og-band-row",children:[e.jsx("p",{className:`og-band-st${C?" lit":""}${l.state==="tli"&&!C?" warn":""}`,children:q(l)}),m&&e.jsxs("button",{type:"button",className:"og-go","data-t":"danes-ogenj-vrzi",disabled:i,onClick:v,children:[e.jsx(mt,{width:18,height:18}),p("Vrzi poleno")]})]}),u&&e.jsx(At,{onPick:x=>void d(x),onClose:()=>w(!1)})]})}export{Wt as Ognjisce,Ft as pickFire};
