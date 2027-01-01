const THEME_STORAGE_KEY = 'cuaderno-theme';

export function initializeThemeToggle({ root, button, storage, mediaQuery } = {}) {
  const themeRoot = root ?? document.documentElement;
  const toggleButton = button === undefined ? document.querySelector('[data-theme-toggle]') : button;

  let themeStorage = storage;
  if (themeStorage === undefined) {
    try {
      themeStorage = window.localStorage;
    } catch {
      themeStorage = null;
    }
  }

  const systemPreference = mediaQuery ?? window.matchMedia('(prefers-color-scheme: dark)');
  const themeColor = typeof document === 'undefined'
    ? null
    : document.querySelector('meta[name="theme-color"]');
  let savedTheme = null;

  try {
    savedTheme = themeStorage?.getItem(THEME_STORAGE_KEY) ?? null;
  } catch {
    savedTheme = null;
  }

  let hasUserPreference = savedTheme === 'dark' || savedTheme === 'light';
  let currentTheme = hasUserPreference ? savedTheme : systemPreference.matches ? 'dark' : 'light';

  const applyTheme = (theme) => {
    currentTheme = theme;
    themeRoot.dataset.theme = theme;
    themeRoot.style.colorScheme = theme;
    toggleButton?.setAttribute('aria-checked', String(theme === 'dark'));
    themeColor?.setAttribute('content', theme === 'dark' ? '#000000' : '#ffffff');
  };

  applyTheme(currentTheme);

  if (toggleButton) {
    toggleButton.addEventListener('click', () => {
      hasUserPreference = true;
      applyTheme(currentTheme === 'dark' ? 'light' : 'dark');

      try {
        themeStorage?.setItem(THEME_STORAGE_KEY, currentTheme);
      } catch {
        // The selected theme remains active for this page even if storage is blocked.
      }
    });
  }

  systemPreference.addEventListener?.('change', (event) => {
    if (!hasUserPreference) applyTheme(event.matches ? 'dark' : 'light');
  });
}