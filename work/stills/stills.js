// Renders the look-direction stills. Run: node work/stills/stills.js
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const R=path.join(__dirname,'../..'),out=path.join(R,'drafts/stills');fs.mkdirSync(out,{recursive:true});
const b64=f=>fs.readFileSync(path.join(R,'work/fonts',f)).toString('base64');
const css=`@font-face{font-family:G;src:url(data:font/woff2;base64,${b64('gloock-latin-400-normal.woff2')})}
@font-face{font-family:B;src:url(data:font/woff2;base64,${b64('libre-baskerville-latin-400-normal.woff2')})}
@font-face{font-family:B;font-style:italic;src:url(data:font/woff2;base64,${b64('libre-baskerville-latin-400-italic.woff2')})}
body{margin:0;background:#12100e}svg{display:block}`;
const C={cream:'#ecd8b4',gold:'#e38206',s:[['#66503a','#2e251b'],['#dd8412','#8a3b04'],['#b8390f','#620e02'],['#c4ab84','#766043']]};
const P=(cx,cy,r,a)=>{const t=a*Math.PI/180;return[cx+r*Math.sin(t),cy-r*Math.cos(t)]};
const half=(cx,cy,r,a)=>{const p=P(cx,cy,r,a),q=P(cx,cy,r,a+180);return`M${p}A${r} ${r} 0 0 1 ${q}Z`};
const arc=(cx,cy,r,a,b)=>`M${P(cx,cy,r,a)}A${r} ${r} 0 0 1 ${P(cx,cy,r,b)}`;
const wedge=(cx,cy,r,a)=>`M${cx} ${cy}L${P(cx,cy,r,a)}A${r} ${r} 0 0 1 ${P(cx,cy,r,a+90)}Z`;
const T=(x,y,s,t,o='')=>{const sp=+(o.match(/letter-spacing="([\d.]+)"/)||[0,0])[1];return`<text x="${x+sp/2}" y="${y}" font-size="${s}" text-anchor="middle" fill="${C.cream}" font-family="B" ${o}>${t}</text>`};
const ticks=(cx,cy,r,lit,len=26,season)=>[...Array(12)].map((_,i)=>{const a=45+i*30+15,on=i<lit;return`<path d="M${P(cx,cy,r,a)}L${P(cx,cy,r+len,a)}" stroke="${on?(season?C.s[i/3|0][0]:C.gold):'#5b4e3d'}" stroke-width="${on?8:4}" stroke-linecap="round"/>`}).join('');
const defs=`<defs><filter id="paper" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".55 .8" numOctaves="3" seed="7"/><feColorMatrix values="0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 .9 .9 0 0 -.62"/></filter>
<filter id="grain" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="2" seed="3"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="1"/></feComponentTransfer></filter>
<filter id="sh" x="-.3" y="-.3" width="1.6" height="1.6"><feDropShadow dx="0" dy="14" stdDeviation="16" flood-opacity=".6"/></filter>
<filter id="b1"><feGaussianBlur stdDeviation="8"/></filter><filter id="b2" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="55"/></filter>
<radialGradient id="vig" cx=".5" cy=".43" r=".8"><stop offset=".45" stop-opacity="0"/><stop offset="1" stop-opacity=".6"/></radialGradient>
<linearGradient id="two" x1="0" y1="0" x2="1" y2="1"><stop offset=".5" stop-color="#f1dfbd"/><stop offset=".5" stop-color="${C.gold}"/></linearGradient></defs>`;
const tex=`<rect width="1080" height="1920" filter="url(#grain)" style="mix-blend-mode:overlay" opacity=".38"/><rect width="1080" height="1920" fill="url(#vig)"/>`;
const words=(y)=>T(540,y,84,'GROW','letter-spacing="8"')+T(540,y+58,32,'APR — JUN','letter-spacing="9"')+`<rect x="500" y="${y+84}" width="80" height="5" fill="${C.gold}"/>`+T(540,y+140,37,'Let consistency show.','font-style="italic"');
// "2027" with the 0 as its own glyph, so the disc can become it
const year=(y,s)=>`<text x="540" y="${y}" font-family="G" font-size="${s}" text-anchor="middle" fill="${C.cream}" filter="url(#sh)">2<tspan fill="url(#two)">0</tspan>27</text>`;
const lock=(y,s)=>T(540,y-s*.92,30,'ABANG KAMAL','letter-spacing="13"')+year(y,s)+T(540,y+66,32,'THE FOUR SEASONS','letter-spacing="9"');
const tag=y=>T(540,y,44,'Less perfection.','font-style="italic"')+T(540,y+62,44,'More execution.','font-style="italic"')+T(540,y+122,25,'MMXXVII','letter-spacing="12"');
const A=207; // hand position: early June
const [L2,D2]=C.s[1];
const F={
paper_grow(){const x=540,y=730,r=270;return`<rect width="1080" height="1920" fill="#14110f"/>${ticks(x,y,r+48,5)}
<g filter="url(#sh)"><circle cx="${x}" cy="${y}" r="${r}" fill="${L2}"/><path d="${half(x,y,r,A-180)}" fill="${D2}"/></g>
${[.42,.57,.72,.87].map(k=>`<circle cx="${x}" cy="${y}" r="${r*k}" fill="none" stroke="#3d1a02" stroke-opacity=".55" stroke-width="5"/><circle cx="${x}" cy="${y+3}" r="${r*k}" fill="none" stroke="#ffc873" stroke-opacity=".45" stroke-width="2"/>`).join('')}
<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#f0b765" stroke-width="4"/><path d="M${P(x,y,r,A-180)}L${P(x,y,r+34,A)}" stroke="${C.cream}" stroke-width="5"/>
<text x="${x}" y="${y+62}" font-family="B" font-size="172" text-anchor="middle" fill="${C.cream}" filter="url(#sh)">II</text>${words(1165)}${tex}`},
paper_end(){const x=540,y=810,r=392;return`<rect width="1080" height="1920" fill="#14110f"/>${[0,1,2,3].map(i=>`<path d="${arc(x,y,r,45+i*90+2,135+i*90-2)}" fill="none" stroke="${C.s[i][0]}" stroke-width="14"/>`).join('')}${ticks(x,y,r+24,12,20,1)}${lock(850,290)}${tag(1305)}${tex}`},
eclipse_grow(){const x=540,y=730,r=250;return`<rect width="1080" height="1920" fill="#070605"/><circle cx="${x}" cy="${y}" r="${r+70}" fill="${L2}" opacity=".75" filter="url(#b2)"/><path d="${half(x,y,r+60,A)}" fill="#ffb347" opacity=".75" filter="url(#b2)"/>
${[1.22,1.4,1.6,1.84].map((k,i)=>`<circle cx="${x}" cy="${y}" r="${r*k}" fill="none" stroke="#ffb95a" stroke-opacity="${.75-i*.16}" stroke-width="${4-i*.6}"/>`).join('')}
<circle cx="${x}" cy="${y}" r="${r}" fill="#0b0806"/><path d="${half(x,y,r,A)}" fill="${D2}" opacity=".42"/><path d="${arc(x,y,r,A,A+179)}" fill="none" stroke="#ffd48a" stroke-width="14" filter="url(#b1)"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#ffd9a0" stroke-width="4"/>
<path d="M${P(x,y,r,A-180)}L${P(x,y,r*1.62,A)}" stroke="#ffcf85" stroke-width="16" filter="url(#b1)"/><path d="M${P(x,y,r,A-180)}L${P(x,y,r*1.62,A)}" stroke="#fff3da" stroke-width="4"/>
<text x="${x}" y="${y+60}" font-family="B" font-size="168" text-anchor="middle" fill="#fff0d2">II</text>${words(1190)}${tex}`},
eclipse_end(){const x=540,y=810,r=392;return`<rect width="1080" height="1920" fill="#070605"/>${[0,1,2,3].map(i=>`<path d="${arc(x,y,r,45+i*90,135+i*90)}" fill="none" stroke="${C.s[i][0]}" stroke-width="60" filter="url(#b2)" opacity=".9"/><path d="${arc(x,y,r,45+i*90,135+i*90)}" fill="none" stroke="${['#a98a66','#ffb14a','#ff6a35','#f6e3bf'][i]}" stroke-width="5"/>`).join('')}${lock(850,290)}${tag(1305)}${tex}`},
bold_grow(){const x=540,y=700,r=2200;return`<rect width="1080" height="1920" fill="${L2}"/><path d="${half(x,y,r,A-180)}" fill="${D2}"/>
${[330,430,540,660,790,930,1080].map((k,i)=>`<circle cx="${x}" cy="${y}" r="${k}" fill="none" stroke="#2a1002" stroke-opacity="${.5-i*.045}" stroke-width="10"/>`).join('')}
<path d="M${P(x,y,r,A-180)}L${P(x,y,r,A)}" stroke="${C.cream}" stroke-width="6"/>
<text x="${x}" y="${y+40}" font-family="B" font-size="470" text-anchor="middle" fill="${C.cream}" filter="url(#sh)">II</text>
<g filter="url(#sh)">${T(600,1190,128,'GROW','letter-spacing="8"')}${T(600,1268,40,'APR — JUN','letter-spacing="10"')}${T(600,1355,46,'Let consistency show.','font-style="italic"')}</g>${tex}`},
bold_end(){const x=540,y=820;return`${[0,1,2,3].map(i=>`<path d="${wedge(x,y,2300,45+i*90)}" fill="${C.s[i][i==3?1:0]}"/>`).join('')}<circle cx="${x}" cy="${y}" r="410" fill="#14110f" filter="url(#sh)"/><circle cx="${x}" cy="${y}" r="410" fill="none" stroke="${C.cream}" stroke-width="4"/>${lock(810,290)}${T(540,970,38,'Less perfection.','font-style="italic"')}${T(540,1024,38,'More execution.','font-style="italic"')}${T(540,1130,25,'MMXXVII','letter-spacing="12"')}${tex}`}
};
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});
for(const k in F){await p.setContent(`<style>${css}</style><svg width="1080" height="1920" viewBox="0 0 1080 1920">${defs}${F[k]()}</svg>`);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(250);await p.screenshot({path:`${out}/${k}.png`})}
await b.close()})();
