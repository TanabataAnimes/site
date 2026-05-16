// Theme Toggle Script
const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Check for saved theme preference or use system preference
function initTheme() {
  const savedTheme = localStorage.getItem('theme');
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  const currentTheme = savedTheme || systemTheme;
  
  htmlElement.setAttribute('data-theme', currentTheme);
  updateToggleButton(currentTheme);
}

// Update toggle button icon and text
function updateToggleButton(theme) {
  if (themeToggle) {
    themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Light Mode Aç' : 'Dark Mode Aç');
    themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  }
}

// Toggle theme
function toggleTheme() {
  const currentTheme = htmlElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  htmlElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  updateToggleButton(newTheme);
}

// Event listener
if (themeToggle) {
  themeToggle.addEventListener('click', toggleTheme);
}

// Initialize theme on page load
document.addEventListener('DOMContentLoaded', initTheme);

// Listen for system theme changes
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  if (!localStorage.getItem('theme')) {
    const newTheme = e.matches ? 'dark' : 'light';
    htmlElement.setAttribute('data-theme', newTheme);
    updateToggleButton(newTheme);
  }
});
