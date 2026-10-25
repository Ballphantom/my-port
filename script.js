const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Typewriter effect with loop
function typeWriter(element, text, speed = 100, deleteSpeed = 50, pauseTime = 2000) {
    let i = 0;
    let isDeleting = false;
    element.textContent = '';

    function type() {
        if (!isDeleting && i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else if (!isDeleting && i === text.length) {
            // Pause before deleting
            setTimeout(() => {
                isDeleting = true;
                type();
            }, pauseTime);
        } else if (isDeleting && i > 0) {
            element.textContent = text.substring(0, i - 1);
            i--;
            setTimeout(type, deleteSpeed);
        } else {
            // Start over
            isDeleting = false;
            setTimeout(type, speed);
        }
    }

    type();
}

// Calculate age from a birth date
function calculateAge(birthDate) {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--;
    }

    return age;
}

// Today's diary date
const todayEl = document.getElementById('today');
if (todayEl) {
    todayEl.textContent = new Date().toLocaleDateString('en-GB', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
}

const ageEl = document.getElementById('age');
if (ageEl) {
    ageEl.textContent = `${calculateAge('2002-05-15')} years old`;
}

const typed = document.querySelector('.typed');
if (typed && !prefersReducedMotion) {
    typeWriter(typed, typed.textContent, 110, 60, 2600);
}

// Copy buttons for contact info
document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
        const text = btn.dataset.copy || '';
        const label = btn.dataset.label || 'Copied';
        const original = btn.textContent;

        const fallbackCopy = () => {
            const textarea = document.createElement('textarea');
            textarea.value = text;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
        };

        try {
            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(text);
            } else {
                fallbackCopy();
            }
        } catch (err) {
            fallbackCopy();
        }

        btn.textContent = `${label} copied ✓`;
        btn.classList.add('copied');
        setTimeout(() => {
            btn.textContent = original;
            btn.classList.remove('copied');
        }, 1500);
    });
});

// Reveal entries as they scroll into view, staggering siblings in the same grid
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const siblings = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
        const delay = siblings.length > 1 ? siblings.indexOf(el) * 110 : 0;

        el.style.transitionDelay = `${delay}ms`;
        el.classList.add('in');
        // Clear the delay so hover transitions stay snappy
        setTimeout(() => { el.style.transitionDelay = ''; }, delay + 900);
        revealObserver.unobserve(el);
    });
}, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// Active navigation link highlighting
const navLinks = document.querySelectorAll('.nav-link');
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
    });
}, { rootMargin: '-45% 0px -50% 0px' });

document.querySelectorAll('.entry[id]').forEach((section) => sectionObserver.observe(section));

// Hide broken images
document.querySelectorAll('.polaroid img').forEach((img) => {
    img.addEventListener('error', () => {
        img.style.visibility = 'hidden';
    });
});

// Phone menu: the floating button bottom-right opens the nav as a panel
const nav = document.getElementById('main-nav');
const navToggle = document.querySelector('.nav-toggle');

function setMenuOpen(open) {
    nav.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

navToggle.addEventListener('click', () => setMenuOpen(!nav.classList.contains('open')));

nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenuOpen(false)));

document.addEventListener('click', (e) => {
    if (nav.classList.contains('open') && !nav.contains(e.target) && !navToggle.contains(e.target)) {
        setMenuOpen(false);
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
        setMenuOpen(false);
        navToggle.focus();
    }
});

// Leaves and flowers on the desk can be picked up and moved around
let topLeafZ = 3;

document.querySelectorAll('.decor').forEach((leaf) => {
    let offsetX = 0;
    let offsetY = 0;
    let grabX = 0;
    let grabY = 0;

    leaf.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        leaf.setPointerCapture(e.pointerId);
        grabX = e.clientX - offsetX;
        grabY = e.clientY - offsetY;
        leaf.classList.add('dragging');
        // Once touched, the leaf rests on top of the notebook; stay below the falling leaves and nav
        topLeafZ = Math.min(topLeafZ + 1, 39);
        leaf.style.zIndex = topLeafZ;
    });

    leaf.addEventListener('pointermove', (e) => {
        if (!leaf.classList.contains('dragging')) return;
        offsetX = e.clientX - grabX;
        offsetY = e.clientY - grabY;
        leaf.style.translate = `${offsetX}px ${offsetY}px`;
    });

    const drop = () => leaf.classList.remove('dragging');
    leaf.addEventListener('pointerup', drop);
    leaf.addEventListener('pointercancel', drop);
});

// Console message
console.log('%c> note to self: say hi more often.', 'font-size: 16px; font-weight: bold; color: #a95a37;');
console.log('%cThanks for reading my journal. Feel free to reach out.', 'font-size: 13px; color: #6b6458;');
