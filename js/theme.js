
(() => {

  const toggle = document.getElementById('themeToggle');
  const icon = document.getElementById('themeIcon');
  const text = document.getElementById('themeText');

  if (!toggle) return;

  // Load saved theme

  const savedTheme = localStorage.getItem('solex-theme');

  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
  }

  // Update button

  function updateButton() {

    const darkMode = document.body.classList.contains('dark-mode');

    icon.textContent = darkMode ? '☀' : '☾';
    text.textContent = darkMode ? 'LIGHT' : 'DARK';

    toggle.setAttribute(
      'aria-label',
      darkMode ? 'Switch to light mode' : 'Switch to dark mode'
    );

  }

  updateButton();

  // Toggle dark / light mode

  toggle.addEventListener('click', () => {

    document.body.classList.toggle('dark-mode');

    const darkMode = document.body.classList.contains('dark-mode');

    localStorage.setItem(
      'solex-theme',
      darkMode ? 'dark' : 'light'
    );

    updateButton();

  });

})();
