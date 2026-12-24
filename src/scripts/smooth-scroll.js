import Lenis from 'lenis';

let lenis = null;

function initLenis() {
  lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
  });

  function raf(time) {
    if (lenis) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
  }
  requestAnimationFrame(raf);
}

const savedMotion = localStorage.getItem('lw-motion') || 'reduce';

if (savedMotion === 'allow') {
  initLenis();
}

window.addEventListener('motionPreferenceChanged', (e) => {
  if (e.detail.state === 'reduce') {
    if (lenis) {
      lenis.destroy();
      lenis = null;
    }
  } else {
    window.location.reload(); 
  }
});
