// Synchronous local head asset: apply a saved override before parsing the body.
// No writes or media override; system/invalid/unavailable storage uses CSS.
try {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    document.documentElement.dataset.theme = savedTheme;
  }
} catch { /* Storage is optional. */ }
