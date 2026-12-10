'use strict';
const root = document.documentElement;
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
const themeBtn = document.getElementById('themeBtn');

// 1. Mobile menu toggle
menuBtn.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
navLinks.addEventListener('click', e => {
  if (e.target.tagName === 'A') { navLinks.classList.remove('open'); menuBtn.setAttribute('aria-expanded', false); }
});

// 2. Dark mode (remembered in localStorage)
function setTheme(t) {
  root.dataset.theme = t;
  themeBtn.textContent = t === 'dark' ? '☀️' : '🌙';
  themeBtn.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  try { localStorage.setItem('theme', t); } catch (e) {}
}
let saved = null;
try { saved = localStorage.getItem('theme'); } catch (e) {}
setTheme(saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
themeBtn.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));

// 3. Project filter
document.querySelectorAll('.chip').forEach(chip => chip.addEventListener('click', () => {
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  document.querySelectorAll('.card').forEach(card =>
    card.classList.toggle('hide', chip.dataset.filter !== 'all' && card.dataset.cat !== chip.dataset.filter));
}));

// 4. Contact form validation, then opens the visitor's mail app
const form = document.getElementById('form');
const RECIPIENT = 'juan.delacruz@example.com'; // TODO: your email
form.addEventListener('submit', e => {
  e.preventDefault();
  const name = form.name.value.trim(), email = form.email.value.trim(), msg = form.msg.value.trim();
  document.getElementById('nameErr').textContent = name ? '' : 'Enter your name.';
  document.getElementById('emailErr').textContent = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Enter a valid email address.';
  document.getElementById('msgErr').textContent = msg.length >= 10 ? '' : 'Write at least 10 characters.';
  if (form.querySelector('.err:not(:empty)')) return;
  location.href = `mailto:${RECIPIENT}?subject=${encodeURIComponent('Portfolio message from ' + name)}&body=${encodeURIComponent(msg + '\n\n' + email)}`;
  document.getElementById('status').textContent = 'Opening your email app…';
  form.reset();
});
document.getElementById('year').textContent = new Date().getFullYear();
