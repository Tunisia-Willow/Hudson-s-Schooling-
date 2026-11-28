/* Hudson's Learning HQ — shared code used by every page.
   (art.js must be loaded before this file.) */

const KID = "Hudson";
const FAMILY = ["Jude","Ellie","Ashley","Danny","Sheri","Tom","Alaina","Jenny","Megan","Laura","Anna","John",
  "Jimmy","Sammy","Maddie","Lilly","Jo","Haley","Marla","Tanner","Tyler","Herbie","Ryan"];

/* Garage prizes: one for every 10 stars (prizes already won stay won) */
const REWARDS = [
  {e:"🏎️",n:"Race Car"},      {e:"🛻",n:"Big Pickup"},     {e:"🐟",n:"Bass"},          {e:"🦸",n:"Super Hero"},
  {e:"🚤",n:"Speedboat"},     {e:"🚓",n:"Police Car"},     {e:"🐠",n:"Sunfish"},       {e:"🚒",n:"Fire Truck"},
  {e:"🦈",n:"Shark"},         {e:"🚜",n:"Tractor"},        {e:"🎣",n:"Golden Rod"},    {e:"🚁",n:"Helicopter"},
  {e:"🐊",n:"Gator"},         {e:"🏍️",n:"Motorcycle"},     {e:"🐋",n:"Whale"},         {e:"✈️",n:"Jet"},
  {e:"🦖",n:"T-Rex"},         {e:"🛥️",n:"Fishing Yacht"},  {e:"🦅",n:"Eagle"},         {e:"🚀",n:"Rocket"},
  {e:"🦕",n:"Long-Neck Dino"},{e:"🚂",n:"Train"},          {e:"🐉",n:"Dragon"},        {e:"🛸",n:"Space Ship"},
  {e:"🥇",n:"Gold Medal"},    {e:"🦁",n:"Lion"},           {e:"🐙",n:"Octopus"},       {e:"🌋",n:"Volcano"},
  {e:"👑",n:"Crown"},         {e:"🏆",n:"Champion Trophy"}
];

const PAGES = {
  numbers:{title:"Number Racers",     e:"🏎️", color:"#ff5a36", file:"math-numbers.html",    blurb:"Count to 120, tens & ones, compare numbers", subject:"Math"},
  addsub: {title:"Monster Truck Math",e:"🛻", color:"#2f9e44", file:"math-addsub.html",     blurb:"Add & subtract, family word problems", subject:"Math"},
  time:   {title:"Fishing Trip",      e:"🎣", color:"#1c7ed6", file:"math-time-money.html", blurb:"Clocks, coins & measuring", subject:"Math"},
  shapes: {title:"Hero Shapes & Graphs",e:"🦸",color:"#d6336c", file:"math-shapes-data.html",blurb:"Shapes, halves & fourths, graphs", subject:"Math"},
  phonics:{title:"Word Power",        e:"🧠", color:"#7048e8", file:"reading-phonics.html", blurb:"Prefixes, suffixes, tricky words (2nd grade)", subject:"Reading"},
  stories:{title:"Reading Quest",     e:"📚", color:"#e8590c", file:"reading-stories.html", blurb:"Longer stories, facts & figurative language", subject:"Reading"},
  science:{title:"Science Lab",       e:"🔬", color:"#0ca678", file:"science.html",         blurb:"Plants, animals, push & pull, the Sun", subject:"Science"}
};

/* ---------- little helpers ---------- */
const rand = (a,b) => Math.floor(Math.random()*(b-a+1))+a;
const pick = arr => arr[Math.floor(Math.random()*arr.length)];
function shuffle(arr){ const a=[...arr]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; }
const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const stripTags = s => String(s).replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim();

