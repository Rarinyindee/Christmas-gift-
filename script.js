
const scene = document.getElementById("scene");
const button = document.getElementById("start");
const letter = document.getElementById("letter");
const stars = document.getElementById("stars");

const svg = `
<svg viewBox="0 0 500 510" xmlns="http://www.w3.org/2000/svg">
<style>
.draw {
  fill: none;
  stroke: #49302d;
  stroke-width: 4.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1200;
  stroke-dashoffset: 1200;
}
.fill {
  opacity: 0;
  transition: opacity 1s ease;
}
.show .draw {
  animation: drawLine 2s ease forwards;
}
.show .fill {
  opacity: 1;
}
.rose1 { animation-delay: 0s !important; }
.rose2 { animation-delay: .7s !important; }
.rose3 { animation-delay: 1.4s !important; }
.leaves { animation-delay: 2s !important; }
.wrapper { animation-delay: 2.8s !important; }
.catline { animation-delay: 3.6s !important; }
.details { animation-delay: 5s !important; }

@keyframes drawLine {
  to { stroke-dashoffset: 0; }
}
</style>

<!-- Roses -->
<g class="fill">
  <path d="M155 185 Q105 105 175 75 Q215 50 240 100
  Q285 40 325 90 Q375 135 315 195
  Q250 235 155 185Z" fill="#f6b3c1"/>
  <path d="M105 205 Q75 150 125 125 Q170 105 190 155
  Q220 110 255 145 Q285 190 225 225
  Q155 250 105 205Z" fill="#e98d9d"/>
  <path d="M245 205 Q225 150 275 130 Q325 105 345 155
  Q390 130 410 180 Q420 225 350 240Z" fill="#f4c4ad"/>
  <path d="M180 120 Q200 90 220 120 Q240 145 210 165
  Q185 150 180 120Z" fill="#e97891"/>
</g>

<g class="draw rose1">
  <path d="M155 185 Q105 105 175 75 Q215 50 240 100
  Q285 40 325 90 Q375 135 315 195
  Q250 235 155 185Z"/>
  <path d="M185 155 Q170 105 220 105 Q265 105 270 145
  Q270 185 225 190 Q190 185 185 155Z"/>
  <path d="M205 155 Q210 125 235 135 Q250 150 230 165"/>
</g>

<g class="draw rose2">
  <path d="M105 205 Q75 150 125 125 Q170 105 190 155
  Q220 110 255 145 Q285 190 225 225
  Q155 250 105 205Z"/>
  <path d="M135 190 Q130 150 170 150 Q205 150 205 185
  Q200 215 165 215 Q140 210 135 190Z"/>
  <path d="M155 185 Q165 165 180 180"/>
</g>

<g class="draw rose3">
  <path d="M245 205 Q225 150 275 130 Q325 105 345 155
  Q390 130 410 180 Q420 225 350 240Z"/>
  <path d="M285 190 Q280 150 320 150 Q355 150 360 185
  Q360 220 325 220 Q295 215 285 190Z"/>
  <path d="M305 185 Q320 165 340 185"/>
</g>

<!-- Leaves -->
<g class="fill">
  <path d="M145 210 Q75 155 85 130 Q145 140 145 210Z" fill="#a9c99c"/>
  <path d="M300 220 Q350 150 385 165 Q375 220 300 220Z" fill="#a9c99c"/>
  <path d="M200 220 Q170 160 195 145 Q230 180 200 220Z" fill="#8eae83"/>
</g>
<g class="draw leaves">
  <path d="M145 210 Q75 155 85 130 Q145 140 145 210Z"/>
  <path d="M300 220 Q350 150 385 165 Q375 220 300 220Z"/>
  <path d="M200 220 Q170 160 195 145 Q230 180 200 220Z"/>
</g>

<!-- Bouquet wrapping -->
<g class="fill">
  <path d="M95 210 Q175 260 265 250 Q330 245 380 205
  Q350 315 245 380 Q160 325 95 210Z" fill="#fff0ed"/>
</g>
<g class="draw wrapper">
  <path d="M95 210 Q175 260 265 250 Q330 245 380 205
  Q350 315 245 380 Q160 325 95 210Z"/>
  <path d="M140 250 Q180 310 245 355"/>
  <path d="M330 245 Q295 315 245 355"/>
</g>

<!-- Ribbon -->
<g class="fill">
  <path d="M245 350 Q175 305 180 355 Q185 395 245 375Z" fill="#ef9fb0"/>
  <path d="M250 350 Q320 305 315 355 Q310 395 250 375Z" fill="#ef9fb0"/>
  <path d="M240 370 L220 430 L255 395 L280 430 L260 365Z" fill="#e88da2"/>
</g>
<g class="draw details">
  <path d="M245 350 Q175 305 180 355 Q185 395 245 375Z"/>
  <path d="M250 350 Q320 305 315 355 Q310 395 250 375Z"/>
  <path d="M240 370 L220 430 L255 395 L280 430 L260 365Z"/>
  <circle cx="248" cy="360" r="12"/>
</g>

<!-- Cat body -->
<g class="fill">
  <path d="M305 300 Q290 240 310 175
  Q325 115 365 125 Q390 130 400 165
  Q435 115 470 145 Q495 175 475 245
  L480 325 Q475 410 425 420
  Q395 425 375 395 L330 405
  Q295 420 285 390 Q270 355 305 300Z"
  fill="#fff"/>
  <path d="M320 165 Q305 85 350 95 Q380 95 395 165Z" fill="#fff"/>
  <path d="M405 165 Q430 90 465 120 Q490 145 480 180Z" fill="#fff"/>
</g>

<g class="draw catline">
  <path d="M305 300 Q290 240 310 175
  Q325 115 365 125 Q390 130 400 165
  Q435 115 470 145 Q495 175 475 245
  L480 325 Q475 410 425 420
  Q395 425 375 395 L330 405
  Q295 420 285 390 Q270 355 305 300Z"/>
  <path d="M320 165 Q305 85 350 95 Q380 95 395 165Z"/>
  <path d="M405 165 Q430 90 465 120 Q490 145 480 180Z"/>
</g>

<!-- Cat face and cute details -->
<g class="fill">
  <ellipse cx="365" cy="225" rx="9" ry="13" fill="#392827"/>
  <ellipse cx="440" cy="225" rx="9" ry="13" fill="#392827"/>
  <ellipse cx="340" cy="250" rx="17" ry="10" fill="#f3b2bd"/>
  <ellipse cx="462" cy="250" rx="17" ry="10" fill="#f3b2bd"/>
  <path d="M395 245 Q405 230 415 245 Q410 260 402 260Z" fill="#e994a7"/>
</g>

<g class="draw details">
  <path d="M375 125l-8 22 M400 125l-7 22 M425 130l-6 20"/>
  <path d="M395 245 Q405 230 415 245 Q410 260 402 260Z"/>
  <path d="M400 260 Q390 275 380 263 M400 260 Q415 275 425 260"/>
  <path d="M355 225 Q365 215 375 225"/>
  <path d="M430 225 Q440 215 450 225"/>
  <path d="M325 250l-22 -5 M325 260l-25 5"/>
  <path d="M465 250l22 -5 M465 260l25 5"/>
  <path d="M365 390 Q400 370 430 395"/>
  <path d="M395 330l-8 8 8 8 8 -8Z"/>
</g>

<!-- Paws -->
<g class="fill">
  <path d="M305 280 Q280 265 270 240 Q260 220 280 218
  Q300 220 320 260Z" fill="#fff"/>
  <path d="M310 290 Q330 270 345 250 Q365 245 365 265
  Q355 295 330 310Z" fill="#fff"/>
</g>
<g class="draw details">
  <path d="M305 280 Q280 265 270 240 Q260 220 280 218
  Q300 220 320 260Z"/>
  <path d="M310 290 Q330 270 345 250 Q365 245 365 265
  Q355 295 330 310Z"/>
</g>

<!-- Sparkles -->
<g class="fill" fill="#e5b58f">
  <path d="M65 270l7 15 15 7-15 7-7 15-7-15-15-7 15-7Z"/>
  <path d="M440 300l6 13 13 6-13 6-6 13-6-13-13-6 13-6Z"/>
  <path d="M100 100l4 10 10 4-10 4-4 10-4-10-10-4 10-4Z"/>
</g>
</svg>
`;

