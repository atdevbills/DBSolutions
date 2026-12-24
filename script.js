// dark and light mode
const themeToggle = document.getElementById('theme-toggle');

function applyTheme(isDark) {
    document.body.classList.toggle('dark-mode', isDark);
    themeToggle.setAttribute('aria-pressed', isDark);
    themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
}

// use the saved choice, or follow the phone's setting
let savedTheme = null;
try {
    savedTheme = localStorage.getItem('theme');
} catch (error) {
    // storage can be blocked, just carry on
}
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
applyTheme(savedTheme ? savedTheme === 'dark' : prefersDark);

themeToggle.addEventListener('click', () => {
    const isDark = !document.body.classList.contains('dark-mode');
    applyTheme(isDark);
    try {
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch (error) {
        // ignore if storage is blocked
    }
});

// stars for the night sky (css hides them in light mode)
const starBox = document.getElementById('stars');

for (let i = 0; i < 70; i++) {
    const star = document.createElement('span');
    const size = 1 + Math.random() * 2;

    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.width = size + 'px';
    star.style.height = size + 'px';
    star.style.opacity = 0.3 + Math.random() * 0.7;

    starBox.appendChild(star);
}

// phone menu
const menuButton = document.getElementById('menu-toggle');
const siteNav = document.getElementById('site-nav');

function setMenu(open) {
    siteNav.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', open);
}

menuButton.addEventListener('click', () => setMenu(!siteNav.classList.contains('open')));
siteNav.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') setMenu(false); });
document.addEventListener('click', event => { if (!event.target.closest('.navbar')) setMenu(false); });

// highlight the section being read
const navLinks = [...siteNav.querySelectorAll('a')];

function markCurrent() {
    let current = 'home';
    navLinks.forEach(link => {
        const id = link.hash.slice(1);
        if (document.getElementById(id).getBoundingClientRect().top <= window.innerHeight * 0.35) current = id;
    });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) current = 'contact';
    navLinks.forEach(link => link.classList.toggle('active', link.hash === '#' + current));
}

window.addEventListener('scroll', markCurrent, { passive: true });
markCurrent();
