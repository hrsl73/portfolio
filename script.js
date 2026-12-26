// Hero demo: drives the vehicle along the route once, then offers a replay.
// The HTML holds a finished mid-route state, so it also works without JS or motion.
const route = document.getElementById('route');
const vehicle = document.getElementById('vehicle');
const statusText = document.getElementById('tracker-status');
const etaText = document.getElementById('tracker-eta');
const replay = document.getElementById('tracker-replay');

const DURATION_MS = 14000;
const TRIP_MINUTES = 8;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function draw(progress) {
  const point = route.getPointAtLength(route.getTotalLength() * progress);
  vehicle.setAttribute('transform', `translate(${point.x} ${point.y})`);
  route.setAttribute('stroke-dasharray', `${progress * 100} 100`);

  const arrived = progress >= 1;
  statusText.textContent = arrived ? 'Plumber has arrived' : 'Plumber on the way';
  etaText.textContent = arrived ? 'Now' : `${Math.ceil(TRIP_MINUTES * (1 - progress))} min`;
}

function drive() {
  replay.hidden = true;
  let start;
  function frame(now) {
    start ??= now;
    const progress = Math.min((now - start) / DURATION_MS, 1);
    draw(progress);
    if (progress < 1) requestAnimationFrame(frame);
    else replay.hidden = false;
  }
  requestAnimationFrame(frame);
}

replay.addEventListener('click', drive);
if (reducedMotion.matches) replay.hidden = false;
else drive();