scene.innerHTML = svg;

for (let i = 0; i < 25; i++) {
  const star = document.createElement("span");
  star.className = "star";
  star.textContent = "✦";
  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.animationDelay = Math.random() * 2 + "s";
  stars.appendChild(star);
}

function playMusic() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  const audio = new Audio();

  const melody = [
    [523,0],[659,.45],[784,.9],[659,1.35],
    [587,1.8],[698,2.25],[880,2.7],
    [784,3.15],[659,3.6],[587,4.05],
    [523,4.5],[659,4.95],[784,5.4]
  ];

  melody.forEach(([freq,time]) => {
    const osc = audio.createOscillator();
    const gain = audio.createGain();

    osc.type = "sine";
    osc.frequency.value = freq;

    gain.gain.setValueAtTime(.001, audio.currentTime + time);
    gain.gain.linearRampToValueAtTime(.045, audio.currentTime + time + .1);
    gain.gain.exponentialRampToValueAtTime(.001, audio.currentTime + time + .8);

    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(audio.currentTime + time);
    osc.stop(audio.currentTime + time + .85);
  });
}

button.addEventListener("click", () => {
  if (button.dataset.done) return;

  button.dataset.done = "yes";
  button.disabled = true;
  button.textContent = "DRAWING WITH LOVE...";

  playMusic();
  scene.classList.add("show");

  setTimeout(() => {
    letter.classList.add("open");
    button.textContent = "MERRY CHRISTMAS ♡";
    button.disabled = false;
  }, 8500);
});
