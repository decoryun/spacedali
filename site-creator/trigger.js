(() => {
  'use strict';
  const button = document.getElementById('site-version');
  if (!button) return;
  const url = new URL('./', document.currentScript.src);
  let taps = [];
  button.addEventListener('click', () => {
    const now = performance.now();
    taps = taps.filter(time => now - time <= 2000);
    taps.push(now);
    if (taps.length === 10) {
      taps = [];
      window.location.assign(url.href);
    }
  });
})();
