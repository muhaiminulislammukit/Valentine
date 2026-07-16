// ==================== ROMANTIC WEBSITE FOR DR. TANIA AFROGE ====================
// Created with ❤️ 

document.addEventListener('DOMContentLoaded', function() {
    // ==================== CONFIGURATION ====================
    const CONFIG = {
        password: 'iloveyou',
        musicVolume: 0.3,
        heartCount: 30,
        rainDrops: 50
    };

    // ==================== DOM ELEMENTS ====================
    const elements = {
        loginPage: document.getElementById('login-page'),
        mainWebsite: document.getElementById('main-website'),
        loginForm: document.getElementById('login-form'),
        passwordInput: document.getElementById('password-input'),
        errorMessage: document.getElementById('error-message'),
        navToggle: document.getElementById('nav-toggle'),
        navLinks: document.getElementById('nav-links'),
        musicControl: document.getElementById('music-control'),
        bgMusic: document.getElementById('bg-music'),
        heartsContainer: document.getElementById('hearts-container'),
        rainContainer: document.getElementById('rain-container'),
        lightbox: document.getElementById('lightbox'),
        navbar: document.querySelector('.navbar')
    };

    // ==================== LOGIN SYSTEM ====================
    class LoginSystem {
        constructor() {
            this.init();
        }

        init() {
            // Check if already logged in (session storage)
            if (sessionStorage.getItem('taniaLoveLoggedIn') === 'true') {
                this.showMainWebsite();
            }

            elements.loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }

        handleLogin(e) {
            e.preventDefault();
            const password = elements.passwordInput.value.toLowerCase().trim();

            if (password === CONFIG.password) {
                this.loginSuccess();
            } else {
                this.loginFailed();
            }
        }

        loginSuccess() {
            sessionStorage.setItem('taniaLoveLoggedIn', 'true');
            
            // Add success animation
            elements.loginPage.style.animation = 'fadeOut 1s ease forwards';
            
            setTimeout(() => {
                this.showMainWebsite();
            }, 1000);
        }

        loginFailed() {
            const romanticErrors = [
                "Oh no! That's not our secret password, my love 💔",
                "Incorrect password... Are you really my Tania? 🥺",
                "Wrong password, sweetheart. Try again! 💕",
                "That's not it, my queen. Remember our special word? 👑",
                "Oops! Only my Tania knows the password 💝"
            ];

            const randomError = romanticErrors[Math.floor(Math.random() * romanticErrors.length)];
            elements.errorMessage.textContent = randomError;
            elements.errorMessage.classList.add('show');

            // Shake animation
            elements.passwordInput.style.animation = 'shake 0.5s ease';
            setTimeout(() => {
                elements.passwordInput.style.animation = '';
            }, 500);

            // Clear error after 3 seconds
            setTimeout(() => {
                elements.errorMessage.classList.remove('show');
            }, 3000);
        }

        showMainWebsite() {
            elements.loginPage.style.display = 'none';
            elements.mainWebsite.classList.remove('hidden');
            elements.mainWebsite.style.animation = 'fadeIn 1s ease';
            
            // Initialize all features
            initializeFeatures();
        }
    }

    // ==================== FLOATING HEARTS ====================
    class FloatingHearts {
        constructor() {
            this.hearts = ['❤️', '💕', '💗', '💖', '💝', '💓', '💞', '💘', '🌹', '✨'];
            this.init();
        }

        init() {
            // Create initial hearts
            for (let i = 0; i < CONFIG.heartCount; i++) {
                setTimeout(() => this.createHeart(), i * 200);
            }

            // Continue creating hearts
            setInterval(() => this.createHeart(), 3000);
        }

        createHeart() {
            const heart = document.createElement('div');
            heart.className = 'floating-bg-heart';
            heart.textContent = this.hearts[Math.floor(Math.random() * this.hearts.length)];
            
            // Random properties
            const size = Math.random() * 20 + 15;
            const left = Math.random() * 100;
            const duration = Math.random() * 10 + 10;
            const delay = Math.random() * 5;

            heart.style.cssText = `
                left: ${left}%;
                font-size: ${size}px;
                animation-duration: ${duration}s;
                animation-delay: ${delay}s;
            `;

            elements.heartsContainer.appendChild(heart);

            // Remove after animation
            setTimeout(() => {
                heart.remove();
            }, (duration + delay) * 1000);
        }
    }

    // ==================== RAIN EFFECT (for missing section) ====================
    class RainEffect {
        constructor() {
            this.init();
        }

        init() {
            if (!elements.rainContainer) return;

            for (let i = 0; i < CONFIG.rainDrops; i++) {
                this.createRainDrop();
            }
        }

        createRainDrop() {
            const drop = document.createElement('div');
            drop.className = 'rain-drop';
            
            const left = Math.random() * 100;
            const duration = Math.random() * 1 + 0.5;
            const delay = Math.random() * 2;
            const opacity = Math.random() * 0.3 + 0.1;

            drop.style.cssText = `
                left: ${left}%;
                animation-duration: ${duration}s;
                animation-delay: ${delay}s;
                opacity: ${opacity};
            `;

            elements.rainContainer.appendChild(drop);
        }
    }

    // ==================== MUSIC CONTROL ====================
    class MusicControl {
        constructor() {
            this.isPlaying = false;
            this.init();
        }

        init() {
            elements.bgMusic.volume = CONFIG.musicVolume;
            
            elements.musicControl.addEventListener('click', () => this.toggleMusic());
            
            // Try to autoplay (may be blocked by browser)
            this.tryAutoplay();
        }

        tryAutoplay() {
            const playPromise = elements.bgMusic.play();

            if (playPromise !== undefined) {
                playPromise.then(() => {
                    this.isPlaying = true;
                    elements.musicControl.classList.remove('paused');
                }).catch(() => {
                    this.isPlaying = false;
                    elements.musicControl.classList.add('paused');
                });
            }
        }

        toggleMusic() {
            if (this.isPlaying) {
                elements.bgMusic.pause();
                elements.musicControl.classList.add('paused');
            } else {
                elements.bgMusic.play();
                elements.musicControl.classList.remove('paused');
            }
            this.isPlaying = !this.isPlaying;
        }
    }

    // ==================== NAVIGATION ====================
    class Navigation {
        constructor() {
            this.init();
        }

        init() {
            // Mobile menu toggle
            elements.navToggle.addEventListener('click', () => {
                elements.navToggle.classList.toggle('active');
                elements.navLinks.classList.toggle('active');
            });

            // Close menu when clicking a link
            const navLinks = document.querySelectorAll('.nav-link');
            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    elements.navToggle.classList.remove('active');
                    elements.navLinks.classList.remove('active');
                    
                    // Update active link
                    navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                });
            });

            // Navbar scroll effect
            window.addEventListener('scroll', () => {
                if (window.scrollY > 100) {
                    elements.navbar.classList.add('scrolled');
                } else {
                    elements.navbar.classList.remove('scrolled');
                }
            });

            // Smooth scroll with offset
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', (e) => {
                    e.preventDefault();
                    const target = document.querySelector(anchor.getAttribute('href'));
                    if (target) {
                        const offset = 80;
                        const targetPosition = target.offsetTop - offset;
                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                    }
                });
            });

            // Update active nav link on scroll
            this.setupScrollSpy();
        }

        setupScrollSpy() {
            const sections = document.querySelectorAll('.section');
            const navLinks = document.querySelectorAll('.nav-link');

            window.addEventListener('scroll', () => {
                let current = '';

                sections.forEach(section => {
                    const sectionTop = section.offsetTop - 150;
                    if (window.scrollY >= sectionTop) {
                        current = section.getAttribute('id');
                    }
                });

                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${current}`) {
                        link.classList.add('active');
                    }
                });
            });
        }
    }

    // ==================== SCROLL ANIMATIONS ====================
    class ScrollAnimations {
        constructor() {
            this.init();
        }

        init() {
            const observerOptions = {
                root: null,
                rootMargin: '0px',
                threshold: 0.1
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            }, observerOptions);

            // Observe all animated elements
            const animatedElements = document.querySelectorAll(
                '.fade-in-up, .fade-in-left, .fade-in-right, .pulse-in'
            );

            animatedElements.forEach(el => observer.observe(el));
        }
    }

    // ==================== GALLERY & LIGHTBOX ====================
    class Gallery {
        constructor() {
            this.init();
            this.initPhotoUpload();
            this.initPlaceholderClick();
            this.loadPlaceholderPhotos();
        }

        init() {
            this.setupLightbox();
        }

        initPlaceholderClick() {
            // Allow clicking on placeholder items to add photos
            const galleryGrid = document.getElementById('gallery-grid');
            
            galleryGrid.addEventListener('click', (e) => {
                const placeholder = e.target.closest('.placeholder-image');
                const galleryItem = e.target.closest('.gallery-item');
                
                if (placeholder && galleryItem && !galleryItem.classList.contains('dynamic-photo')) {
                    // Create a file input for this specific placeholder
                    const input = document.createElement('input');
                    input.type = 'file';
                    input.accept = 'image/*';
                    input.style.display = 'none';
                    
                    input.addEventListener('change', (event) => {
                        const file = event.target.files[0];
                        if (file && file.type.startsWith('image/')) {
                            this.replaceplaceholder(galleryItem, file);
                        }
                        input.remove();
                    });
                    
                    document.body.appendChild(input);
                    input.click();
                }
            });
        }

        replaceplaceholder(galleryItem, file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const img = galleryItem.querySelector('img.gallery-image');
                const placeholder = galleryItem.querySelector('.placeholder-image');
                
                if (img) {
                    img.src = e.target.result;
                    img.style.display = 'block';
                }
                if (placeholder) {
                    placeholder.style.display = 'none';
                }
                
                // Mark as having a real photo
                galleryItem.classList.add('has-photo');
                
                // Save to localStorage
                this.savePlaceholderPhotos();
            };
            reader.readAsDataURL(file);
        }

        savePlaceholderPhotos() {
            const photoData = {};
            document.querySelectorAll('.gallery-item.has-photo').forEach(item => {
                const category = item.dataset.category;
                const img = item.querySelector('img.gallery-image');
                if (category && img && img.src.startsWith('data:')) {
                    photoData[category] = img.src;
                }
            });
            localStorage.setItem('taniaPlaceholderPhotos', JSON.stringify(photoData));
        }

        loadPlaceholderPhotos() {
            const saved = localStorage.getItem('taniaPlaceholderPhotos');
            if (saved) {
                const photoData = JSON.parse(saved);
                Object.keys(photoData).forEach(category => {
                    const item = document.querySelector(`.gallery-item[data-category="${category}"]`);
                    if (item) {
                        const img = item.querySelector('img.gallery-image');
                        const placeholder = item.querySelector('.placeholder-image');
                        if (img) {
                            img.src = photoData[category];
                            img.style.display = 'block';
                        }
                        if (placeholder) {
                            placeholder.style.display = 'none';
                        }
                        item.classList.add('has-photo');
                    }
                });
            }
        }

        setupLightbox() {
            const lightbox = elements.lightbox;
            const lightboxClose = document.querySelector('.lightbox-close');

            // Use event delegation for gallery items
            document.getElementById('gallery-grid').addEventListener('click', (e) => {
                const galleryItem = e.target.closest('.gallery-item');
                const viewBtn = e.target.closest('.view-btn');
                const deleteBtn = e.target.closest('.delete-photo-btn');

                if (deleteBtn) {
                    e.stopPropagation();
                    this.deletePhoto(galleryItem);
                    return;
                }

                if (galleryItem && (viewBtn || e.target.closest('.gallery-overlay'))) {
                    const title = galleryItem.querySelector('h4')?.textContent || 'Our Memory';
                    const description = galleryItem.querySelector('.gallery-overlay p')?.textContent || 'A Beautiful Moment';
                    const img = galleryItem.querySelector('img.gallery-image');

                    document.querySelector('.lightbox-title').textContent = title;
                    document.querySelector('.lightbox-description').textContent = description;

                    // If there's a real image, show it in lightbox
                    const lightboxPlaceholder = document.querySelector('.lightbox-placeholder');
                    if (img && img.style.display !== 'none') {
                        lightboxPlaceholder.innerHTML = `<img src="${img.src}" alt="${title}" style="max-width:100%; max-height:70vh; border-radius:15px;">`;
                    } else {
                        lightboxPlaceholder.innerHTML = `<i class="fas fa-heart"></i><p>Our Beautiful Memory</p>`;
                    }

                    lightbox.classList.add('active');
                    document.body.style.overflow = 'hidden';
                }
            });

            lightboxClose.addEventListener('click', () => this.closeLightbox());

            lightbox.addEventListener('click', (e) => {
                if (e.target === lightbox) {
                    this.closeLightbox();
                }
            });

            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && lightbox.classList.contains('active')) {
                    this.closeLightbox();
                }
            });
        }

        initPhotoUpload() {
            const photoInput = document.getElementById('photo-input');
            if (!photoInput) return;

            photoInput.addEventListener('change', (e) => {
                const files = Array.from(e.target.files);
                files.forEach(file => {
                    if (file.type.startsWith('image/')) {
                        this.addPhoto(file);
                    }
                });
                photoInput.value = ''; // Reset input
            });
        }

        addPhoto(file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const galleryGrid = document.getElementById('gallery-grid');
                const photoId = 'photo-' + Date.now() + Math.random().toString(36).substr(2, 9);

                const galleryItem = document.createElement('div');
                galleryItem.className = 'gallery-item dynamic-photo';
                galleryItem.id = photoId;
                galleryItem.innerHTML = `
                    <img src="${e.target.result}" alt="Our Memory" class="gallery-image">
                    <button class="delete-photo-btn" title="Delete Photo">
                        <i class="fas fa-trash"></i>
                    </button>
                    <div class="gallery-overlay">
                        <h4>💕 Our Memory</h4>
                        <p>A Beautiful Moment Together</p>
                        <button class="view-btn"><i class="fas fa-expand"></i></button>
                    </div>
                `;

                galleryGrid.appendChild(galleryItem);

                // Save to localStorage
                this.savePhotos();
            };
            reader.readAsDataURL(file);
        }

        deletePhoto(galleryItem) {
            if (galleryItem && galleryItem.classList.contains('dynamic-photo')) {
                galleryItem.style.animation = 'popIn 0.3s ease reverse';
                setTimeout(() => {
                    galleryItem.remove();
                    this.savePhotos();
                }, 300);
            }
        }

        savePhotos() {
            const dynamicPhotos = document.querySelectorAll('.gallery-item.dynamic-photo img');
            const photos = Array.from(dynamicPhotos).map(img => img.src);
            localStorage.setItem('taniaGalleryPhotos', JSON.stringify(photos));
        }

        loadSavedPhotos() {
            const saved = localStorage.getItem('taniaGalleryPhotos');
            if (saved) {
                const photos = JSON.parse(saved);
                photos.forEach(src => {
                    const galleryGrid = document.getElementById('gallery-grid');
                    const photoId = 'photo-' + Date.now() + Math.random().toString(36).substr(2, 9);

                    const galleryItem = document.createElement('div');
                    galleryItem.className = 'gallery-item dynamic-photo';
                    galleryItem.id = photoId;
                    galleryItem.innerHTML = `
                        <img src="${src}" alt="Our Memory" class="gallery-image">
                        <button class="delete-photo-btn" title="Delete Photo">
                            <i class="fas fa-trash"></i>
                        </button>
                        <div class="gallery-overlay">
                            <h4>💕 Our Memory</h4>
                            <p>A Beautiful Moment Together</p>
                            <button class="view-btn"><i class="fas fa-expand"></i></button>
                        </div>
                    `;

                    galleryGrid.appendChild(galleryItem);
                });
            }
        }

        closeLightbox() {
            elements.lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    // ==================== TYPEWRITER EFFECT ====================
    class TypewriterEffect {
        constructor(element, text, speed = 50) {
            this.element = element;
            this.text = text;
            this.speed = speed;
            this.index = 0;
        }

        start() {
            this.element.textContent = '';
            this.type();
        }

        type() {
            if (this.index < this.text.length) {
                this.element.textContent += this.text.charAt(this.index);
                this.index++;
                setTimeout(() => this.type(), this.speed);
            }
        }
    }

    // ==================== SPECIAL EFFECTS ====================
    class SpecialEffects {
        constructor() {
            this.init();
        }

        init() {
            // Parallax effect on home section
            window.addEventListener('scroll', () => {
                const homeSection = document.querySelector('.home-section');
                if (homeSection) {
                    const scrolled = window.scrollY;
                    homeSection.style.backgroundPositionY = `${scrolled * 0.5}px`;
                }
            });

            // Add sparkle effect on click
            document.addEventListener('click', (e) => {
                this.createSparkle(e.clientX, e.clientY);
            });
        }

        createSparkle(x, y) {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = '✨';
            sparkle.style.cssText = `
                position: fixed;
                left: ${x}px;
                top: ${y}px;
                font-size: 20px;
                pointer-events: none;
                z-index: 9999;
                animation: sparkleAnim 0.8s ease forwards;
            `;

            document.body.appendChild(sparkle);

            setTimeout(() => sparkle.remove(), 800);
        }
    }

    // Add sparkle animation CSS
    const sparkleStyle = document.createElement('style');
    sparkleStyle.textContent = `
        @keyframes sparkleAnim {
            0% { transform: scale(0) rotate(0deg); opacity: 1; }
            50% { transform: scale(1.5) rotate(180deg); opacity: 1; }
            100% { transform: scale(0) rotate(360deg); opacity: 0; }
        }
        @keyframes fadeOut {
            to { opacity: 0; }
        }
    `;
    document.head.appendChild(sparkleStyle);

    // ==================== INITIALIZE ALL FEATURES ====================
    function initializeFeatures() {
        new FloatingHearts();
        new RainEffect();
        new MusicControl();
        new Navigation();
        new ScrollAnimations();
        const gallery = new Gallery();
        gallery.loadSavedPhotos(); // Load previously added photos
        new SpecialEffects();

        // Typewriter effect on subtitle
        const subtitle = document.querySelector('.subtitle');
        if (subtitle) {
            const originalText = subtitle.textContent;
            setTimeout(() => {
                const typewriter = new TypewriterEffect(subtitle, originalText, 50);
                typewriter.start();
            }, 1500);
        }

        console.log('💕 Website loaded with love for Dr. Tania Afroge 💕');
    }

    // ==================== START THE MAGIC ====================
    new LoginSystem();

    // Preload effects for login page
    new FloatingHearts();
});

// ==================== CONSOLE LOVE MESSAGE ====================
console.log(`
    ╔═══════════════════════════════════════════╗
    ║                                           ║
    ║   💕 This Website is Made with Love 💕    ║
    ║                                           ║
    ║      For the Most Beautiful Person:       ║
    ║         Dr. Tania Afroge 👑              ║
    ║                                           ║
    ║          Forever & Always ❤️              ║
    ║                                           ║
    ╚═══════════════════════════════════════════╝
`);
