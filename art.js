/* Hudson's Learning HQ — graphics.
   Pictures are Microsoft's open-source "Fluent 3D" emoji (MIT license), loaded from a free image CDN.
   If an image can't load, the page quietly shows the device's own emoji instead.
   Clocks, coins, bills, shapes and measuring bars are drawn in code (SVG) so they stay exact. */
let _uid = 0;
const uid = () => "a" + (++_uid);

/* lighten (amt > 0) or darken (amt < 0) a hex color */
function shade(hex, amt){
  let c = hex.replace("#","");
  if(c.length===3) c = c.split("").map(x=>x+x).join("");
  const n = parseInt(c,16);
  const f = v => Math.round(amt<0 ? v*(1+amt) : v+(255-v)*amt);
  return "#"+[n>>16, (n>>8)&255, n&255].map(v=>f(v).toString(16).padStart(2,"0")).join("");
}
const lg = (id,c1,c2,horiz=false) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="${horiz?1:0}" y2="${horiz?0:1}"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>`;
const rg = (id,c1,c2,cx=.35,cy=.3) =>
  `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r=".8"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient>`;

const OUT = "#1d2a44";  /* outline color */

/* ---------- 3D pictures ---------- */
const E3D_SOURCES = [
  cp => `https://fluent-emoji.ciffelia.com/${cp}_3d.webp`,
  cp => `https://cdn.jsdelivr.net/gh/shuding/fluentui-emoji-unicode/assets/${cp}_3d.png`
];
const E3D_CACHE = (()=>{ try{ return JSON.parse(localStorage.getItem("hq_e3d")||"{}"); }catch(e){ return {}; } })();
const E3D_MISS = {};
function e3dUrls(e){
  const cps=[...e].map(c=>c.codePointAt(0).toString(16));
  const keys=[...new Set([cps.filter(c=>c!=="fe0f").join("-"), cps.join("-")])];
  const out=[]; for(const s of E3D_SOURCES) for(const k of keys) out.push(s(k));
  return out;
}
/* one 3D picture. size = pixels (optional; CSS can size it instead) */
function img3d(e, cls="", style=""){
  const m=String(style).match(/width:\s*(\d+)px/);
  if(m && !/height/.test(style)) style+=`;height:${m[1]}px`;
  if(m) style+=`;--s:${m[1]}px`;
  if(E3D_MISS[e]) return `<span class="e3d-fallback ${cls}" style="${style}">${e}</span>`;
  let urls=e3dUrls(e);
  if(E3D_CACHE[e]) urls=[E3D_CACHE[e], ...urls.filter(u=>u!==E3D_CACHE[e])];
  return `<img class="e3d ${cls}" src="${urls[0]}" data-u="${urls.slice(1).join("|")}" data-e="${e}" alt="" draggable="false" decoding="async" style="${style}" onload="e3dOk(this)" onerror="e3dFail(this)">`;
}
function e3dOk(el){
  const e=el.dataset.e;
  if(E3D_CACHE[e]!==el.src){ E3D_CACHE[e]=el.src; try{ localStorage.setItem("hq_e3d",JSON.stringify(E3D_CACHE)); }catch(_){} }
}
function e3dFail(el){
  const rest=(el.dataset.u||"").split("|").filter(Boolean);
  if(rest.length){ el.dataset.u=rest.slice(1).join("|"); el.src=rest[0]; return; }
  E3D_MISS[el.dataset.e]=true;
  const s=document.createElement("span");
  s.className=el.className.replace("e3d","e3d-fallback");
  s.style.cssText=el.style.cssText; s.textContent=el.dataset.e;
  el.replaceWith(s);
}

/* names used around the site -> which 3D picture */
const ART3D = { truck:"🛻", car:"🏎️", fish:"🐟", boat:"🚤", hero:"🦸", star:"⭐", trophy:"🏆", worm:"🪱", rock:"🪨",
  gift:"🎁", bread:"🍞", cookie:"🍪", church:"⛪", book:"📖", flag:"🏁", rod:"🎣", note:"🎵", cross:"✝️", tree:"🌳",
  sphere:"⚽", cube:"🧊", cone:"🍦", cylinder:"🥫", prism:"📦" };
const FISH_BY_COLOR = {"#f59f00":"🐠","#1971c2":"🐬","#7048e8":"🐡","#12b886":"🐠"};
function art(name, color, cls="", style=""){
  let e = ART3D[name] || name;
  if(name==="fish" && FISH_BY_COLOR[color]) e=FISH_BY_COLOR[color];
  return img3d(e, "art "+cls, style);
}
const icon = (name, color, cls="icon") => art(name, color, cls);
function artRow(name, n, color, crossed=0, size=54){
  let h="";
  for(let k=0;k<n;k++) h+=`<span class="pic ${k>=n-crossed?"x":""}">${art(name,color,"","width:"+size+"px")}</span>`;
  return `<div class="pics">${h}</div>`;
}

