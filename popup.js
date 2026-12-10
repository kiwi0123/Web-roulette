document.addEventListener('DOMContentLoaded', () => {
  const button = document.getElementById('goButton');
  const status = document.getElementById('status');
  const KEY = 'webRouletteSeen';

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
  }
  function save(seen) {
    try { localStorage.setItem(KEY, JSON.stringify(seen)); } catch {}
  }

  status.textContent = `${WEBSITES.length} sites in the wheel`;

  button.addEventListener('click', () => {
    // Pick from sites not yet visited; reset once the whole list has been used.
    let seen = load().filter(u => WEBSITES.includes(u));
    let pool = WEBSITES.filter(u => !seen.includes(u));
    if (pool.length === 0) { seen = []; pool = WEBSITES; }

    const pick = pool[Math.floor(Math.random() * pool.length)];
    seen.push(pick);
    save(seen);

    button.classList.add('spin');
    chrome.tabs.create({ url: pick });
    setTimeout(() => button.classList.remove('spin'), 500);
  });
});
