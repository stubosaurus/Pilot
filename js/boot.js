// Applies the saved theme before the first paint so dark mode never flashes white. Read-only; app.js owns the state.
(() => { try { const s = JSON.parse(localStorage.getItem('apexly-state-v1') || '{}'), d = document.documentElement;
  if (s.light === false) d.dataset.theme = 'dark'; if (typeof s.palette === 'string' && /^[a-z]{3,10}$/.test(s.palette)) d.dataset.palette = s.palette;
  if (s.motion === 'reduce') d.dataset.motion = 'reduce'; if (['lg', 'xl'].includes(s.text)) d.dataset.text = s.text; } catch (e) {} })();
