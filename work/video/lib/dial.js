// Everything drawn here depends only on time t (seconds), so every render is identical.
(() => {
const cv=document.getElementById('art'),g=cv.getContext('2d'),X=540,Y=650,BIG=1500,TAU=Math.PI*2;
const S=[{l:'#66503a',d:'#2e251b'},{l:'#dd8412',d:'#8a3b04'},{l:'#b8390f',d:'#620e02'},{l:'#ae946a',d:'#5d4a32'}];
const START=[1.5,4,6.5,9],HIT=2.0,SNAP=7.35;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),pr=(t,a,d)=>cl((t-a)/d),mix=(a,b,k)=>a+(b-a)*k;
const out=(k,n=4)=>1-Math.pow(1-k,n),inn=(k,n=3)=>Math.pow(k,n),io=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
const rad=a=>(a-90)*Math.PI/180,pt=(r,a)=>[X+r*Math.cos(rad(a)),Y+r*Math.sin(rad(a))];
let sd=11;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
const strokes=[...Array(90)].map(()=>({x:rnd()*1400-160,y:rnd()*2200-140,a:rnd()*360,l:60+rnd()*150,w:4+rnd()*8,v:.5+rnd()}));
// hand: 45 deg at the start of the year, one full turn to 405
const hand=t=>{if(t<START[0])return 45;const i=Math.min(3,Math.floor((t-1.5)/2.5));if(t>=11.5)return 405;return 45+i*90+90*out(cl((t-START[i])/2.3),5)};
function circle(r){g.beginPath();g.arc(X,Y,Math.max(0,r),0,TAU)}
function halves(i,a){ // light and dark paper halves, dark side always holds the words
  const s=S[i],from=(i===0||i===3)?a:a-180;
  g.fillStyle=s.l;g.fillRect(-60,-60,1200,2040);
  g.save();g.beginPath();g.arc(X,Y,2300,rad(from),rad(from+180));g.closePath();g.fillStyle=s.d;g.fill();g.clip();
  const n=rad(from+90),c=g.createLinearGradient(X,Y,X+150*Math.cos(n),Y+150*Math.sin(n));
  c.addColorStop(0,'rgba(0,0,0,.42)');c.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=c;g.fillRect(-60,-60,1200,2040);g.restore();
}
function ray(a,len,al=1){const[x1,y1]=pt(len,a),[x2,y2]=pt(len,a+180);g.save();g.globalAlpha=al;g.strokeStyle='#f7e6c6';g.lineWidth=6;g.shadowColor='rgba(255,214,150,.8)';g.shadowBlur=22;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.restore()}
function marks(t,a){const inn0=pr(t,.45,.9);for(let k=0;k<12;k++){const ang=60+k*30,show=out(cl(inn0*3-k/6));if(show<=0)continue;const on=a>=ang&&t>1.5,pop=on?1:0;
  const r1=316,r2=r1+(on?34:20)*show,p=pt(r1,ang),q=pt(r2,ang);g.strokeStyle=on?'#ffe9c2':'rgba(240,223,191,.38)';g.lineWidth=on?10:5;g.lineCap='round';g.beginPath();g.moveTo(...p);g.lineTo(...q);g.stroke()}}
function slabs(t){ // the pressure: two walls of heavy lines
  const k=t<HIT?inn(pr(t,1.45,HIT-1.45),2.5):1,strain=t>HIT?6*Math.sin((t-HIT)*46)*Math.exp(-(t-HIT)*3)+10*pr(t,HIT+.2,1.6):0;
  const e=mix(-40,142,k)+strain,push=pr(t,4,.4);const off=-260*inn(push,1.6);
  for(const m of [0,1]){g.save();if(m){g.translate(1080,0);g.scale(-1,1)}g.translate(off,0);
    g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=40;g.fillStyle='#0e0b09';g.fillRect(-300,-60,300+e,2040);g.shadowBlur=0;
    for(let j=0;j<9;j++){const gap=mix(34,15,k),x=e-8-j*gap;if(x<-10)break;g.fillStyle=j?`rgba(150,118,80,${.5-j*.05})`:'#d8b988';g.fillRect(x,-60,j?4:7,2040)}g.restore()}
}
function rings(t){for(let j=0;j<8;j++){const b=4.3125+j*.25,k=pr(t,b,.45);if(k<=0)continue;const r=(250+j*118+j*j*4)*mix(.82,1,out(k));circle(r);g.lineWidth=11;g.strokeStyle=`rgba(42,16,2,${.5*Math.min(1,k*3)*(1-j*.06)})`;g.stroke();
  const flash=Math.exp(-(t-b)*5);circle(r);g.lineWidth=4+8*flash;g.strokeStyle=`rgba(255,215,140,${.25+.7*flash})`;g.stroke()}}
function chaos(t){const k=io(pr(t,SNAP-.2,.42)),run=Math.max(0,t-SNAP);g.lineCap='round';
  for(const s of strokes){const a=s.a+(45-s.a)*k,d=run>0?(run*run*170+run*260)*s.v:0,wig=(1-k)*(t-6.5)*36*s.v,ar=rad(a);
    let x=s.x+Math.cos(ar)*wig+d*.707,y=s.y+Math.sin(ar)*wig-d*.707;x=((x+160)%1400+1400)%1400-160;y=((y+140)%2200+2200)%2200-140;
    const L=s.l*(1+1.5*k)*out(pr(t,6.55,.4)),inText=y>990&&y<1390&&x>150&&x<930;g.globalAlpha=(inText?.13:.5);g.strokeStyle='#ff9a5e';g.lineWidth=s.w;
    g.beginPath();g.moveTo(x-Math.cos(ar)*L/2,y-Math.sin(ar)*L/2);g.lineTo(x+Math.cos(ar)*L/2,y+Math.sin(ar)*L/2);g.stroke()}g.globalAlpha=1}
function season(i,t,a){halves(i,a);if(i===1)rings(t);if(i===2)chaos(t)}
function edge(r,c,w){circle(r);g.strokeStyle=c;g.lineWidth=w;g.stroke()}
let zero;function zeroBox(){ // where the 0 of 2027 sits on screen
  if(zero)return zero;const e=document.getElementById('y0'),y=document.getElementById('year');g.font='290px Gloock';const m=g.measureText('0');
  if(!e.offsetWidth)return{x:470,y:595,rx:60,ry:105};
  const base=y.offsetTop+e.offsetTop+(e.offsetHeight-(m.fontBoundingBoxAscent+m.fontBoundingBoxDescent))/2+m.fontBoundingBoxAscent;
  const w=m.actualBoundingBoxRight+m.actualBoundingBoxLeft,h=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;
  const z={x:y.offsetLeft+e.offsetLeft-m.actualBoundingBoxLeft+w/2,y:base-50-m.actualBoundingBoxAscent+h/2,rx:w/2,ry:h/2};if(document.fonts.check('290px Gloock'))zero=z;return z}
function finale(t){
  // the year closes: four seasons wipe in one after another
  const lead=45+360*io(pr(t,11.45,.75));
  for(let i=0;i<4;i++){const k=cl((lead-45-i*90)/90);if(k<=0)continue;g.beginPath();g.moveTo(X,Y);g.arc(X,Y,2300,rad(45+i*90),rad(45+i*90+90*k+.3));g.closePath();g.fillStyle=[S[0].l,S[1].l,S[2].l,'#c4ab84'][i];g.fill()}
  if(t<12.3){const[x,y]=pt(BIG,lead);g.strokeStyle='#f7e6c6';g.lineWidth=6;g.globalAlpha=1-pr(t,12.1,.2);g.beginPath();g.moveTo(X,Y);g.lineTo(x,y);g.stroke();g.globalAlpha=1}
  const R=425*out(pr(t,12.0,.5),4);if(R>0){g.save();g.shadowColor='rgba(0,0,0,.65)';g.shadowBlur=60;g.shadowOffsetY=18;circle(R);g.fillStyle='#14110f';g.fill();g.restore();edge(R,'#f0dfbf',5)}
  // the disc narrows into the 0
  const k=io(pr(t,12.12,.45)),fade=1-pr(t,12.54,.1);if(t>=12.05&&fade>0){const z=zeroBox();g.globalAlpha=fade*pr(t,12.05,.08);g.beginPath();g.ellipse(mix(X,z.x,k),mix(Y,z.y,k),mix(250,z.rx-15*k,k),mix(250,z.ry-6,k),0,0,TAU);g.lineWidth=mix(14,30,k);g.strokeStyle='#f4e4c4';g.stroke();g.globalAlpha=1}
}
window.drawDial=t=>{
  const a=hand(t);g.setTransform(1,0,0,1,0,0);g.fillStyle='#14110f';g.fillRect(0,0,1080,1920);
  let sx=0,sy=0;const jolt=(at,p)=>{if(t>=at){const e=Math.exp(-(t-at)*9)*p;sx+=e*Math.sin((t-at)*95);sy+=e*Math.cos((t-at)*80)}};jolt(HIT,20);jolt(6.62,16);jolt(SNAP+.2,7);
  document.getElementById('stage').style.transform=`translate(${sx*.7}px,${sy*.7}px)`;g.translate(sx,sy);
  if(t<12.3){
    const w=io(pr(t,.55,.8));if(w>0){g.save();circle(BIG*w);g.clip();season(0,t,a);g.restore()}
    if(t>=4){const r=mix(0,BIG,io(pr(t,4,.62)));g.save();circle(r);g.clip();season(1,t,a);g.restore();if(r<BIG)edge(r,'#ffd48a',14)}
    if(t>=6.5){const r=BIG*out(pr(t,6.5,.32),2);g.save();circle(r);g.clip();season(2,t,a);g.restore();if(r<BIG)edge(r,'#ffb08a',26)}
    if(t>=9){const k=io(pr(t,9,.7)),r=mix(1350,0,k);g.save();g.beginPath();g.rect(-60,-60,1200,2040);g.arc(X,Y,r,0,TAU,true);g.clip();season(3,t,a);g.restore();if(r>4)edge(r,'#fff1d6',10);
      const q=pr(t,9.6,.5);if(q>0){g.globalAlpha=q;edge(290,'#f7e6c6',5);g.globalAlpha=1}}
    if(t<11.5)ray(a,t<1?mix(430,BIG,io(pr(t,.2,.7))):BIG);if(t<11.5)marks(t,a);
    if(t>1.4&&t<4.45)slabs(t);
  }
  if(t>=11.5)finale(t);
  g.setTransform(1,0,0,1,0,0);const v=g.createRadialGradient(X,820,480,X,820,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=v;g.fillRect(0,0,1080,1920);
};
})();
