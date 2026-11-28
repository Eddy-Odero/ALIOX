/* Loading page. The percentage moves in jumps with small pauses and holds at 99% until MIN_TIME has passed. At 100% the brackets
   open and WELCOME appears; after a short moment the page fades out and opens home.html by itself. */
(function () {
  var body = document.body;
  var fill = document.getElementById('fill');
  var pctEl = document.getElementById('pct');
  var look = document.getElementById('look');
  var MIN_TIME = 4000;                       // shortest time the loader will take (ms)
  var WELCOME_TIME = 1700;                   // how long WELCOME stays before going to the home page (ms)
  var HOME = 'home.html';

  function rand(a, b) { return a + Math.random() * (b - a); }

  // the robot's eyes react to the loading: they widen when it jumps ahead, squint while it stalls
  var eyeTimer = null;
  function eyes(sy, dx, hold) {
    if (!look) return;
    look.style.transform = 'translate(' + dx + 'px,0) scale(1,' + sy + ')';
    clearTimeout(eyeTimer);
    if (hold) eyeTimer = setTimeout(function () { look.style.transform = 'translate(0,0) scale(1,1)'; }, hold);
  }
  function react(jump, wait, progress) {
    if (progress >= 100) { eyes(1.25, 0, 0); return; }               // done: wide open
    if (wait > 400) { eyes(0.62, 0, Math.min(wait, 450)); return; }    // a stall: a short, light squint, as if concentrating
    if (jump >= 6) { eyes(1.28, 0, 320); return; }                    // a big jump: they widen a little
  }

  // natural blinking: quick, at uneven intervals, now and then twice in a row
  var lids = document.querySelector('.eyes');
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function blink(again) {
    if (!lids) return;
    lids.style.transform = 'scaleY(0.08)';
    setTimeout(function () { lids.style.transform = 'scaleY(1)'; }, 110);
    if (again) setTimeout(function () { blink(false); }, 260);
  }
  function nextBlink() { setTimeout(function () { blink(Math.random() < 0.2); nextBlink(); }, rand(2200, 5200)); }
  if (!calm) nextBlink();

  var start = Date.now(), progress = 0;

  function done() {
    body.classList.add('ready');
    setTimeout(function () {
      body.classList.add('leaving');
      setTimeout(function () { window.location.href = HOME; }, 500);
    }, WELCOME_TIME);
  }

  function step() {
    var cap = Date.now() - start >= MIN_TIME ? 100 : 99;
    var before = progress;
    progress = Math.min(cap, progress + Math.round(rand(1, 9)));
    pctEl.textContent = progress;
    fill.style.transform = 'scaleX(' + (progress / 100) + ')';
    if (progress >= 100) { react(0, 0, 100); done(); return; }
    var wait = rand(50, 220);
    if (Math.random() < 0.12) wait += rand(400, 700);        // now and then it stalls for a moment
    react(progress - before, wait, progress);
    setTimeout(step, wait);
  }
  setTimeout(step, 250);
})();