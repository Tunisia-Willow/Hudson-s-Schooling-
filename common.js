/* Hudson's Learning HQ — shared code used by every dashboard */

const KID = "Hudson";
const FAMILY = ["Jude","Ellie","Ashley","Danny","Sheri","Tom","Alaina","Jenny","Megan","Laura","Anna","John",
  "Jimmy","Sammy","Maddie","Lilly","Jo","Haley","Marla","Tanner","Tyler","Herbie","Ryan"];

/* Prizes Hudson unlocks: one for every 10 stars */
const REWARDS = ["🚗","🏎️","🛻","🎣","🚙","🦸","🚚","🐟","🚓","🚒","🦈","🚜","🐠","🏁","🚀","🐋","🏆","🦸‍♂️","👑","💎"];

const PAGES = {
  numbers:{title:"Number Racers",   icon:"🏎️", file:"math-numbers.html"},
  addsub: {title:"Monster Truck Math",icon:"🛻", file:"math-addsub.html"},
  time:   {title:"Fishing Trip: Time, Money & Measuring",icon:"🎣", file:"math-time-money.html"},
  shapes: {title:"Hero Shapes & Graphs",icon:"🦸", file:"math-shapes-data.html"},
  phonics:{title:"Sound Squad Phonics",icon:"🔤", file:"reading-phonics.html"},
  stories:{title:"Story Adventures", icon:"📖", file:"reading-stories.html"}
};

/* ---------- little helpers ---------- */
const rand = (a,b) => Math.floor(Math.random()*(b-a+1))+a;
const pick = arr => arr[Math.floor(Math.random()*arr.length)];
function shuffle(arr){ const a=[...arr]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; }
const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const stripTags = s => String(s).replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim();

/* n different people; about 1 in 3 times Hudson is the star of the problem */
function people(n){
  const p = shuffle(FAMILY).slice(0,n);
  if(Math.random()<0.35) p[0]=KID;
  return p;
}

/* answer + wrong answers that are close, all different, inside min..max */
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

/* pick the right answer + some wrong ones from a list of words */
function wordChoices(ans, pool, n=3){
  return shuffle([ans, ...shuffle(pool.filter(x=>x!==ans)).slice(0,n-1)]);
}

