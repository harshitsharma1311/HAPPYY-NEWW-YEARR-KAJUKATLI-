const screens=[...document.querySelectorAll('.screen')];
const progress=document.getElementById('progress');
let current=0, typed=false, countdownTimer=null;
function showScreen(id){
  const next=screens.findIndex(s=>s.id===id); if(next<0)return;
  screens.forEach(s=>s.classList.remove('active')); screens[next].classList.add('active');
  current=next; progress.style.width=((current)/(screens.length-1)*100)+'%';
  window.scrollTo({top:0,behavior:'smooth'});
  if(id==='welcome') runCountdown('countdown');
  if(id==='finale') runCountdown('finalCount');
}
document.querySelectorAll('[data-next]').forEach(btn=>btn.addEventListener('click',()=>showScreen(btn.dataset.next)));
function runCountdown(id){
  const el=document.getElementById(id); let n=3; el.textContent=n;
  clearInterval(countdownTimer);
  countdownTimer=setInterval(()=>{n--; if(n>0)el.textContent=n; else {el.textContent='✨';clearInterval(countdownTimer);}},850);
}
const letter=`Dear KAJUKATLI 👉🏻👈🏻

TOHHH FINALLYYYY 2026 KHATAM HOGYAAA!! 🥹❤️

Lekin 2026 khatam hote-hote usne mujhe ek aisi cheez di hai jo shayad main kabhi bhula nahi paaunga...

YESSSS, WO TUUU HEEE HAI!! 🫵🏻😭

Tujhe paana matlab... IDKKK kaise, lekin unexpectedly humari baat hui, aur aaj dekho, hum 2026 se 2027 tak ek saath jaa rahe hain, with unlimited memories, unlimited jhagde, unlimited calls, endless chats aur pata nahi kya-kya!! 😂❤️

Jo bhi humne 2026 mein create kiya hai, woh mere liye genuinely special hai.

Aur ab meri wish hai ki compared to 2026, hum 2027 mein AUR BHI ZYADAAA MEMORIES CREATE KAREIN, aur haannn, jhagde bhi aur zyada karein, kyunki unmein extra mazaa jo aata hai!! 😋😂

Bas yahi pray karunga ki tera 2027 happiness, success, beautiful moments aur countless smiles se bhara rahe.

Aur hum dono aise hi aane wale kai saalon tak apni friendship, apni bakchodi aur apni memories celebrate karte rahein. ❤️

THANK YOU FOR MAKING THE END OF MY 2026 SO SPECIAL.

ANDDDD...

HERE'S TO US, KAJUKATLI!! 🥂💗

From your favourite headache,
KUCHU PUCHU 🤌🏻❤️`;
const openLetter=document.getElementById('openLetter');
openLetter.addEventListener('click',()=>{
  document.getElementById('letterEnvelope').classList.add('hidden');
  const paper=document.getElementById('letterPaper'); paper.classList.remove('hidden');
  if(typed)return; typed=true;
  const target=document.getElementById('typedLetter'); let i=0;
  const timer=setInterval(()=>{
    target.textContent=letter.slice(0,i+=3);
    if(i>=letter.length){clearInterval(timer);document.querySelector('.typing-cursor').classList.add('hidden');document.getElementById('letterNext').classList.remove('hidden');}
  },18);
});
document.querySelectorAll('.memory-card img').forEach(img=>img.addEventListener('click',()=>{
  document.getElementById('modalImage').src=img.src;document.getElementById('photoModal').classList.add('show');
}));
document.getElementById('closeModal').addEventListener('click',()=>document.getElementById('photoModal').classList.remove('show'));
document.getElementById('photoModal').addEventListener('click',e=>{if(e.target.id==='photoModal')e.currentTarget.classList.remove('show')});
function openGift(){
  document.getElementById('giftBox').classList.add('open');
  document.getElementById('giftHint').classList.add('hidden');
  setTimeout(()=>document.getElementById('finalNote').classList.remove('hidden'),550);
  burstHearts();
}
document.getElementById('giftBox').addEventListener('click',openGift);
document.getElementById('giftBox').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openGift()}});
document.getElementById('replay').addEventListener('click',()=>{document.getElementById('giftBox').classList.remove('open');document.getElementById('finalNote').classList.add('hidden');document.getElementById('giftHint').classList.remove('hidden');showScreen('entry')});
function addParticle(){
  const p=document.createElement('span');p.className='particle';p.textContent=['✦','♥','✧','·'][Math.floor(Math.random()*4)];
  p.style.left=Math.random()*100+'vw';p.style.fontSize=(8+Math.random()*15)+'px';p.style.animationDuration=(9+Math.random()*12)+'s';p.style.animationDelay=(Math.random()*-15)+'s';
  document.getElementById('particles').appendChild(p);setTimeout(()=>p.remove(),23000);
}
for(let i=0;i<24;i++)addParticle();setInterval(addParticle,900);
function burstHearts(){for(let i=0;i<35;i++){const h=document.createElement('span');h.className='particle';h.textContent='♥';h.style.left=(20+Math.random()*60)+'vw';h.style.bottom='0';h.style.fontSize=(12+Math.random()*20)+'px';h.style.animationDuration=(3+Math.random()*3)+'s';document.getElementById('particles').appendChild(h);setTimeout(()=>h.remove(),6500)}}
// Sound is intentionally opt-in. Add your own audio file as music.mp3 if desired.
const soundBtn=document.getElementById('soundToggle');let audio=null,playing=false;
soundBtn.addEventListener('click',()=>{
  if(!audio){audio=new Audio('music.mp3');audio.loop=true;audio.volume=.35;}
  if(!playing){audio.play().then(()=>{playing=true;soundBtn.innerHTML='♫ <span>Sound on</span>'}).catch(()=>{soundBtn.innerHTML='♫ <span>Add music.mp3</span>'})}
  else{audio.pause();playing=false;soundBtn.innerHTML='♫ <span>Sound off</span>'}
});
