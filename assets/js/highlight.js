const codeBlocks = [...document.querySelectorAll('pre code')];

function detectLanguage(codeEl) {
  const cls = [...codeEl.classList].find((name) => name.startsWith('language-'));
  return cls ? cls.replace('language-', '') : 'text';
}

function createCodeControls(pre, lang) {
  const top = document.createElement('div');
  top.className = 'code-top';

  const badge = document.createElement('span');
  badge.className = 'lang-badge';
  badge.textContent = lang;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'copy-btn';
  btn.textContent = 'copy';

  btn.addEventListener('click', async () => {
    const text = pre.querySelector('code')?.textContent || '';
    try {
      await navigator.clipboard.writeText(text);
      btn.classList.add('copied');
      btn.textContent = 'copied';
      setTimeout(() => {
        btn.classList.remove('copied');
        btn.textContent = 'copy';
      }, 1300);
    } catch (_err) {
      btn.textContent = 'failed';
      setTimeout(() => {
        btn.textContent = 'copy';
      }, 1200);
    }
  });

  top.append(badge, btn);
  pre.prepend(top);
}

codeBlocks.forEach((codeEl) => {
  const pre = codeEl.closest('pre');
  if (!pre) return;
  createCodeControls(pre, detectLanguage(codeEl));
});
