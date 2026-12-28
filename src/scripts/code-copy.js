document.querySelectorAll('[data-copy-code] pre').forEach((pre) => {
  const button = document.createElement('button');
  button.className = 'code-copy-button';
  button.type = 'button';
  button.textContent = 'Copiar';
  button.setAttribute('aria-label', 'Copiar fragmento de código');

  button.addEventListener('click', async () => {
    const code = pre.querySelector('code')?.textContent ?? '';

    try {
      await navigator.clipboard.writeText(code);
      button.textContent = 'Copiado';
      window.setTimeout(() => { button.textContent = 'Copiar'; }, 1800);
    } catch {
      button.textContent = 'No disponible';
      window.setTimeout(() => { button.textContent = 'Copiar'; }, 1800);
    }
  });

  pre.append(button);
});