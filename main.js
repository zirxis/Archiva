// Archiva Platform - Main JavaScript File

// Global variables
let currentLanguage = 'ar';
let currentTheme = 'light';

// Language translations
const translations = {
    ar: {
        heroTitle: 'حماية الملكية الفكرية',
        heroSubtitle: 'أرشيفا - منصتك الآمنة لحماية الإبداع',
        startNow: 'ابدأ الآن - سجل عملك',
        browseLibrary: 'تصفح المكتبة',
        featuresTitle: 'لماذا تختار أرشيفا؟',
        howItWorksTitle: 'كيف تعمل المنصة؟',
        latestWorks: 'أحدث الأعمال',
        trustTitle: 'ثقة المبدعين',
        protectedWorks: 'عمل محمي',
        registeredCreators: 'مبدع مسجل',
        securityRate: 'نسبة الأمان',
        satisfaction: 'نسبة الرضا',
        support: 'دعم فني',
        seconds: 'ثانية',
        home: 'الرئيسية',
        features: 'المميزات',
        howItWorks: 'كيفية العمل',
        marketplace: 'المكتبة',
        registerWork: 'تسجيل العمل',
        maximumProtection: 'حماية قصوى',
        legalProof: 'إثبات قانوني',
        globalMarket: 'سوق عالمي',
        fastEasy: 'سريع وسهل',
        step1: 'سجل حسابك',
        step2: 'ارفع عملك',
        step3: 'احصل على الحماية',
        step4: 'اعرض واربح',
        viewDetails: 'عرض التفاصيل',
        browseAllWorks: 'تصفح جميع الأعمال',
        available24_7: 'متاح على مدار الساعة',
        protectionTime: 'متوسط وقت حماية العمل',
        creatorsTrust: 'من المبدعين عن خدماتنا',
        platformDescription: 'منصة متكاملة لحماية الملكية الفكرية باستخدام أحدث تقنيات البلوكشين والتشفير',
        worksDescription: 'استكشف أحدث الأعمال المحمية والمتاحة للترخيص',
        trustDescription: 'انضم إلى آلاف المبدعين الذين يثقون بأرشيفا لحماية أعمالهم'
    },
    fr: {
        heroTitle: 'Protection de la Propriété Intellectuelle',
        heroSubtitle: 'Archiva - Votre plateforme sécurisée pour la protection créative',
        startNow: 'Commencez - Enregistrez votre œuvre',
        browseLibrary: 'Parcourir la bibliothèque',
        featuresTitle: 'Pourquoi choisir Archiva ?',
        howItWorksTitle: 'Comment ça marche ?',
        latestWorks: 'Dernières œuvres',
        trustTitle: 'Confiance des créateurs',
        protectedWorks: 'Œuvres protégées',
        registeredCreators: 'Créateurs enregistrés',
        securityRate: 'Taux de sécurité',
        satisfaction: 'Taux de satisfaction',
        support: 'Support technique',
        seconds: 'secondes',
        home: 'Accueil',
        features: 'Fonctionnalités',
        howItWorks: 'Comment ça marche',
        marketplace: 'Bibliothèque',
        registerWork: 'Enregistrer l\'œuvre',
        maximumProtection: 'Protection maximale',
        legalProof: 'Preuve légale',
        globalMarket: 'Marché mondial',
        fastEasy: 'Rapide et facile',
        step1: 'Créez votre compte',
        step2: 'Téléchargez votre œuvre',
        step3: 'Obtenez la protection',
        step4: 'Affichez et gagnez',
        viewDetails: 'Voir les détails',
        browseAllWorks: 'Parcourir toutes les œuvres',
        available24_7: 'Disponible 24/7',
        protectionTime: 'Temps moyen de protection',
        creatorsTrust: 'des créateurs satisfaits',
        platformDescription: 'Plateforme intégrée pour la protection de la propriété intellectuelle utilisant les dernières technologies blockchain et cryptage',
        worksDescription: 'Découvrez les dernières œuvres protégées et disponibles pour licence',
        trustDescription: 'Rejoignez des milliers de créateurs qui font confiance à Archiva pour protéger leurs œuvres'
    },
    en: {
        heroTitle: 'Intellectual Property Protection',
        heroSubtitle: 'Archiva - Your secure platform for creative protection',
        startNow: 'Start Now - Register Your Work',
        browseLibrary: 'Browse Library',
        featuresTitle: 'Why Choose Archiva?',
        howItWorksTitle: 'How It Works',
        latestWorks: 'Latest Works',
        trustTitle: 'Creators Trust',
        protectedWorks: 'Protected Works',
        registeredCreators: 'Registered Creators',
        securityRate: 'Security Rate',
        satisfaction: 'Satisfaction Rate',
        support: 'Technical Support',
        seconds: 'seconds',
        home: 'Home',
        features: 'Features',
        howItWorks: 'How It Works',
        marketplace: 'Library',
        registerWork: 'Register Work',
        maximumProtection: 'Maximum Protection',
        legalProof: 'Legal Proof',
        globalMarket: 'Global Market',
        fastEasy: 'Fast & Easy',
        step1: 'Register Account',
        step2: 'Upload Your Work',
        step3: 'Get Protection',
        step4: 'Display & Earn',
        viewDetails: 'View Details',
        browseAllWorks: 'Browse All Works',
        available24_7: 'Available 24/7',
        protectionTime: 'Average Protection Time',
        creatorsTrust: 'of creators satisfied',
        platformDescription: 'Integrated platform for intellectual property protection using latest blockchain and encryption technologies',
        worksDescription: 'Explore latest protected works available for licensing',
        trustDescription: 'Join thousands of creators who trust Archiva to protect their works'
    }
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Initialize theme
    initializeTheme();
    
    // Initialize language
    initializeLanguage();
    
    // Initialize animations
    initializeAnimations();
    
    // Initialize carousel
    initializeCarousel();
    
    // Initialize scroll animations
    initializeScrollAnimations();
    
    // Initialize counters
    initializeCounters();
    
    // Initialize event listeners
    initializeEventListeners();
    
    // Initialize typed text effect
    initializeTypedText();
}