/* ---------- floating 3D banner art for each page ---------- */
const SCENES = {
  hub:     [["🛻",6,30,150,-6],["🏎️",28,58,120,4],["🦸",48,8,120,10],["🐟",66,50,110,-12],["🔬",84,20,110,6],["⭐",40,62,56,0],["📚",88,62,80,-4]],
  numbers: [["🏎️",8,40,150,-4],["🏁",80,14,120,8],["🔢",44,10,100,-6],["🏎️",58,58,110,6]],
  addsub:  [["🛻",6,30,160,-8],["💥",36,8,90,0],["➕",58,52,90,-10],["➖",76,16,80,10],["⭐",88,60,60,0]],
  time:    [["🎣",6,20,130,-8],["⏰",34,46,110,6],["🪙",56,10,80,-6],["🚤",70,48,130,4],["💵",88,14,80,10]],
  shapes:  [["🦸",8,14,140,-10],["🔺",40,50,90,8],["🟦",56,12,80,-6],["🟡",70,56,80,0],["📊",86,18,100,6]],
  phonics: [["🧠",8,24,130,-6],["🔤",36,50,100,8],["✏️",56,10,90,-10],["💬",74,48,100,4],["⭐",90,16,60,0]],
  stories: [["📚",6,26,140,-6],["🐟",34,52,100,8],["✝️",54,12,90,0],["🛻",70,48,120,-4],["🦸",88,16,100,10]],
  science: [["🔬",6,22,140,-6],["🌱",34,52,100,6],["🧲",54,10,90,-12],["☀️",72,46,110,0],["🐸",88,18,90,8]],
  report:  [["📊",10,20,120,-6],["⭐",50,40,80,0],["🏆",80,16,110,6]]
};
function scene(kind){
  return `<div class="hero-art">${(SCENES[kind]||SCENES.hub).map(([e,x,y,s,r],i)=>
    `<div class="float" style="left:calc(${x}% - ${Math.round(s*x/100)}px);top:calc(${y}% - ${Math.round(s*y/100)}px);--r:${r}deg;animation-delay:${((i*0.7)%3).toFixed(1)}s">${img3d(e,"","width:"+s+"px")}</div>`).join("")}</div>`;
}

/* ---------- coins, bills & measuring (drawn in code) ---------- */
/* ---------- coins & bills ---------- */
const COIN_INFO = {
  penny:  {v:1,  d:57, c1:"#f0b27a", c2:"#a0522d", rim:"#7a3e1d", ridged:false, word:"ONE CENT"},
  nickel: {v:5,  d:64, c1:"#f1f3f5", c2:"#8f979e", rim:"#5f666d", ridged:false, word:"FIVE CENTS"},
  dime:   {v:10, d:53, c1:"#f8f9fa", c2:"#9aa1a8", rim:"#5f666d", ridged:true,  word:"ONE DIME"},
  quarter:{v:25, d:74, c1:"#f8f9fa", c2:"#949ba3", rim:"#5f666d", ridged:true,  word:"QUARTER"}
};
function coinSVG(name, label=true){
  const k=COIN_INFO[name], i=uid();
  return `<svg class="coin-svg" viewBox="0 0 100 100" style="width:${k.d}px" aria-hidden="true">
    <defs>${rg(i,k.c1,k.c2)}</defs>
    <circle cx="50" cy="52" r="46" fill="#000" opacity=".15"/>
    <circle cx="50" cy="50" r="46" fill="url(#${i})" stroke="${k.rim}" stroke-width="3"/>
    ${k.ridged?`<circle cx="50" cy="50" r="43.5" fill="none" stroke="${k.rim}" stroke-width="3" stroke-dasharray="2 2.2" opacity=".6"/>`:""}
    <circle cx="50" cy="50" r="36" fill="none" stroke="${k.rim}" stroke-width="1.5" opacity=".5"/>
    ${label?`<text x="50" y="62" text-anchor="middle" font-size="32" font-weight="900" font-family="Arial,sans-serif" fill="${k.rim}">${k.v}¢</text>`
           :`<ellipse cx="50" cy="48" rx="16" ry="20" fill="${k.rim}" opacity=".25"/><text x="50" y="82" text-anchor="middle" font-size="8.5" font-weight="700" font-family="Arial,sans-serif" fill="${k.rim}">${k.word}</text>`}
    <ellipse cx="34" cy="28" rx="12" ry="6" fill="#fff" opacity=".45" transform="rotate(-30 34 28)"/>
  </svg>`;
}
function billSVG(v){
  return `<svg class="bill-svg" viewBox="0 0 160 70" aria-hidden="true">
    <rect x="2" y="2" width="156" height="66" rx="6" fill="#d3f9d8" stroke="#2b8a3e" stroke-width="3"/>
    <rect x="9" y="9" width="142" height="52" rx="4" fill="none" stroke="#2b8a3e" stroke-width="1.5" stroke-dasharray="3 2"/>
    <ellipse cx="80" cy="35" rx="20" ry="22" fill="#b2f2bb" stroke="#2b8a3e" stroke-width="2"/>
    <text x="80" y="44" text-anchor="middle" font-size="26" font-weight="900" font-family="Arial,sans-serif" fill="#2b8a3e">${v}</text>
    <text x="24" y="28" text-anchor="middle" font-size="16" font-weight="800" font-family="Arial,sans-serif" fill="#2b8a3e">$${v}</text>
    <text x="136" y="58" text-anchor="middle" font-size="16" font-weight="800" font-family="Arial,sans-serif" fill="#2b8a3e">$${v}</text>
  </svg>`;
}

