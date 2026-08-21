export function ThemeScript() {
  const code = `(() => { try { const saved = localStorage.getItem('theme'); const preferred = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; document.documentElement.dataset.theme = saved || preferred; } catch {} })()`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
