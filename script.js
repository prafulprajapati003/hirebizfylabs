// Counter Animation
function animateCounters() {
    document.querySelectorAll('.stat-item h3').forEach(el => {
        const target = parseInt(el.getAttribute('data-target'));
        let count = 0;
        const step = target / 50;
        const timer = setInterval(() => {
            count += step;
            if (count >= target) {
                el.textContent = target + (target === 98 ? '%' : '');
                clearInterval(timer);
            } else {
                el.textContent = Math.floor(count);
            }
        }, 25);
    });
}

// Form Handling
document.getElementById('apply-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const success = document.getElementById('success-message');
    success.style.display = 'block';
    this.reset();
    setTimeout(() => success.style.display = 'none', 6000);
});

// Scroll trigger for counters
let triggered = false;
window.addEventListener('scroll', () => {
    if (!triggered && window.scrollY > 400) {
        triggered = true;
        animateCounters();
    }
});

// Reveal animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.glass').forEach(card => {
    card.style.transition = 'all 0.7s cubic-bezier(0.4, 0, 0.2, 1)';
    card.style.opacity = '0';
    card.style.transform = 'translateY(40px)';
    observer.observe(card);
});