const ONES=["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"];
const TENS=["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];
function numWord(n){
  if(n<20) return ONES[n];
  if(n<100) return TENS[Math.floor(n/10)]+(n%10?"-"+ONES[n%10]:"");
  if(n===100) return "one hundred";
  return "one hundred "+numWord(n-100);
}

/* ---------- saving progress (stays in this browser) ---------- */
const store = {
  get(k,d){ try{ const v=localStorage.getItem("hq_"+k); return v===null?d:JSON.parse(v);}catch(e){return d;} },
  set(k,v){ try{ localStorage.setItem("hq_"+k,JSON.stringify(v)); }catch(e){} }
};
const totalStars = () => store.get("stars",0);
function addStar(page){
  store.set("stars", totalStars()+1);
  const p=store.get("pageStars",{}); p[page]=(p[page]||0)+1; store.set("pageStars",p);
  const el=document.getElementById("starCount"); if(el) el.textContent=totalStars();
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
  u.rate=0.85; u.pitch=1.05;
  speechSynthesis.speak(u);
}

/* ---------- party! ---------- */
function confetti(emojis=["⭐","🎉","🏁","🐟","🚗","✨"]){
  for(let i=0;i<34;i++){
    const s=document.createElement("span");
    s.className="confetti"; s.textContent=pick(emojis);
    s.style.left=Math.random()*100+"vw";
    s.style.animationDuration=(1.8+Math.random()*1.8)+"s";
    s.style.animationDelay=(Math.random()*0.5)+"s";
    document.body.appendChild(s);
    setTimeout(()=>s.remove(),4500);
  }
}

const CHEERS=["Awesome, Hudson!","You did it!","Super hero brain!","Turbo fast!","Great job, Hudson!",
  "You crushed it like a monster truck!","Reel-y good!","Way to go!","Hudson, you rock!","Boom! Nailed it!"];
const TRY_AGAIN=["Almost! Try again.","Oops! Give it another try.","Keep going, Hudson! Try again.","Not quite. You can do it!"];

/* ---------- top bar (used on every page) ---------- */
function topBar(title, showHome=true){
  return `<header class="topbar">
    ${showHome?`<a class="home" href="index.html">🏠 Home</a>`:`<button class="sound" id="soundBtn"></button>`}
    <h1>${title}</h1>
    <div class="starbadge">⭐ <span id="starCount">${totalStars()}</span></div>
  </header>`;
}
function bindSound(){
  const b=document.getElementById("soundBtn"); if(!b) return;
  const paint=()=>b.textContent=soundOn()?"🔊 Talking ON":"🔇 Talking OFF";
  paint(); b.onclick=()=>{ store.set("sound",!soundOn()); paint(); if(soundOn()) say("Hi Hudson! I will read to you."); };
}

/* ======================================================================
   The game engine.
   Each dashboard calls startDashboard({...}) with a list of activities.
   Each activity has gen(), which makes ONE question:
     { q: "question text (can include html)",
       say: "what to read out loud (optional)",
       visual: "html picture (optional)",
       choices: [...], answer: ..., show: c => html (optional),
       wide: true (optional bigger buttons), hint: "shown after a wrong try" }
   ====================================================================== */
function startDashboard(cfg){
  window.__cfg = cfg;
  document.body.insertAdjacentHTML("afterbegin", topBar(`${cfg.icon} ${cfg.title}`));
  const app=document.getElementById("app");
  const ROUND = cfg.roundLength || 10;

  function showMenu(){
    const ps=store.get("pageStars",{})[cfg.page]||0;
    app.innerHTML=`
      <section class="intro"><div class="big-icon">${cfg.icon}</div>
        <div><p>${cfg.intro}</p><p class="card-stars">⭐ ${ps} stars earned here</p></div>
        <button class="btn say-btn" data-say="${esc(stripTags(cfg.intro))}">🔊</button></section>
      <div class="grid">${cfg.activities.map((a,i)=>`
        <button class="card" data-i="${i}">
          <span class="card-icon">${a.icon}</span>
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
    let n=0, stars=0, firstTry=true, busy=false;
    const startTotal=totalStars();
    say(`${act.title}! Let's go!`);
    setTimeout(next, 900);

    function next(){ if(n>=ROUND) return finish(); firstTry=true; busy=false; render(act.gen()); }

    function render(q){
      const show = q.show || (c=>esc(c));
      app.innerHTML=`
        <div class="round-top">
          <button class="btn back">⬅</button>
          <div class="track"><div class="road"></div>
            <span class="runner" style="left:${4+n/ROUND*80}%">${cfg.runner||"🏎️"}</span><span class="flag">🏁</span></div>
          <div class="round-stars">⭐ ${stars}</div>
        </div>
        <div class="qcard">
          <div class="qtext"><span>${q.q}</span><button class="btn speak" title="Read it to me">🔊</button></div>
          ${q.visual?`<div class="visual">${q.visual}</div>`:""}
          <div class="choices ${q.wide?"wide":""}">
            ${q.choices.map((c,i)=>`<button class="choice ${q.small?"small":""}" data-i="${i}">${show(c)}</button>`).join("")}
          </div>
          <div class="feedback" aria-live="polite"></div>
        </div>`;
      const spoken = q.say || stripTags(q.q);
      app.querySelector(".speak").onclick=()=>say(spoken);
      app.querySelector(".back").onclick=()=>{ speechSynthesis && speechSynthesis.cancel(); showMenu(); };
      bindSayButtons();
      say(spoken);
      const fb=app.querySelector(".feedback");
      app.querySelectorAll(".choice").forEach(btn=>btn.onclick=()=>{
        if(busy) return;
        const c=q.choices[+btn.dataset.i];
        if(String(c)===String(q.answer)){
          busy=true;
          btn.classList.add("right");
          app.querySelectorAll(".choice").forEach(b=>b.disabled=true);
          if(firstTry){ stars++; addStar(cfg.page); }
          const cheer=pick(CHEERS);
          fb.className="feedback good"; fb.textContent=(firstTry?"⭐ ":"✅ ")+cheer;
          say(cheer);
          n++;
          app.querySelector(".runner").style.left=(4+n/ROUND*80)+"%";
          app.querySelector(".round-stars").textContent="⭐ "+stars;
          setTimeout(next, 1700);
        } else {
          firstTry=false;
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
          <div class="trophy">🏆</div>
          <h2>Round done, Hudson!</h2>
          <p style="font-size:28px">You earned <b>${stars}</b> ⭐ out of ${ROUND}!</p>
          ${newPrizes.length?`<div class="unlock">🎁 NEW PRIZE in your garage: ${newPrizes.join(" ")}</div>`:
            `<p>${10-totalStars()%10} more stars until your next garage prize! 🚗</p>`}
          <div class="row">
            <button class="btn primary again">🔁 Play again</button>
            <button class="btn menu">🎮 Pick a game</button>
            <a class="btn" href="index.html" style="text-decoration:none">🏠 Home</a>
          </div>
        </div>`;
      confetti(cfg.confetti);
      say(`Round done! You earned ${stars} stars!`+(newPrizes.length?" And you unlocked a new prize in your garage!":""));
      app.querySelector(".again").onclick=()=>startRound(idx);
      app.querySelector(".menu").onclick=showMenu;
    }
  }

  showMenu();
}

/* Any button with class "say-btn" and data-say="..." reads that text out loud */
function bindSayButtons(){
  document.querySelectorAll(".say-btn").forEach(b=>b.onclick=e=>{ e.stopPropagation(); say(b.dataset.say); });
}

/* Emoji picture helper: shows n copies of an emoji (crossed = how many are crossed out) */
function emojiRow(emoji, n, crossed=0){
  let h=""; for(let i=0;i<n;i++) h+=`<span class="${i>=n-crossed?"x":""}">${emoji}</span>`;
  return `<div class="emojis">${h}</div>`;
}