/* ---------- things that stretch to an exact length (for measuring) ---------- */
function stretchy(kind, w, color="#1c7ed6"){
  const h=40;
  let body="";
  if(kind==="pencil") body=`<rect x="0" y="8" width="16" height="24" rx="4" fill="#f783ac" stroke="${OUT}" stroke-width="2.5"/>
     <rect x="14" y="8" width="8" height="24" fill="#adb5bd" stroke="${OUT}" stroke-width="2.5"/>
     <rect x="22" y="8" width="${w-50}" height="24" fill="${color}" stroke="${OUT}" stroke-width="2.5"/>
     <rect x="22" y="12" width="${w-50}" height="5" fill="#fff" opacity=".35"/>
     <polygon points="${w-28},8 ${w-2},20 ${w-28},32" fill="#f3c178" stroke="${OUT}" stroke-width="2.5" stroke-linejoin="round"/>
     <polygon points="${w-10},16 ${w-2},20 ${w-10},24" fill="${OUT}"/>`;
  if(kind==="rod") body=`<path d="M4 24 L${w-4} 18" stroke="#7a4a24" stroke-width="8" stroke-linecap="round"/>
     <path d="M4 24 L${w-4} 18" stroke="#b07840" stroke-width="3" stroke-linecap="round"/>
     <circle cx="26" cy="30" r="9" fill="#adb5bd" stroke="${OUT}" stroke-width="2.5"/>
     <rect x="0" y="16" width="20" height="14" rx="5" fill="${OUT}"/>`;
  if(kind==="worm"){ let d=`M8 20`; for(let x=8;x<w-8;x+=24) d+=` q 6 ${(x/24)%2?10:-10} 12 0 q 6 ${(x/24)%2?-10:10} 12 0`;
     body=`<clipPath id="wc${w}"><rect x="0" y="0" width="${w}" height="${h}"/></clipPath><g clip-path="url(#wc${w})">
       <path d="${d}" fill="none" stroke="#a61e4d" stroke-width="16" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#f783ac" stroke-width="10" stroke-linecap="round"/></g>
       <circle cx="${w-10}" cy="17" r="2.5" fill="${OUT}"/>`; }
  if(kind==="track") body=`<rect x="0" y="6" width="${w}" height="28" rx="6" fill="#495057" stroke="${OUT}" stroke-width="2.5"/>
     <path d="M8 20 L${w-8} 20" stroke="#ffd43b" stroke-width="3" stroke-dasharray="10 8"/>`;
  if(kind==="snake") body=`<rect x="0" y="10" width="${w-14}" height="20" rx="10" fill="${color}" stroke="${OUT}" stroke-width="2.5"/>
     <path d="M10 20 L${w-24} 20" stroke="${shade(color,-.35)}" stroke-width="6" stroke-dasharray="4 10" stroke-linecap="round"/>
     <ellipse cx="${w-16}" cy="20" rx="15" ry="13" fill="${color}" stroke="${OUT}" stroke-width="2.5"/>
     <circle cx="${w-12}" cy="15" r="2.6" fill="${OUT}"/><path d="M${w-2} 22 l6 0 m-2 0 l3 -3 m-3 3 l3 3" stroke="#e03131" stroke-width="2"/>`;
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="overflow:visible" aria-hidden="true">${body}</svg>`;
}

