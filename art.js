/* Hudson's Learning HQ — hand-drawn vector art.
   Everything here is SVG, so it stays sharp at any size on any screen. */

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

/* ---------- the drawings: each returns [viewBox, svg body] ---------- */
const ART = {

  truck(c="#e8443a"){
    const i=uid();
    const tire=(x,y)=>`<g><circle cx="${x}" cy="${y}" r="32" fill="#25272d"/>
      <circle cx="${x}" cy="${y}" r="28" fill="none" stroke="#3d4048" stroke-width="8" stroke-dasharray="7 6"/>
      <circle cx="${x}" cy="${y}" r="15" fill="url(#${i}r)" stroke="#6b7280" stroke-width="2"/>
      <circle cx="${x}" cy="${y}" r="5" fill="#4b5563"/></g>`;
    return ["0 0 220 152", `<defs>${lg(i+"b",shade(c,.3),shade(c,-.25))}${lg(i+"w","#e3f6ff","#79c6ec")}${rg(i+"r","#f8f9fa","#9aa1a9")}</defs>
      <ellipse cx="112" cy="146" rx="98" ry="6" fill="#000" opacity=".15"/>
      <rect x="56" y="72" width="12" height="34" rx="3" fill="#4b5563"/><rect x="160" y="72" width="12" height="34" rx="3" fill="#4b5563"/>
      <polyline points="54,76 70,82 54,88 70,94 54,100" fill="none" stroke="#ffd43b" stroke-width="4"/>
      <polyline points="158,76 174,82 158,88 174,94 158,100" fill="none" stroke="#ffd43b" stroke-width="4"/>
      <path d="M28 80 L32 56 Q34 50 42 50 L92 50 L104 24 Q107 18 114 18 L150 18 Q158 18 162 26 L172 50 L196 54 Q206 56 206 66 L206 82 Q206 88 198 88 L36 88 Q28 88 28 80 Z" fill="url(#${i}b)" stroke="${shade(c,-.5)}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M110 26 L148 26 Q153 26 155 31 L163 50 L102 50 Z" fill="url(#${i}w)" stroke="${shade(c,-.5)}" stroke-width="2.5"/>
      <path d="M116 30 L124 30 L114 46 L108 46 Z" fill="#fff" opacity=".7"/>
      <rect x="34" y="64" width="166" height="7" rx="3" fill="#fff" opacity=".85"/>
      <rect x="38" y="44" width="54" height="6" rx="3" fill="${shade(c,-.35)}"/>
      <circle cx="200" cy="62" r="5" fill="#ffe066" stroke="${shade(c,-.5)}" stroke-width="1.5"/>
      <rect x="130" y="56" width="12" height="3" rx="1.5" fill="${shade(c,-.5)}"/>
      ${tire(62,112)}${tire(168,112)}`];
  },

  car(c="#1c7ed6"){
    const i=uid();
    const wheel=x=>`<circle cx="${x}" cy="78" r="18" fill="#25272d"/><circle cx="${x}" cy="78" r="9" fill="url(#${i}r)"/><circle cx="${x}" cy="78" r="3" fill="#4b5563"/>`;
    return ["0 0 220 100", `<defs>${lg(i+"b",shade(c,.3),shade(c,-.3))}${lg(i+"w","#e3f6ff","#79c6ec")}${rg(i+"r","#f8f9fa","#9aa1a9")}</defs>
      <ellipse cx="112" cy="95" rx="100" ry="5" fill="#000" opacity=".15"/>
      <rect x="22" y="34" width="8" height="18" fill="${shade(c,-.5)}"/>
      <rect x="10" y="26" width="36" height="10" rx="4" fill="${shade(c,-.35)}" stroke="${shade(c,-.55)}" stroke-width="2"/>
      <path d="M14 70 Q14 52 34 50 L70 46 L96 30 Q102 26 112 26 L140 26 Q150 26 158 34 L170 46 L198 52 Q210 55 210 66 L210 72 Q210 78 202 78 L22 78 Q14 78 14 70 Z" fill="url(#${i}b)" stroke="${shade(c,-.55)}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M104 34 L138 34 Q146 34 152 40 L160 48 L98 48 Z" fill="url(#${i}w)" stroke="${shade(c,-.55)}" stroke-width="2"/>
      <path d="M20 62 L206 62" stroke="#fff" stroke-width="5" opacity=".85"/>
      <circle cx="80" cy="60" r="12" fill="#fff" stroke="${shade(c,-.55)}" stroke-width="2"/>
      <text x="80" y="65.5" text-anchor="middle" font-size="15" font-weight="900" font-family="Arial Black,Arial,sans-serif" fill="${shade(c,-.3)}">H</text>
      <circle cx="204" cy="60" r="3.5" fill="#ffe066"/>
      ${wheel(56)}${wheel(172)}`];
  },

  fish(c="#3fa34d"){
    const i=uid();
    return ["0 0 220 120", `<defs>${lg(i+"b",shade(c,-.1),shade(c,.6))}</defs>
      <path d="M150 60 L206 20 Q194 60 206 100 Z" fill="${shade(c,-.15)}" stroke="${shade(c,-.5)}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M68 30 Q96 0 132 30 Z" fill="${shade(c,-.2)}" stroke="${shade(c,-.5)}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M82 94 Q96 116 114 95 Z" fill="${shade(c,-.2)}" stroke="${shade(c,-.5)}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M18 62 Q48 18 108 22 Q152 26 164 60 Q152 96 108 98 Q48 102 18 62 Z" fill="url(#${i}b)" stroke="${shade(c,-.5)}" stroke-width="3.5"/>
      <path d="M62 58 Q110 48 156 60" fill="none" stroke="${shade(c,-.45)}" stroke-width="7" stroke-dasharray="12 9" stroke-linecap="round" opacity=".55"/>
      <path d="M58 38 Q46 62 58 86" fill="none" stroke="${shade(c,-.5)}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="40" cy="54" r="9" fill="#fff" stroke="${shade(c,-.5)}" stroke-width="2"/><circle cx="42" cy="54" r="5" fill="${OUT}"/><circle cx="43.5" cy="52" r="1.8" fill="#fff"/>
      <path d="M19 65 Q26 69 32 64" fill="none" stroke="${shade(c,-.5)}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M74 32 Q100 26 128 34" fill="none" stroke="#fff" stroke-width="4" opacity=".45" stroke-linecap="round"/>`];
  },

  boat(c="#f76707"){
    const i=uid();
    return ["0 0 220 140", `<defs>${lg(i+"b",shade(c,.25),shade(c,-.3))}${lg(i+"s","#4dabf7","#1864ab")}</defs>
      <line x1="150" y1="78" x2="208" y2="12" stroke="#7c4a1e" stroke-width="4" stroke-linecap="round"/>
      <path d="M208 12 Q214 60 204 112" fill="none" stroke="#adb5bd" stroke-width="1.5"/>
      <rect x="6" y="72" width="18" height="30" rx="4" fill="#343a40"/>
      <rect x="70" y="44" width="72" height="36" rx="7" fill="#fff" stroke="${OUT}" stroke-width="3"/>
      <rect x="80" y="51" width="22" height="16" rx="3" fill="#a5d8ff" stroke="${OUT}" stroke-width="2"/><rect x="110" y="51" width="22" height="16" rx="3" fill="#a5d8ff" stroke="${OUT}" stroke-width="2"/>
      <path d="M20 78 L200 78 Q194 104 174 110 L52 110 Q30 104 20 78 Z" fill="url(#${i}b)" stroke="${shade(c,-.5)}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M26 88 L196 88" stroke="#fff" stroke-width="5" opacity=".9"/>
      <path d="M0 112 Q14 104 28 112 T56 112 T84 112 T112 112 T140 112 T168 112 T196 112 T224 112 L224 140 L0 140 Z" fill="url(#${i}s)"/>
      <path d="M8 122 Q20 117 32 122 M70 126 Q82 121 94 126 M140 122 Q152 117 164 122" stroke="#d0ebff" stroke-width="3" fill="none" stroke-linecap="round"/>`];
  },

  hero(c="#e03131"){
    const i=uid();
    return ["0 0 140 180", `<defs>${lg(i+"b",shade(c,.25),shade(c,-.2))}</defs>
      <path d="M40 60 Q18 120 22 170 L118 170 Q122 120 100 60 Z" fill="${shade(c,-.3)}" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>
      <rect x="51" y="118" width="16" height="44" rx="7" fill="url(#${i}b)" stroke="${OUT}" stroke-width="3"/>
      <rect x="73" y="118" width="16" height="44" rx="7" fill="url(#${i}b)" stroke="${OUT}" stroke-width="3"/>
      <rect x="48" y="150" width="21" height="18" rx="6" fill="${OUT}"/><rect x="71" y="150" width="21" height="18" rx="6" fill="${OUT}"/>
      <path d="M46 70 Q28 88 44 106" fill="none" stroke="${OUT}" stroke-width="17" stroke-linecap="round"/>
      <path d="M94 70 Q112 88 96 106" fill="none" stroke="${OUT}" stroke-width="17" stroke-linecap="round"/>
      <path d="M46 70 Q28 88 44 106" fill="none" stroke="${c}" stroke-width="11" stroke-linecap="round"/>
      <path d="M94 70 Q112 88 96 106" fill="none" stroke="${c}" stroke-width="11" stroke-linecap="round"/>
      <circle cx="44" cy="106" r="8" fill="#fff" stroke="${OUT}" stroke-width="3"/><circle cx="96" cy="106" r="8" fill="#fff" stroke="${OUT}" stroke-width="3"/>
      <path d="M44 66 Q70 56 96 66 L92 124 L48 124 Z" fill="url(#${i}b)" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>
      <rect x="47" y="108" width="46" height="9" rx="3" fill="#ffc83d" stroke="${OUT}" stroke-width="2"/>
      <circle cx="70" cy="88" r="15" fill="#fff" stroke="${OUT}" stroke-width="2.5"/>
      <polygon points="73,76 62,91 70,91 66,101 79,85 71,85 76,76" fill="#ffc83d" stroke="${OUT}" stroke-width="1.5" stroke-linejoin="round"/>
      <circle cx="70" cy="40" r="25" fill="#f6c9a0" stroke="${OUT}" stroke-width="3"/>
      <path d="M45 38 Q46 12 72 13 Q96 14 96 38 Q86 26 72 28 Q58 26 45 38 Z" fill="#7a4a24" stroke="${OUT}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M46 37 Q70 30 94 37 L94 48 Q82 44 70 47 Q58 44 46 48 Z" fill="${shade(c,-.45)}" stroke="${OUT}" stroke-width="2"/>
      <ellipse cx="60" cy="42" rx="5" ry="3.6" fill="#fff"/><ellipse cx="80" cy="42" rx="5" ry="3.6" fill="#fff"/>
      <circle cx="61" cy="42" r="2" fill="${OUT}"/><circle cx="81" cy="42" r="2" fill="${OUT}"/>
      <path d="M61 54 Q70 61 79 54" fill="none" stroke="${OUT}" stroke-width="3" stroke-linecap="round"/>`];
  },

  star(c="#ffc83d"){
    const i=uid(); let pts="";
    for(let k=0;k<10;k++){ const r=k%2?21:46, a=Math.PI/5*k-Math.PI/2; pts+=`${(50+r*Math.cos(a)).toFixed(1)},${(53+r*Math.sin(a)).toFixed(1)} `; }
    return ["0 0 100 100", `<defs>${lg(i,shade(c,.45),shade(c,-.15))}</defs>
      <polygon points="${pts}" fill="url(#${i})" stroke="${shade(c,-.45)}" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="40" cy="38" rx="9" ry="5" fill="#fff" opacity=".6" transform="rotate(-30 40 38)"/>`];
  },

  trophy(){
    const i=uid();
    return ["0 0 100 120", `<defs>${lg(i,"#ffe8a3","#f2a900")}</defs>
      <path d="M27 20 Q6 22 11 40 Q16 54 32 54" fill="none" stroke="#e8a200" stroke-width="7" stroke-linecap="round"/>
      <path d="M73 20 Q94 22 89 40 Q84 54 68 54" fill="none" stroke="#e8a200" stroke-width="7" stroke-linecap="round"/>
      <path d="M24 10 L76 10 L73 50 Q69 72 50 74 Q31 72 27 50 Z" fill="url(#${i})" stroke="#b77900" stroke-width="3" stroke-linejoin="round"/>
      <rect x="43" y="73" width="14" height="16" fill="#e8a200" stroke="#b77900" stroke-width="2"/>
      <rect x="28" y="88" width="44" height="11" rx="3" fill="url(#${i})" stroke="#b77900" stroke-width="2.5"/>
      <rect x="22" y="99" width="56" height="15" rx="4" fill="#7a4a24" stroke="${OUT}" stroke-width="2.5"/>
      <path d="M34 18 Q33 42 42 58" fill="none" stroke="#fff" stroke-width="5" opacity=".55" stroke-linecap="round"/>
      <polygon points="50,24 54,34 64,34 56,40 59,50 50,44 41,50 44,40 36,34 46,34" fill="#fff" opacity=".85"/>`];
  },

  worm(c="#f783ac"){
    return ["0 0 130 64", `<path d="M10 44 Q26 14 42 36 T74 36 T108 30" fill="none" stroke="${shade(c,-.45)}" stroke-width="19" stroke-linecap="round"/>
      <path d="M10 44 Q26 14 42 36 T74 36 T108 30" fill="none" stroke="${c}" stroke-width="13" stroke-linecap="round"/>
      <path d="M30 26 l3 7 M50 42 l-2 7 M66 30 l2 7 M84 38 l-1 7" stroke="${shade(c,-.3)}" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="108" cy="27" r="3.4" fill="#fff"/><circle cx="109" cy="27" r="1.8" fill="${OUT}"/>`];
  },

  rock(){
    const i=uid();
    return ["0 0 100 70", `<defs>${lg(i,"#ced4da","#6c757d")}</defs>
      <path d="M10 56 Q4 34 22 22 Q38 6 62 12 Q90 16 94 42 Q96 62 70 64 L24 64 Q12 64 10 56 Z" fill="url(#${i})" stroke="#495057" stroke-width="3"/>
      <path d="M28 26 Q40 16 54 20" stroke="#fff" stroke-width="4" fill="none" opacity=".6" stroke-linecap="round"/>
      <circle cx="62" cy="42" r="3" fill="#868e96"/><circle cx="40" cy="48" r="2" fill="#868e96"/>`];
  },

  gift(c="#7048e8"){
    const i=uid();
    return ["0 0 100 100", `<defs>${lg(i,shade(c,.25),shade(c,-.2))}</defs>
      <path d="M50 30 Q30 4 24 22 Q22 32 50 30 Q78 32 76 22 Q70 4 50 30 Z" fill="#ffc83d" stroke="${OUT}" stroke-width="2.5"/>
      <rect x="12" y="30" width="76" height="18" rx="4" fill="url(#${i})" stroke="${OUT}" stroke-width="3"/>
      <rect x="18" y="48" width="64" height="44" rx="4" fill="url(#${i})" stroke="${OUT}" stroke-width="3"/>
      <rect x="44" y="30" width="12" height="62" fill="#ffc83d" stroke="${OUT}" stroke-width="2.5"/>`];
  },

  bread(){
    const i=uid();
    return ["0 0 110 70", `<defs>${lg(i,"#f3c178","#b9752c")}</defs>
      <path d="M10 48 Q8 16 40 12 Q55 8 70 12 Q102 16 100 48 Q100 62 86 62 L24 62 Q10 62 10 48 Z" fill="url(#${i})" stroke="#7a4a1e" stroke-width="3"/>
      <path d="M34 22 Q38 32 34 42 M54 18 Q58 30 54 42 M74 22 Q78 32 74 42" stroke="#8a5522" stroke-width="3" fill="none" stroke-linecap="round"/>`];
  },

  cookie(){
    return ["0 0 100 100", `<circle cx="50" cy="50" r="42" fill="#e0a96d" stroke="#8a5522" stroke-width="3"/>
      <circle cx="50" cy="50" r="34" fill="#eab676"/>
      <circle cx="36" cy="36" r="6" fill="#5c3416"/><circle cx="62" cy="32" r="5" fill="#5c3416"/><circle cx="58" cy="58" r="7" fill="#5c3416"/><circle cx="34" cy="62" r="5" fill="#5c3416"/><circle cx="70" cy="48" r="4" fill="#5c3416"/>`];
  },

  church(){
    return ["0 0 120 140", `<rect x="57" y="4" width="6" height="26" fill="#f2a900"/><rect x="49" y="11" width="22" height="6" fill="#f2a900"/>
      <polygon points="60,26 42,52 78,52" fill="#c92a2a" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>
      <rect x="45" y="52" width="30" height="30" fill="#fff" stroke="${OUT}" stroke-width="3"/>
      <circle cx="60" cy="66" r="7" fill="#74c0fc" stroke="${OUT}" stroke-width="2"/>
      <polygon points="14,82 60,58 106,82" fill="#c92a2a" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>
      <rect x="20" y="82" width="80" height="52" fill="#fff" stroke="${OUT}" stroke-width="3"/>
      <path d="M50 134 L50 108 Q60 96 70 108 L70 134 Z" fill="#8a5522" stroke="${OUT}" stroke-width="3"/>
      <rect x="28" y="94" width="13" height="18" rx="6" fill="#74c0fc" stroke="${OUT}" stroke-width="2"/>
      <rect x="79" y="94" width="13" height="18" rx="6" fill="#74c0fc" stroke="${OUT}" stroke-width="2"/>`];
  },

  book(c="#1c7ed6"){
    return ["0 0 140 100", `<path d="M70 20 Q40 6 8 14 L8 86 Q40 78 70 92 Q100 78 132 86 L132 14 Q100 6 70 20 Z" fill="${c}" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M70 22 Q42 10 14 16 L14 80 Q42 74 70 86 Z" fill="#fff" stroke="${OUT}" stroke-width="2.5"/>
      <path d="M70 22 Q98 10 126 16 L126 80 Q98 74 70 86 Z" fill="#fff8e7" stroke="${OUT}" stroke-width="2.5"/>
      <path d="M24 30 Q44 26 60 32 M24 42 Q44 38 60 44 M24 54 Q44 50 60 56 M80 32 Q96 26 116 30 M80 44 Q96 38 116 42 M80 56 Q96 50 116 54" stroke="#adb5bd" stroke-width="3" fill="none" stroke-linecap="round"/>`];
  },

  flag(){
    let sq="";
    for(let r=0;r<4;r++) for(let k=0;k<5;k++) if((r+k)%2===0) sq+=`<rect x="${20+k*14}" y="${10+r*12}" width="14" height="12" fill="${OUT}"/>`;
    return ["0 0 100 120", `<rect x="14" y="6" width="6" height="110" rx="3" fill="#868e96" stroke="${OUT}" stroke-width="2"/>
      <rect x="20" y="10" width="70" height="48" fill="#fff" stroke="${OUT}" stroke-width="3"/>${sq}`];
  },

  rod(){
    return ["0 0 120 120", `<path d="M10 110 L96 14" stroke="#7a4a24" stroke-width="7" stroke-linecap="round"/>
      <circle cx="28" cy="92" r="11" fill="#adb5bd" stroke="${OUT}" stroke-width="3"/><circle cx="28" cy="92" r="4" fill="${OUT}"/>
      <path d="M96 14 Q112 50 104 84" fill="none" stroke="#495057" stroke-width="1.8"/>
      <circle cx="104" cy="90" r="9" fill="#fff" stroke="${OUT}" stroke-width="2.5"/>
      <path d="M95 90 A9 9 0 0 1 113 90 Z" fill="#e03131" stroke="${OUT}" stroke-width="2.5"/>`];
  },

  note(){
    return ["0 0 100 110", `<path d="M38 82 L38 20 L86 10 L86 70" fill="none" stroke="${OUT}" stroke-width="8" stroke-linejoin="round"/>
      <path d="M38 20 L86 10 L86 26 L38 36 Z" fill="${OUT}"/>
      <ellipse cx="26" cy="84" rx="15" ry="12" fill="#7048e8" stroke="${OUT}" stroke-width="3" transform="rotate(-20 26 84)"/>
      <ellipse cx="74" cy="72" rx="15" ry="12" fill="#7048e8" stroke="${OUT}" stroke-width="3" transform="rotate(-20 74 72)"/>`];
  },

  cross(){
    const i=uid();
    return ["0 0 100 120", `<defs>${rg(i,"#fff3bf","#fff3bf00",.5,.4)}</defs>
      <circle cx="50" cy="46" r="46" fill="url(#${i})"/>
      <rect x="42" y="10" width="16" height="104" rx="3" fill="#a0652e" stroke="${OUT}" stroke-width="3"/>
      <rect x="18" y="32" width="64" height="16" rx="3" fill="#a0652e" stroke="${OUT}" stroke-width="3"/>
      <path d="M47 16 L47 108 M24 37 L76 37" stroke="#c98a4b" stroke-width="3" stroke-linecap="round"/>`];
  },

  tree(){
    return ["0 0 100 130", `<rect x="42" y="80" width="16" height="44" rx="4" fill="#8a5522" stroke="${OUT}" stroke-width="3"/>
      <circle cx="50" cy="48" r="34" fill="#40c057" stroke="${OUT}" stroke-width="3"/>
      <circle cx="28" cy="66" r="20" fill="#37b24d" stroke="${OUT}" stroke-width="3"/><circle cx="72" cy="66" r="20" fill="#37b24d" stroke="${OUT}" stroke-width="3"/>
      <circle cx="40" cy="34" r="8" fill="#8ce99a" opacity=".7"/>`];
  },

  /* ---- 3D solids ---- */
  sphere(c="#f76707"){ const i=uid(); return ["0 0 100 100", `<defs>${rg(i,shade(c,.6),shade(c,-.35))}</defs>
    <ellipse cx="50" cy="94" rx="30" ry="5" fill="#000" opacity=".15"/><circle cx="50" cy="48" r="40" fill="url(#${i})" stroke="${OUT}" stroke-width="3"/>`]; },
  cube(c="#e03131"){ return ["0 0 100 100", `<ellipse cx="48" cy="94" rx="36" ry="4" fill="#000" opacity=".15"/>
    <polygon points="14,34 58,34 58,88 14,88" fill="${c}" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="14,34 34,14 80,14 58,34" fill="${shade(c,.35)}" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="58,34 80,14 80,68 58,88" fill="${shade(c,-.3)}" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>`]; },
  cone(c="#ffc83d"){ const i=uid(); return ["0 0 100 100", `<defs>${lg(i,shade(c,.4),shade(c,-.3),true)}</defs>
    <path d="M50 8 L86 80 A36 12 0 0 1 14 80 Z" fill="url(#${i})" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M14 80 A36 12 0 0 0 86 80" fill="none" stroke="${OUT}" stroke-width="2" stroke-dasharray="5 4" opacity=".5"/>`]; },
  cylinder(c="#1c7ed6"){ const i=uid(); return ["0 0 100 100", `<defs>${lg(i,shade(c,.35),shade(c,-.3),true)}</defs>
    <path d="M18 22 L18 78 A32 11 0 0 0 82 78 L82 22" fill="url(#${i})" stroke="${OUT}" stroke-width="3"/>
    <ellipse cx="50" cy="22" rx="32" ry="11" fill="${shade(c,.45)}" stroke="${OUT}" stroke-width="3"/>`]; },
  prism(c="#2f9e44"){ return ["0 0 110 100", `<ellipse cx="52" cy="94" rx="44" ry="4" fill="#000" opacity=".15"/>
    <polygon points="8,40 74,40 74,88 8,88" fill="${c}" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="8,40 32,18 100,18 74,40" fill="${shade(c,.35)}" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="74,40 100,18 100,66 74,88" fill="${shade(c,-.3)}" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>`]; }
};

