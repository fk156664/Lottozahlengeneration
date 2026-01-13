window.lottoInterop = {
  saveHistory: function (key, json) {
    try { localStorage.setItem(key, json); return true; } catch (e) { return false; }
  },
  loadHistory: function (key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
};

// theme / layout helpers
window.lottoInterop.setTheme = function (theme) {
  try {
    if (!theme) theme = 'light';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('lotto_theme_v1', theme);
    return true;
  } catch (e) { return false; }
};

window.lottoInterop.getTheme = function () {
  try { return localStorage.getItem('lotto_theme_v1') || 'dark'; } catch (e) { return 'dark'; }
};

window.lottoInterop.setLarge = function (flag) {
  try {
    var val = flag ? 'true' : 'false';
    document.documentElement.setAttribute('data-large', val);
    localStorage.setItem('lotto_large_v1', val);
    return true;
  } catch (e) { return false; }
};

window.lottoInterop.getLarge = function () {
  try { return localStorage.getItem('lotto_large_v1') === 'true'; } catch (e) { return false; }
};

