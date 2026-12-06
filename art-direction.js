// User can pause the ambient photography motion at any time.
const motionButton = document.querySelector('.motion-toggle');
motionButton?.addEventListener('click', () => {
  const paused = document.documentElement.classList.toggle('motion-paused');
  motionButton.setAttribute('aria-pressed', String(paused));
  motionButton.textContent = paused ? '播放光影 ↗' : '暂停光影 Ⅱ';
});