/* Draw one picture as its own <svg> */
function art(name, color, cls="", style=""){
  const [vb, body] = ART[name](color ?? undefined);
  return `<svg class="art ${cls}" viewBox="${vb}" style="${style}" aria-hidden="true">${body}</svg>`;
}
/* Place a picture inside a bigger scene */
function place(name, color, x, y, w, h, transform=""){
  const [vb, body] = ART[name](color ?? undefined);
  const s = `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${vb}">${body}</svg>`;
  return transform ? `<g transform="${transform}">${s}</g>` : s;
}
/* icon: picture if we drew one, otherwise the emoji */
function icon(name, color, cls="icon"){
  return ART[name] ? art(name, color, cls) : `<span class="${cls} emoji">${name}</span>`;
}
/* a row of n pictures (crossed = how many crossed out, for take-away) */
function artRow(name, n, color, crossed=0, size=54){
  let h="";
  for(let k=0;k<n;k++) h+=`<span class="pic ${k>=n-crossed?"x":""}">${art(name,color,"","width:"+size+"px")}</span>`;
  return `<div class="pics">${h}</div>`;
}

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

/* ---------- big scenery banners ---------- */
function sceneBase(id, ground="grass"){
  const hills = ground==="dirt"
    ? `<path d="M0 230 Q300 170 600 220 T1200 210 L1200 300 L0 300 Z" fill="#d9a066"/><path d="M0 250 Q300 220 600 250 T1200 245 L1200 300 L0 300 Z" fill="#b97a3d"/>`
    : `<path d="M0 210 Q200 140 420 200 T820 190 T1200 180 L1200 300 L0 300 Z" fill="#8ad17d"/><path d="M0 240 Q300 190 620 235 T1200 225 L1200 300 L0 300 Z" fill="#5cb85c"/>`;
  return `<defs>${lg(id+"sky","#69c7f5","#dff4ff")}${lg(id+"lake","#4dabf7","#1971c2")}</defs>
    <rect width="1200" height="300" fill="url(#${id}sky)"/>
    <circle cx="1100" cy="60" r="38" fill="#ffd43b"/><circle cx="1100" cy="60" r="52" fill="#ffd43b" opacity=".25"/>
    <g fill="#fff" opacity=".95"><circle cx="160" cy="62" r="26"/><circle cx="192" cy="52" r="32"/><circle cx="226" cy="64" r="24"/>
      <circle cx="560" cy="48" r="20"/><circle cx="588" cy="40" r="27"/><circle cx="616" cy="50" r="20"/>
      <circle cx="850" cy="80" r="18"/><circle cx="874" cy="72" r="24"/><circle cx="898" cy="82" r="17"/></g>
    ${hills}`;
}
const road = `<path d="M0 252 L1200 252 L1200 300 L0 300 Z" fill="#4a4f57"/><path d="M0 276 L1200 276" stroke="#ffd43b" stroke-width="5" stroke-dasharray="34 22"/>`;
const lake = id => `<ellipse cx="900" cy="290" rx="380" ry="62" fill="url(#${id}lake)"/><path d="M600 272 q12 -6 24 0 M760 288 q12 -6 24 0 M980 266 q12 -6 24 0 M1100 284 q12 -6 24 0" stroke="#d0ebff" stroke-width="4" fill="none" stroke-linecap="round"/>`;

