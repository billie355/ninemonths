// ===== FLOATING HEARTS BACKGROUND =====
function createFloatingHearts() {
    const heartsBg = document.getElementById('heartsBg');
    const hearts = ['💕', '💗', '💖', '♡', '💞', '🌸', '✨', '💘'];

    function spawnHeart() {
        const heart = document.createElement('span');
        heart.classList.add('floating-heart');
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 20 + 12) + 'px';
        heart.style.animationDuration = (Math.random() * 8 + 6) + 's';
        heart.style.animationDelay = Math.random() * 2 + 's';
        heartsBg.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 16000);
    }

    // Spawn initial hearts
    for (let i = 0; i < 15; i++) {
        setTimeout(spawnHeart, i * 300);
    }

    // Keep spawning
    setInterval(spawnHeart, 800);
}

// ===== SPARKLES IN HERO =====
function createSparkles() {
    const container = document.getElementById('sparkles');
    for (let i = 0; i < 30; i++) {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.animationDelay = Math.random() * 3 + 's';
        sparkle.style.animationDuration = (Math.random() * 2 + 1.5) + 's';
        sparkle.style.width = (Math.random() * 6 + 3) + 'px';
        sparkle.style.height = sparkle.style.width;
        sparkle.style.background = ['#ff69b4', '#ff1493', '#ffb6c1', '#ffc0cb', '#ff85a2'][Math.floor(Math.random() * 5)];
        container.appendChild(sparkle);
    }
}

// ===== SCROLL ANIMATIONS =====
function handleScrollAnimations() {
    const elements = document.querySelectorAll('.letter-card, .photo-card, .milestone-card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(el => observer.observe(el));
}

// ===== BACKGROUND MUSIC ON SCROLL =====
function setupMusic() {
    const music = document.getElementById('bgMusic');
    const indicator = document.getElementById('musicIndicator');
    const clickHeart = document.getElementById('clickHeart');
    let musicStarted = false;

    function startMusic() {
        if (!musicStarted) {
            music.volume = 0.4;
            music.play().then(() => {
                musicStarted = true;
                indicator.classList.add('playing');
                indicator.querySelector('.music-text').textContent = '♪ Now Playing ♪';
                // Hide click text after music starts
                if (clickHeart) {
                    clickHeart.style.transition = 'opacity 0.5s ease';
                    clickHeart.style.opacity = '0';
                    setTimeout(() => {
                        clickHeart.style.display = 'none';
                    }, 500);
                }
            }).catch(err => {
                console.log('Music autoplay prevented:', err);
            });
        }
    }

    // Play music on heart click
    if (clickHeart) {
        clickHeart.addEventListener('click', (e) => {
            e.preventDefault();
            startMusic();
        });
    }

    // Play music on first scroll
    window.addEventListener('scroll', function onFirstScroll() {
        startMusic();
        // Don't remove listener - music might need retry
    }, { passive: true });

    // Also allow click to play/pause
    indicator.addEventListener('click', () => {
        if (music.paused) {
            music.volume = 0.4;
            music.play().then(() => {
                musicStarted = true;
                indicator.classList.add('playing');
                indicator.querySelector('.music-text').textContent = '♪ Now Playing ♪';
            });
        } else {
            music.pause();
            indicator.classList.remove('playing');
            indicator.querySelector('.music-text').textContent = 'Paused 🎵';
        }
    });
}

// ===== FLOATING STICKER CLICK EFFECT =====
function setupSticker() {
    const sticker = document.querySelector('.floating-sticker');

    if (sticker) {
        sticker.addEventListener('click', () => {
            // Spawn hearts around sticker
            for (let i = 0; i < 8; i++) {
                const heart = document.createElement('span');
                heart.textContent = ['💕', '💖', '💗', '✨', '🌸', '💝', '💞'][Math.floor(Math.random() * 7)];
                heart.style.position = 'fixed';
                heart.style.bottom = (60 + Math.random() * 80) + 'px';
                heart.style.right = (60 + Math.random() * 80) + 'px';
                heart.style.fontSize = '24px';
                heart.style.pointerEvents = 'none';
                heart.style.zIndex = '1001';
                heart.style.transition = 'all 1.5s ease-out';
                heart.style.opacity = '1';
                document.body.appendChild(heart);

                requestAnimationFrame(() => {
                    heart.style.bottom = (200 + Math.random() * 200) + 'px';
                    heart.style.right = (Math.random() * 200) + 'px';
                    heart.style.opacity = '0';
                    heart.style.transform = 'scale(0.3) rotate(' + (Math.random() * 360) + 'deg)';
                });

                setTimeout(() => heart.remove(), 1500);
            }
        });
    }
}

// ===== PARALLAX EFFECT =====
function setupParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero-content');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.3}px)`;
            hero.style.opacity = 1 - (scrolled / 700);
        }
    }, { passive: true });
}

// ===== INITIALIZE EVERYTHING =====
document.addEventListener('DOMContentLoaded', () => {
    createFloatingHearts();
    createSparkles();
    handleScrollAnimations();
    setupMusic();
    setupSticker();
    setupParallax();
});