function initializeTheme() {
    const savedTheme = localStorage.getItem('archiva-theme') || 'light';
    setTheme(savedTheme);
}

function initializeLanguage() {
    const savedLang = localStorage.getItem('archiva-language') || 'ar';
    setLanguage(savedLang);
}

function initializeAnimations() {
    // Animate hero title
    anime({
        targets: '#heroTitle',
        opacity: [0, 1],
        translateY: [50, 0],
        duration: 1000,
        easing: 'easeOutExpo',
        delay: 500
    });
    
    // Animate feature cards
    anime({
        targets: '.card-hover',
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 800,
        delay: anime.stagger(200),
        easing: 'easeOutExpo'
    });
}

function initializeCarousel() {
    if (document.getElementById('works-carousel')) {
        new Splide('#works-carousel', {
            type: 'loop',
            perPage: 3,
            perMove: 1,
            gap: '2rem',
            autoplay: true,
            interval: 4000,
            breakpoints: {
                768: {
                    perPage: 1,
                },
                1024: {
                    perPage: 2,
                }
            }
        }).mount();
    }
}

function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

function initializeCounters() {
    const counters = document.querySelectorAll('.stats-counter');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.dataset.target);
                animateCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => {
        observer.observe(counter);
    });
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const duration = 2000;
    const stepTime = duration / 100;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, stepTime);
}