function scene(kind){
  const id=uid();
  let s="";
  if(kind==="hub") s = sceneBase(id) + lake(id) + `<path d="M0 252 L700 252 L650 300 L0 300 Z" fill="#4a4f57"/><path d="M0 276 L670 276" stroke="#ffd43b" stroke-width="5" stroke-dasharray="34 22"/>`
      + place("church",null,470,92,92,108) + place("tree",null,380,128,64,84) + place("tree",null,580,136,56,74)
      + place("truck","#e8443a",40,148,190,132) + place("car","#1c7ed6",270,214,150,68)
      + place("hero","#e03131",700,6,96,124,"rotate(28 748 68)")
      + place("boat","#f76707",930,180,170,108) + place("fish","#3fa34d",780,196,100,55,"rotate(-25 830 223)");
  if(kind==="numbers") s = sceneBase(id) + road + place("flag",null,1080,150,90,108)
      + place("car","#ff5a36",120,196,190,86) + place("car","#1c7ed6",470,196,190,86) + place("car","#2f9e44",820,196,190,86);
  if(kind==="addsub") s = sceneBase(id,"dirt")
      + place("car","#868e96",640,232,140,40) + place("car","#adb5bd",770,232,140,40) + place("car","#868e96",900,232,140,40)
      + place("truck","#2f9e44",330,60,240,166,"rotate(-14 450 143)") + place("star",null,1050,110,70,70) + place("star",null,120,90,56,56);
  if(kind==="time") s = sceneBase(id) + `<ellipse cx="600" cy="300" rx="700" ry="80" fill="url(#${id}lake)"/>`
      + place("boat","#1c7ed6",420,130,250,160) + place("fish","#3fa34d",760,186,120,66,"rotate(-30 820 219)")
      + place("fish","#f59f00",160,214,90,50,"rotate(20 205 239)") + place("rod",null,980,150,110,110);
  if(kind==="shapes") s = sceneBase(id)
      + `<g fill="#748ffc" stroke="${OUT}" stroke-width="3"><rect x="40" y="120" width="90" height="180"/><rect x="150" y="80" width="70" height="220"/><rect x="900" y="100" width="80" height="200"/><rect x="1000" y="140" width="110" height="160"/></g>`
      + `<g fill="#ffe066"><rect x="58" y="140" width="18" height="18"/><rect x="94" y="140" width="18" height="18"/><rect x="58" y="180" width="18" height="18"/><rect x="168" y="100" width="14" height="18"/><rect x="190" y="140" width="14" height="18"/><rect x="920" y="120" width="16" height="18"/><rect x="1020" y="160" width="18" height="18"/><rect x="1060" y="200" width="18" height="18"/></g>`
      + place("hero","#e03131",430,20,130,166,"rotate(30 495 103)") + place("hero","#1971c2",640,50,110,140,"rotate(25 695 120)")
      + place("cube","#e03131",320,200,80,80) + place("sphere","#f76707",780,210,70,70) + place("cone","#ffc83d",250,214,60,60);
  if(kind==="phonics") s = sceneBase(id) + `<ellipse cx="600" cy="300" rx="700" ry="70" fill="url(#${id}lake)"/>`
      + place("fish","#7048e8",300,190,140,76,"rotate(-25 370 228)") + place("fish","#12b886",640,210,120,66,"rotate(20 700 243)")
      + place("book","#7048e8",880,120,180,128) + place("star",null,140,80,70,70);
  if(kind==="stories") s = sceneBase(id) + place("church",null,860,60,150,176) + place("tree",null,760,120,90,118) + place("tree",null,1060,130,80,104)
      + place("book","#e8590c",150,120,220,156) + place("cross",null,520,70,110,132);
  return `<svg class="scene" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s}</svg>`;
}
