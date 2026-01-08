// Typewriter effect with loop
function typeWriter(element, text, speed = 100, deleteSpeed = 50, pauseTime = 2000) {
    let i = 0;
    let isDeleting = false;
    element.textContent = '';
    element.classList.add('typewriter');
    
    function type() {
        if (!isDeleting && i < text.length) {
            // Typing
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else if (!isDeleting && i === text.length) {
            // Pause before deleting
            element.classList.add('typing-done');
            setTimeout(() => {
                element.classList.remove('typing-done');
                isDeleting = true;
                type();
            }, pauseTime);
        } else if (isDeleting && i > 0) {
            // Deleting
            element.textContent = text.substring(0, i - 1);
            i--;
            setTimeout(type, deleteSpeed);
        } else if (isDeleting && i === 0) {
            // Start over
            isDeleting = false;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Calculate and display age automatically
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

// Update age on page load
document.addEventListener('DOMContentLoaded', () => {
    // Typewriter effect for hero subtitle
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) {
        const originalText = heroSubtitle.textContent;
        typeWriter(heroSubtitle, originalText, 100);
    }
    
    const ageElement = document.getElementById('age');
    if (ageElement) {
        const age = calculateAge('2002-05-15');
        ageElement.textContent = `${age} years old`;
    }

    // Copy buttons for contact info
    const copyButtons = document.querySelectorAll('.copy-btn');
    copyButtons.forEach((btn) => {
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
                btn.textContent = `${label} copied!`;
                btn.classList.add('copied');
                setTimeout(() => {
                    btn.textContent = original;
                    btn.classList.remove('copied');
                }, 1500);
            } catch (err) {
                fallbackCopy();
                btn.textContent = 'Copied';
                setTimeout(() => {
                    btn.textContent = original;
                }, 1500);
            }
        });
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background change on scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(0, 0, 0, 0.8)';
        navbar.style.backdropFilter = 'blur(20px)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.05)';
        navbar.style.backdropFilter = 'blur(10px)';
    }
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections and cards
document.querySelectorAll('.section, .glass-card, .skill-item, .project-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Contact form submission
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const message = contactForm.querySelector('textarea').value;
        
        // Here you can add your form submission logic
        // For now, just show a success message
        alert(`Thank you ${name}! We have received your message.\n\nEmail: ${email}\nMessage: ${message}`);
        
        // Reset form
        contactForm.reset();
    });
}

// Active navigation link highlighting
const sections = document.querySelectorAll('.section, .hero');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href').substring(1) === current) {
            link.style.color = 'var(--primary-color)';
        }
    });
});

// Parallax effect for background shapes
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const shapes = document.querySelectorAll('.shape');
    
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.05;
        shape.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Add cursor trail effect (optional)
document.addEventListener('mousemove', (e) => {
    const x = e.clientX;
    const y = e.clientY;
    
    // You can add custom cursor effects here if desired
});

// Profile image error handling
const profileImg = document.querySelector('.profile-image img');
if (profileImg) {
    profileImg.addEventListener('error', function() {
        this.style.display = 'none';
    });
}

// Project images error handling
const projectImgs = document.querySelectorAll('.project-image img');
projectImgs.forEach(img => {
    img.addEventListener('error', function() {
        this.style.display = 'none';
    });
});

// Console message
console.log('%c👋 Hello!', 'font-size: 20px; font-weight: bold; color: #6366f1;');
console.log('%cWelcome to my Portfolio', 'font-size: 14px; color: #8b5cf6;');
console.log('%c🚀 Interested in working together? Feel free to reach out!', 'font-size: 12px; color: #14b8a6;');
