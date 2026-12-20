
const scene = document.getElementById("scene");
const button = document.getElementById("start");
const letter = document.getElementById("letter");
const stars = document.getElementById("stars");

const svg = `
<svg viewBox="0 0 500 510" xmlns="http://www.w3.org/2000/svg">
<style>
.outline{stroke:#35201f;stroke-width:5;stroke-linecap:round;stroke-linejoin:round}
.petals{opacity:0;transform:scale(.1);transform-box:fill-box;transform-origin:center}
.wrap{opacity:0}
.bow{opacity:0}
.cat{opacity:0;transform:translateY(30px)}
.leaf{opacity:0}
.show .petals{animation:bloom .9s ease forwards}
.show .leaf{animation:appear .8s .5s forwards}
.show .wrap{animation:appear 1s 1.5s forwards}
.show .bow{animation:appear .8s 2s forwards}
.show .cat{animation:catIn 1.1s 2.4s forwards}
@keyframes bloom{to{opacity:1;transform:scale(1)}}
@keyframes appear{to{opacity:1}}
@keyframes catIn{to{opacity:1;transform:translateY(0)}}
</style>

<!-- Leaves -->
<g class="leaf" fill="#a7c18d" class="outline">
 <path d="M125 215 Q65 155 85 130 Q135 145 125 215Z" class="outline"/>
 <path d="M170 205 Q125 140 155 120 Q195 155 170 205Z" class="outline"/>
 <path d="M300 205 Q335 140 365 165 Q350 210 300 205Z" class="outline"/>
 <path d="M320 245 Q365 200 390 225 Q365 265 320 245Z" class="outline"/>
</g>

<!-- Bouquet wrapper -->
<g class="wrap">
 <path d="M75 190 Q90 270 220 350 Q290 310 350 190
 Q290 235 220 240 Q145 230 75 190Z"
 fill="#f3bdc2" class="outline"/>
 <path d="M110 220 Q140 290 220 320" fill="none"
 stroke="#f9dadd" stroke-width="8"/>
 <path d="M280 240 Q260 290 235 330" fill="none"
 stroke="#e79fae" stroke-width="7"/>
</g>

<!-- Small pastel flowers -->
<g class="petals">
 <g fill="#f8dfce" class="outline">
  <g transform="translate(110 140)">
   <circle cy="-13" r="12"/><circle cx="13" r="12"/>
   <circle cy="13" r="12"/><circle cx="-13" r="12"/>
   <circle r="6" fill="#edb978"/>
  </g>
  <g transform="translate(345 140)">
   <circle cy="-13" r="12"/><circle cx="13" r="12"/>
   <circle cy="13" r="12"/><circle cx="-13" r="12"/>
   <circle r="6" fill="#edb978"/>
  </g>
 </g>
 <g fill="#eeb1c4" class="outline">
  <g transform="translate(160 205)">
   <circle cy="-12" r="12"/><circle cx="12" r="12"/>
   <circle cy="12" r="12"/><circle cx="-12" r="12"/>
   <circle r="5" fill="#e5b479"/>
  </g>
  <g transform="translate(300 200)">
   <circle cy="-12" r="12"/><circle cx="12" r="12"/>
   <circle cy="12" r="12"/><circle cx="-12" r="12"/>
   <circle r="5" fill="#e5b479"/>
  </g>
 </g>
</g>

<!-- Three roses -->
<g class="petals">
 <g transform="translate(185 140)">
  <circle r="48" fill="#ee9eb2" class="outline"/>
  <path d="M-28 5 Q-40 -30 -8 -32 Q25 -40 30 -10
  Q42 18 10 29 Q-18 37 -28 10
  Q-34 -12 -8 -17 Q13 -27 17 -5
  Q20 12 -2 13" fill="none" class="outline"/>
 </g>
 <g transform="translate(290 160)">
  <circle r="45" fill="#f6bd9d" class="outline"/>
  <path d="M-28 5 Q-40 -28 -8 -32 Q25 -40 30 -10
  Q42 18 10 29 Q-18 37 -28 10
  Q-34 -12 -8 -17 Q13 -27 17 -5
  Q20 12 -2 13" fill="none" class="outline"/>
 </g>
 <g transform="translate(240 65)">
  <circle r="40" fill="#f5b6c6" class="outline"/>
  <path d="M-25 5 Q-35 -25 -5 -29 Q23 -35 27 -7
  Q35 17 8 25 Q-16 32 -24 8
  Q-28 -8 -5 -14 Q15 -22 16 -3
  Q16 10 0 10" fill="none" class="outline"/>
 </g>
</g>

<!-- Ribbon -->
<g class="bow">
 <path d="M220 350 Q160 315 165 360 Q165 390 215 375Z"
 fill="#ed9a72" class="outline"/>
 <path d="M230 350 Q285 315 280 360 Q275 390 235 375Z"
 fill="#ed9a72" class="outline"/>
 <path d="M215 360 L195 415 L230 385 L240 415 L245 365Z"
 fill="#e99b75" class="outline"/>
 <circle cx="225" cy="360" r="12" fill="#d77f63" class="outline"/>
</g>

<!-- Kitty -->
<g class="cat">
 <!-- body -->
 <path d="M315 300 Q305 230 315 175
 Q325 110 360 110 Q380 110 390 155
 Q425 115 455 125 Q485 140 480 205
 L480 310 Q480 390 445 410
 Q420 425 405 395 L350 395
 Q320 425 305 395 Q290 370 315 300Z"
 fill="white" class="outline"/>

 <!-- ears -->
 <path d="M325 160 Q310 90 345 90 Q375 90 390 160"
 fill="white" class="outline"/>
 <path d="M405 155 Q430 90 460 115 Q485 130 485 175"
 fill="white" class="outline"/>

 <!-- forehead marks -->
 <g stroke="#c8c5c5" stroke-width="9" stroke-linecap="round">
  <path d="M375 120l-8 22 M400 120l-7 22 M425 125l-6 20"/>
 </g>

 <!-- eyes -->
 <g fill="#171313">
  <ellipse cx="365" cy="220" rx="9" ry="13"/>
  <ellipse cx="440" cy="220" rx="9" ry="13"/>
 </g>

 <!-- mouth -->
 <path d="M400 230 Q385 260 402 262 Q420 265 425 232"
 fill="#e995b1" class="outline"/>

 <!-- cheeks -->
 <g fill="#f4b5bd">
  <ellipse cx="340" cy="245" rx="15" ry="10"/>
  <ellipse cx="460" cy="245" rx="15" ry="10"/>
 </g>

 <!-- whiskers -->
 <g stroke="#171313" stroke-width="6" stroke-linecap="round">
  <path d="M470 190l25 -2 M473 215l22 6 M470 235l18 13"/>
 </g>

 <!-- paws holding bouquet -->
 <path d="M320 280 Q290 265 275 235 Q268 220 285 218
 Q300 218 315 245"
 fill="white" class="outline"/>
 <path d="M310 278 Q290 275 265 250"
 fill="none" class="outline"/>
</g>

<!-- sparkle -->
<g fill="#e7bc8e">
 <path d="M55 250l5 12 12 5-12 5-5 12-5-12-12-5 12-5Z"/>
 <path d="M440 300l5 12 12 5-12 5-5 12-5-12-12-5 12-5Z"/>
 <circle cx="90" cy="300" r="3"/>
 <circle cx="430" cy="100" r="3"/>
</g>
</svg>
`;

