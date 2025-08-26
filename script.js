// Select the theme toggle button and body
const toggleBtn = document.getElementById('theme-toggle');
const body = document.body;

// Load saved theme from localStorage if exists
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  body.classList.add('dark-mode');
}

// Toggle dark mode on button click
toggleBtn.addEventListener('click', () => {
  body.classList.toggle('dark-mode');

  if (body.classList.contains('dark-mode')) {
    localStorage.setItem('theme', 'dark');
  } else {
    localStorage.setItem('theme', 'light');
  }
});