function initializeEventListeners() {
    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Language toggle
    const langToggle = document.getElementById('langToggle');
    const langDropdown = document.getElementById('langDropdown');
    
    if (langToggle) {
        langToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            langDropdown.classList.toggle('show');
        });
    }
    
    // Language options
    document.querySelectorAll('.lang-option').forEach(option => {
        option.addEventListener('click', (e) => {
            const lang = e.target.dataset.lang;
            setLanguage(lang);
            langDropdown.classList.remove('show');
        });
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', () => {
        langDropdown.classList.remove('show');
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Button hover effects
    document.querySelectorAll('.btn-primary, .btn-secondary').forEach(button => {
        button.addEventListener('mouseenter', function() {
            anime({
                targets: this,
                scale: 1.05,
                duration: 200,
                easing: 'easeOutQuad'
            });
        });
        
        button.addEventListener('mouseleave', function() {
            anime({
                targets: this,
                scale: 1,
                duration: 200,
                easing: 'easeOutQuad'
            });
        });
    });
    
    // Feature cards hover effects
    document.querySelectorAll('.card-hover').forEach(card => {
        card.addEventListener('mouseenter', function() {
            anime({
                targets: this.querySelector('.feature-icon'),
                rotate: '360deg',
                duration: 600,
                easing: 'easeOutQuad'
            });
        });
    });
    
    // Work cards hover effects
    document.querySelectorAll('.work-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            anime({
                targets: this,
                scale: 1.02,
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
        
        card.addEventListener('mouseleave', function() {
            anime({
                targets: this,
                scale: 1,
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
    });
}

function initializeTypedText() {
    const typedElement = document.getElementById('typed-text');
    if (typedElement) {
        const messages = {
            ar: ['أرشيفا - منصتك الآمنة لحماية الإبداع', 'احمِ عملك باستخدام تقنية البلوكشين', 'سجل، احمِ، واربح من إبداعاتك'],
            fr: ['Archiva - Votre plateforme sécurisée pour la protection créative', 'Protégez votre travail avec la technologie blockchain', 'Enregistrez, protégez et gagnez de vos créations'],
            en: ['Archiva - Your secure platform for creative protection', 'Protect your work using blockchain technology', 'Register, protect, and earn from your creations']
        };
        
        new Typed('#typed-text', {
            strings: messages[currentLanguage],
            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 2000,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });
    }
}

function setTheme(theme) {
    currentTheme = theme;
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('archiva-theme', theme);
}

function toggleTheme() {
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
}

function setLanguage(lang) {
    currentLanguage = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('archiva-language', lang);
    
    // Update language text
    document.querySelector('.lang-text').textContent = {
        ar: 'العربية',
        fr: 'Français',
        en: 'English'
    }[lang];
    
    // Update all translatable elements
    updateLanguageContent();
}

function updateLanguageContent() {
    const t = translations[currentLanguage];
    
    // Update navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        const href = link.getAttribute('href');
        if (href === '#home') link.textContent = t.home;
        if (href === '#features') link.textContent = t.features;
        if (href === '#how-it-works') link.textContent = t.howItWorks;
        if (href === '#marketplace') link.textContent = t.marketplace;
    });
    
    // Update hero section
    const heroTitle = document.getElementById('heroTitle');
    if (heroTitle) heroTitle.textContent = t.heroTitle;
    
    // Update buttons
    document.querySelectorAll('a[href="register.html"]').forEach(btn => {
        if (btn.textContent.includes('ابدأ') || btn.textContent.includes('Start') || btn.textContent.includes('Commencez')) {
            btn.textContent = t.startNow;
        }
    });
    
    document.querySelectorAll('a[href="marketplace.html"]').forEach(btn => {
        if (btn.textContent.includes('تصفح') || btn.textContent.includes('Browse') || btn.textContent.includes('Parcourir')) {
            btn.textContent = t.browseLibrary;
        }
    });
    
    // Update section titles
    const featuresTitle = document.querySelector('#features h2');
    if (featuresTitle) featuresTitle.textContent = t.featuresTitle;
    
    const howItWorksTitle = document.querySelector('#how-it-works h2');
    if (howItWorksTitle) howItWorksTitle.textContent = t.howItWorksTitle;
    
    const latestWorksTitle = document.querySelector('#marketplace h2');
    if (latestWorksTitle) latestWorksTitle.textContent = t.latestWorks;
    
    const trustTitle = document.querySelector('section:nth-last-of-type(2) h2');
    if (trustTitle) trustTitle.textContent = t.trustTitle;
    
    // Update stats
    document.querySelectorAll('.stats-counter').forEach((counter, index) => {
        const siblings = counter.parentElement.querySelectorAll('div');
        if (siblings.length > 1) {
            const label = siblings[1];
            if (index === 0) label.textContent = t.protectedWorks;
            if (index === 1) label.textContent = t.registeredCreators;
            if (index === 2) label.textContent = t.securityRate + '%';
        }
    });
    
    // Update feature cards
    const featureCards = document.querySelectorAll('.card-hover');
    if (featureCards.length >= 4) {
        featureCards[0].querySelector('h3').textContent = t.maximumProtection;
        featureCards[1].querySelector('h3').textContent = t.legalProof;
        featureCards[2].querySelector('h3').textContent = t.globalMarket;
        featureCards[3].querySelector('h3').textContent = t.fastEasy;
    }
    
    // Update how it works steps
    const steps = document.querySelectorAll('#how-it-works .text-center h3');
    if (steps.length >= 4) {
        steps[0].textContent = t.step1;
        steps[1].textContent = t.step2;
        steps[2].textContent = t.step3;
        steps[3].textContent = t.step4;
    }
    
    // Update reinitialize typed text for new language
    if (document.getElementById('typed-text')) {
        initializeTypedText();
    }
}

// Utility functions
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-6 z-50 p-4 rounded-lg shadow-lg max-w-sm ${
        type === 'success' ? 'bg-green-500 text-white' :
        type === 'error' ? 'bg-red-500 text-white' :
        'bg-blue-500 text-white'
    }`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    anime({
        targets: notification,
        translateX: [300, 0],
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutQuad'
    });
    
    // Remove after 3 seconds
    setTimeout(() => {
        anime({
            targets: notification,
            translateX: 300,
            opacity: 0,
            duration: 300,
            easing: 'easeInQuad',
            complete: () => {
                document.body.removeChild(notification);
            }
        });
    }, 3000);
}

// Simulate file hashing for demonstration
function generateDigitalFingerprint(file) {
    // In a real application, this would use a proper hashing algorithm
    const timestamp = Date.now().toString();
    const random = Math.random().toString(36).substring(2);
    return `sha256:${timestamp}${random}`.substring(0, 64);
}

// Simulate certificate generation
function generateCertificate(workData) {
    return {
        id: `CERT-${Date.now()}`,
        workId: workData.id,
        title: workData.title,
        author: workData.author,
        fingerprint: workData.fingerprint,
        timestamp: new Date().toISOString(),
        valid: true
    };
}

// Mobile Menu Functionality
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            this.classList.toggle('active');
            mobileMenu.classList.toggle('show');
        });

        // Close menu when a link is clicked
        const menuLinks = mobileMenu.querySelectorAll('a');
        menuLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenuBtn.classList.remove('active');
                mobileMenu.classList.remove('show');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!event.target.closest('nav')) {
                mobileMenuBtn.classList.remove('active');
                mobileMenu.classList.remove('show');
            }
        });
    }
}

// Initialize mobile menu on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMobileMenu);
} else {
    initMobileMenu();
}

// Export functions for use in other pages
window.Archiva = {
    setTheme,
    toggleTheme,
    setLanguage,
    showNotification,
    generateDigitalFingerprint,
    generateCertificate,
    translations,
    currentLanguage,
    currentTheme
};