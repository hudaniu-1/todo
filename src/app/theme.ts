export type ThemeMode = 'dark' | 'light';

const STORAGE_KEY = 'uiPrefs:v1';

type UiPrefs = {
  theme?: ThemeMode;
};

function readPrefs(): UiPrefs {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as UiPrefs;
  } catch {
    return {};
  }
}

function writePrefs(next: UiPrefs) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // 忽略写入失败（隐私模式等场景）
  }
}

export function getStoredTheme(): ThemeMode | null {
  const prefs = readPrefs();
  return prefs.theme ?? null;
}

export function setStoredTheme(theme: ThemeMode) {
  const prefs = readPrefs();
  writePrefs({ ...prefs, theme });
}

export function applyThemeToDom(theme: ThemeMode) {
  const root = document.documentElement;
  // 约定：dark 为默认，不加 class；light 时加 html.light
  if (theme === 'light') root.classList.add('light');
  else root.classList.remove('light');
}

export function detectInitialTheme(): ThemeMode {
  const stored = getStoredTheme();
  if (stored) return stored;
  // 默认深色，但如果用户系统明确偏好浅色，也尊重它
  const prefersLight = window.matchMedia?.('(prefers-color-scheme: light)')?.matches;
  return prefersLight ? 'light' : 'dark';
}