scene.innerHTML = svg;

// Stars in background
for(let i=0;i<25;i++){
 const star=document.createElement("span");
 star.className="star";
 star.textContent="✦";
 star.style.left=Math.random()*100+"%";
 star.style.top=Math.random()*100+"%";
 star.style.animationDelay=Math.random()*2+"s";
 stars.appendChild(star);
}

// Original soft piano notes
function playMusic(){
 const Audio=window.AudioContext||window.webkitAudioContext;
 const audio=new Audio();

 const melody=[
  [523,0],[659,.45],[784,.9],[659,1.35],
  [587,1.8],[698,2.25],[880,2.7],
  [784,3.15],[659,3.6],[587,4.05],
  [523,4.5],[659,4.95],[784,5.4]
 ];

 melody.forEach(([freq,time])=>{
  const osc=audio.createOscillator();
  const gain=audio.createGain();
  osc.type="sine";
  osc.frequency.value=freq;

  gain.gain.setValueAtTime(.001,audio.currentTime+time);
  gain.gain.linearRampToValueAtTime(.045,audio.currentTime+time+.1);
  gain.gain.exponentialRampToValueAtTime(.001,audio.currentTime+time+.8);

  osc.connect(gain);
  gain.connect(audio.destination);
  osc.start(audio.currentTime+time);
  osc.stop(audio.currentTime+time+.85);
 });
}

button.addEventListener("click",()=>{
 if(button.dataset.done)return;
 button.dataset.done="yes";
 button.disabled=true;
 button.textContent="GROWING WITH LOVE...";

 playMusic();
 scene.classList.add("show");

 setTimeout(()=>{
  letter.classList.add("open");
  button.textContent="MERRY CHRISTMAS ♡";
  button.disabled=false;
 },4500);
});