function people(n){
  const p = shuffle(FAMILY).slice(0,n);
  if(Math.random()<0.35) p[0]=KID;
  return p;
}
function makeChoices(ans, candidates, n=4, min=0, max=9999){
  const out=[ans];
  for(const c of shuffle(candidates)){
    if(out.length>=n) break;
    if(c!==ans && c>=min && c<=max && !out.includes(c)) out.push(c);
  }
  let k=1;
  while(out.length<n && k<60){
    for(const c of [ans+k, ans-k]) if(out.length<n && c>=min && c<=max && !out.includes(c)) out.push(c);
    k++;
  }
  return shuffle(out);
}
const numChoices = (ans,min=0,max=999) => makeChoices(ans,[ans-1,ans+1,ans-2,ans+2,ans+10,ans-10],4,min,max);
function wordChoices(ans, pool, n=3){ return shuffle([ans, ...shuffle(pool.filter(x=>x!==ans)).slice(0,n-1)]); }
/* pick from a list of items; when hard=true prefer items marked h:1 */
function pickLevel(items, hard){
  const tough=items.filter(x=>x.h), easy=items.filter(x=>!x.h);
  if(hard && tough.length && Math.random()<0.7) return pick(tough);
  return pick(easy.length?easy:items);
}

const ONES=["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"];
const TENS=["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];
function numWord(n){
  if(n<20) return ONES[n];
  if(n<100) return TENS[Math.floor(n/10)]+(n%10?"-"+ONES[n%10]:"");
  if(n===100) return "one hundred";
  return "one hundred "+numWord(n-100);
}

/* ---------- saving progress (in this browser) ---------- */
const store = {
  get(k,d){ try{ const v=localStorage.getItem("hq_"+k); return v===null?d:JSON.parse(v);}catch(e){return d;} },
  set(k,v){ try{ localStorage.setItem("hq_"+k,JSON.stringify(v)); }catch(e){} }
};
/* ask the browser to keep Hudson's data permanently (not clear it to save space) */
try{ if(navigator.storage && navigator.storage.persist) navigator.storage.persist(); }catch(e){}

const totalStars = () => store.get("stars",0);
function addStar(page){
  store.set("stars", totalStars()+1);
  const p=store.get("pageStars",{}); p[page]=(p[page]||0)+1; store.set("pageStars",p);
  const el=document.getElementById("starCount"); if(el) el.textContent=totalStars();
}
const dayKey = (d=new Date()) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
function logAnswer(rec){
  const log=store.get("log",[]);
  log.push(rec);
  if(log.length>20000) log.splice(0, log.length-20000);
  store.set("log",log);
}

/* ---------- talking ---------- */
let VOICE=null;
function loadVoice(){
  const v=speechSynthesis.getVoices();
  VOICE = v.find(x=>/^en-US/.test(x.lang) && /Samantha|Google US|Aria|Jenny|Ava|Female/i.test(x.name))
       || v.find(x=>/^en-US/.test(x.lang)) || v.find(x=>/^en/.test(x.lang)) || null;
}
if("speechSynthesis" in window){ loadVoice(); speechSynthesis.onvoiceschanged=loadVoice; }
const soundOn = () => store.get("sound",true);
function say(text){
  if(!soundOn() || !("speechSynthesis" in window) || !text) return;
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(String(text).replace(/_{2,}/g," blank "));
  if(VOICE) u.voice=VOICE;
  u.rate=0.88; u.pitch=1.05;
  speechSynthesis.speak(u);
}

/* ---------- party! ---------- */
function confetti(){
  const colors=["#ff5a36","#ffc83d","#1c7ed6","#2f9e44","#7048e8","#f06595"];
  for(let i=0;i<60;i++){
    const s=document.createElement("div");
    s.className="confetti";
    if(i%7===0) s.innerHTML=img3d("⭐","","width:40px");
    else { s.style.background=pick(colors); s.style.width=rand(8,14)+"px"; s.style.height=rand(14,22)+"px"; s.style.borderRadius="3px"; }
    s.style.left=Math.random()*100+"vw";
    s.style.animationDuration=(2+Math.random()*2)+"s";
    s.style.animationDelay=(Math.random()*0.6)+"s";
    document.body.appendChild(s);
    setTimeout(()=>s.remove(),5000);
  }
}

const CHEERS=["Awesome, Hudson!","You did it!","Super hero brain!","Turbo fast!","Great job, Hudson!",
  "You crushed it like a monster truck!","Reel-y good!","Way to go!","Hudson, you rock!","Boom! Nailed it!"];
const HARD_CHEERS=["Challenge crushed!","Wow, that was a hard one!","Big kid brain!","That was a level-up question!"];
const TRY_AGAIN=["Almost! Try again.","Oops! Give it another try.","Keep going, Hudson! Try again.","Not quite. You can do it!"];

/* ---------- top bar ---------- */
function topBar(title, isHome=false){
  return `<header class="topbar">
    ${isHome?`<button class="pillbtn" id="soundBtn"></button>`:`<a class="pillbtn" href="index.html">← Home</a>`}
    <h1>${title}</h1>
    <div class="starbadge">${img3d("⭐","","width:30px")}<span id="starCount">${totalStars()}</span></div>
  </header>`;
}
function bindSound(){
  const b=document.getElementById("soundBtn"); if(!b) return;
  const paint=()=>b.textContent=soundOn()?"🔊 Talking ON":"🔇 Talking OFF";
  paint(); b.onclick=()=>{ store.set("sound",!soundOn()); paint(); if(soundOn()) say("Hi Hudson! I will read to you."); };
}
function bindSayButtons(){
  document.querySelectorAll(".say-btn").forEach(b=>b.onclick=e=>{ e.stopPropagation(); say(b.dataset.say); });
}

/* ======================================================================
   The game engine. Each dashboard calls startDashboard({...}).
   An activity's gen(hard) makes ONE question. hard=true after a streak of
   right answers, so questions get tougher as Hudson gets them right.
     { q, say, visual, choices, answer, show(c), label(c), wide, small, hint, logQ }
   ====================================================================== */
function startDashboard(cfg){
  window.__cfg = cfg;
  const P = PAGES[cfg.page];
  document.body.classList.add("page-"+cfg.page);
  document.body.insertAdjacentHTML("afterbegin", topBar(P.title));
  const app=document.getElementById("app");
  const ROUND = cfg.roundLength || 10;

  function showMenu(){
    const ps=store.get("pageStars",{})[cfg.page]||0;
    app.innerHTML=`
      <section class="banner">${scene(cfg.page)}
        <div class="banner-text"><p>${cfg.intro}</p>
          <div class="banner-row"><button class="btn say-btn" data-say="${esc(stripTags(cfg.intro))}">🔊 Read to me</button>
          <span class="mini-stars">${img3d("⭐","","width:26px")} ${ps} stars here</span>
          ${cfg.level?`<span class="level-tag">${cfg.level}</span>`:""}</div></div>
      </section>
      <div class="grid">${cfg.activities.map((a,i)=>`
        <button class="card" data-i="${i}" style="--c:${P.color}">
          <span class="card-art">${String(a.icon).startsWith("<")?a.icon:icon(a.icon, a.iconColor || P.color, "card-icon")}</span>
          <span class="card-title">${a.title}</span>
          <span class="card-desc">${a.desc}</span>
          <span class="std">${a.std}</span>
        </button>`).join("")}</div>`;
    app.querySelectorAll(".card").forEach(b=>b.onclick=()=>startRound(+b.dataset.i));
    bindSayButtons();
    window.scrollTo(0,0);
  }

  function startRound(idx){
    const act=cfg.activities[idx];
    let n=0, stars=0, tries=0, picked=[], started=0, busy=false, streak=0, hard=false;
    const startTotal=totalStars();
    say(`${act.title}! Let's go!`);
    setTimeout(next, 900);

    function next(){
      if(n>=ROUND) return finish();
      tries=0; picked=[]; busy=false; started=Date.now();
      hard = streak>=3;
      render(act.gen(hard));
    }

    function render(q){
      const show = q.show || (c=>esc(c));
      const label = q.label || (c=>String(c));
      app.innerHTML=`
        <div class="round-top">
          <button class="btn back" aria-label="Back">←</button>
          <div class="track"><div class="fill" style="width:${n/ROUND*100}%"></div>
            <span class="runner" style="left:calc(${n/ROUND*100}% - ${n/ROUND*56}px)">${art(cfg.runner||"car",cfg.runnerColor,"","width:56px")}</span>
            <span class="finish-flag">${img3d("🏁","","width:40px")}</span></div>
          <div class="round-stars">${img3d("⭐","","width:28px")} <b>${stars}</b></div>
        </div>
        <div class="qcard ${hard?"is-hard":""}">
          ${hard?`<div class="hard-badge">⚡ Challenge question!</div>`:""}
          <div class="qtext"><span>${q.q}</span><button class="btn speak" title="Read it to me">🔊</button></div>
          ${q.visual?`<div class="visual">${q.visual}</div>`:""}
          <div class="choices ${q.wide?"wide":""}">
            ${q.choices.map((c,i)=>`<button class="choice ${q.small?"small":""}" data-i="${i}">${show(c)}</button>`).join("")}
          </div>
          <div class="feedback" aria-live="polite"></div>
        </div>`;
      const spoken = q.say || stripTags(q.q);
      app.querySelector(".speak").onclick=()=>say(spoken);
      app.querySelector(".back").onclick=()=>{ if(window.speechSynthesis) speechSynthesis.cancel(); showMenu(); };
      bindSayButtons();
      say(spoken);
      const fb=app.querySelector(".feedback");
      app.querySelectorAll(".choice").forEach(btn=>btn.onclick=()=>{
        if(busy) return;
        const c=q.choices[+btn.dataset.i];
        tries++;
        if(String(c)===String(q.answer)){
          busy=true;
          const firstTry = tries===1;
          streak = firstTry ? streak+1 : 0;
          logAnswer({ t:Date.now(), d:dayKey(), p:cfg.page, a:act.title, s:act.std,
            q:(q.logQ||stripTags(q.q)).slice(0,180), ans:label(q.answer), ok:firstTry, tries, wrong:picked,
            h:hard?1:0, ms:Math.min(Date.now()-started, 180000) });
          btn.classList.add("right");
          app.querySelectorAll(".choice").forEach(b=>b.disabled=true);
          if(firstTry){ stars++; addStar(cfg.page); }
          const cheer=pick(hard&&firstTry?HARD_CHEERS:CHEERS);
          fb.className="feedback good"; fb.textContent=(firstTry?"⭐ ":"✅ ")+cheer;
          say(cheer);
          n++;
          app.querySelector(".fill").style.width=(n/ROUND*100)+"%";
          app.querySelector(".runner").style.left=`calc(${n/ROUND*100}% - ${n/ROUND*56}px)`;
          app.querySelector(".round-stars b").textContent=stars;
          setTimeout(next, 1700);
        } else {
          picked.push(label(c));
          btn.classList.add("wrong"); btn.disabled=true;
          const t=pick(TRY_AGAIN);
          fb.className="feedback bad"; fb.textContent=t+(q.hint?" 💡 "+q.hint:"");
          say(t+(q.hint?" "+q.hint:""));
        }
      });
    }

    function finish(){
      const before=Math.floor(startTotal/10), after=Math.floor(totalStars()/10);
      const newPrizes = REWARDS.slice(before, Math.min(after, REWARDS.length));
      app.innerHTML=`
        <div class="finish">
          ${img3d("🏆","trophy","width:150px")}
          <h2>Round done, Hudson!</h2>
          <p class="big">You earned <b>${stars}</b> stars out of ${ROUND}!</p>
          <div class="star-row">${Array.from({length:ROUND},(_,k)=>img3d("⭐",k<stars?"":"dim","width:36px")).join("")}</div>
          ${newPrizes.length?`<div class="unlock"><div>🎁 NEW PRIZE for your garage!</div>
              <div class="unlock-art">${newPrizes.map(r=>`<div>${img3d(r.e,"","width:140px")}<b>${r.n}</b></div>`).join("")}</div></div>`:
            `<p>${10-totalStars()%10} more stars until your next garage prize!</p>`}
          <div class="row">
            <button class="btn primary again">🔁 Play again</button>
            <button class="btn menu">🎮 Pick a game</button>
            <a class="btn" href="index.html">🏠 Home</a>
          </div>
        </div>`;
      confetti();
      say(`Round done! You earned ${stars} stars!`+(newPrizes.length?` And you won the ${newPrizes.map(r=>r.n).join(" and ")} for your garage!`:""));
      app.querySelector(".again").onclick=()=>startRound(idx);
      app.querySelector(".menu").onclick=showMenu;
    }
  }

  showMenu();
}
