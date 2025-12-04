const translations = {
    en: {
        logo: "Honey Store.",
        nav_home: "Home",
        nav_shop: "Shop",
        nav_about: "Our Story",
        nav_contact: "Contact Us",
        hero_tagline: "100% Organic & Pure",
        hero_title: "Nature's Golden Elixir",
        hero_desc: "Experience the richest, most authentic honey harvested with care from sustainable hives. Pure, raw, and unfiltered.",
        btn_shop: "Shop Collection",
        btn_learn: "Learn More",
        products_title: "Our Collections",
        products_subtitle: "Hand-picked varieties for every taste",
        prod_wildflower: "Wildflower Honey",
        prod_manuka: "Raw Manuka",
        prod_acacia: "Pure Acacia",
        btn_add_cart: "Add to Cart &rarr;",
        about_title: "From Hive to Home",
        about_desc: "We believe in sustainable beekeeping that respects nature. Our honey is never heated or processed, preserving all the natural enzymes and health benefits.",
        feat_raw: "100% Raw & Unfiltered",
        feat_sustainable: "Sustainably Sourced",
        feat_tested: "Lab Tested for Purity",
        footer_tagline: "Sweetening lives, naturally.",
        footer_shop: "Shop",
        footer_all: "All Products",
        footer_gift: "Gift Sets",
        footer_sub: "Subscription",
        footer_company: "Company",
        footer_about: "About Us",
        footer_sus: "Sustainability",
        footer_stay: "Stay Sweet",
        placeholder_email: "Enter your email",
        btn_subscribe: "Subscribe",
        copyright: "&copy; 2025 Honey Store. All rights reserved.",
        cart_title: "Your Cart",
        cart_empty: "Your cart is empty.",
        cart_total: "Total:",
        btn_checkout: "Checkout"
    },
    ar: {
        logo: "متجر العسل.",
        nav_home: "الرئيسية",
        nav_shop: "المتجر",
        nav_about: "قصتنا",
        nav_contact: "اتصل بنا",
        hero_tagline: "100٪ عضوي ونقي",
        hero_title: "إكسير الطبيعة الذهبي",
        hero_desc: "جرب أغنى وأصدق عسل تم حصاده بعناية من خلايا النحل المستدامة. نقي، خام، وغير مفلتر.",
        btn_shop: "تسوق المجموعة",
        btn_learn: "اعرف المزيد",
        products_title: "مجموعاتنا",
        products_subtitle: "أصناف مختارة بعناية لكل الأذواق",
        prod_wildflower: "عسل الزهور البرية",
        prod_manuka: "مانوكا خام",
        prod_acacia: "أكاسيا نقي",
        btn_add_cart: "أضف للسلة &larr;",
        about_title: "من الخلية إلى المنزل",
        about_desc: "نحن نؤمن بتربية النحل المستدامة التي تحترم الطبيعة. لا يتم تسخين عسلنا أو معالجته أبدًا، مما يحافظ على جميع الإنزيمات الطبيعية والفوائد الصحية.",
        feat_raw: "100٪ خام وغير مفلتر",
        feat_sustainable: "مستدام المصدر",
        feat_tested: "مفحوص مخبرياً للنقاوة",
        footer_tagline: "تحلية الحياة، بشكل طبيعي.",
        footer_shop: "المتجر",
        footer_all: "كل المنتجات",
        footer_gift: "مجموعات الهدايا",
        footer_sub: "الاشتراك",
        footer_company: "الشركة",
        footer_about: "من نحن",
        footer_sus: "الاستدامة",
        footer_stay: "ابقى على تواصل",
        placeholder_email: "أدخل بريدك الإلكتروني",
        btn_subscribe: "اشترك",
        copyright: "&copy; 2025 متجر العسل. جميع الحقوق محفوظة.",
        cart_title: "سلة المشتريات",
        cart_empty: "سلة مشترياتك فارغة.",
        cart_total: "المجموع:",
        btn_checkout: "إتمام الشراء"
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // --- i18n Logic ---
    const langBtn = document.querySelector('.lang-btn');
    let currentLang = localStorage.getItem('honey_lang') || 'en';

    function updateLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('honey_lang', lang);
        document.documentElement.setAttribute('lang', lang);
        document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
        langBtn.textContent = lang === 'ar' ? 'EN' : 'AR';

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                if (el.tagName === 'INPUT') {
                    el.placeholder = translations[lang][key];
                } else {
                    el.innerHTML = translations[lang][key];
                }
            }
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (translations[lang][key]) {
                el.placeholder = translations[lang][key];
            }
        });
    }

    if (langBtn) {
        langBtn.addEventListener('click', () => {
            const newLang = currentLang === 'en' ? 'ar' : 'en';
            updateLanguage(newLang);
        });
    }

    // Initialize Language
    updateLanguage(currentLang);


    // --- Mobile Menu ---
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');

            const bars = mobileBtn.querySelectorAll('.bar');
            if (navLinks.classList.contains('active')) {
                bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });
    }

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const bars = document.querySelectorAll('.bar');
            if (bars.length > 0) {
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });
    });


    // --- Cart Logic ---
    const cartBtn = document.querySelector('.cart-btn');
    const closeCartBtn = document.querySelector('.close-cart');
    const cartOverlay = document.querySelector('.cart-overlay');
    const cartSidebar = document.querySelector('.cart-sidebar');
    const cartItemsContainer = document.querySelector('.cart-items');
    const cartTotalEl = document.querySelector('.total-amount');
    const cartCountEl = document.querySelector('.cart-count');

    let cart = JSON.parse(localStorage.getItem('honey_cart')) || [];

    function saveCart() {
        localStorage.setItem('honey_cart', JSON.stringify(cart));
        updateCartUI();
    }

    function toggleCart() {
        cartOverlay.classList.toggle('active');
        cartSidebar.classList.toggle('active');
    }

    if (cartBtn) cartBtn.addEventListener('click', toggleCart);
    if (closeCartBtn) closeCartBtn.addEventListener('click', toggleCart);
    if (cartOverlay) cartOverlay.addEventListener('click', toggleCart);

    function addToCart(product) {
        const existingItem = cart.find(item => item.id === product.id);
        if (existingItem) {
            existingItem.qty++;
        } else {
            cart.push({ ...product, qty: 1 });
        }
        saveCart();
        if (!cartSidebar.classList.contains('active')) {
            toggleCart();
        }
    }

    function removeFromCart(id) {
        cart = cart.filter(item => item.id !== id);
        saveCart();
    }

    function updateQty(id, change) {
        const item = cart.find(item => item.id === id);
        if (item) {
            item.qty += change;
            if (item.qty <= 0) {
                removeFromCart(id);
            } else {
                saveCart();
            }
        }
    }

    function updateCartUI() {
        if (cartCountEl) cartCountEl.textContent = cart.reduce((acc, item) => acc + item.qty, 0);

        const total = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
        if (cartTotalEl) cartTotalEl.textContent = `$${total.toFixed(2)}`;

        if (cart.length === 0) {
            if (cartItemsContainer) cartItemsContainer.innerHTML = `<div class="cart-empty" data-i18n="cart_empty">${translations[currentLang].cart_empty}</div>`;
            return;
        }

        if (cartItemsContainer) {
            cartItemsContainer.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <img src="${item.img}" alt="${item.name}">
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <span class="cart-item-price">$${item.price}</span>
                        <div class="cart-item-controls">
                            <div class="qty-controls">
                                <button class="qty-btn minus" data-id="${item.id}">-</button>
                                <span>${item.qty}</span>
                                <button class="qty-btn plus" data-id="${item.id}">+</button>
                            </div>
                            <button class="remove-btn" data-id="${item.id}">Remove</button>
                        </div>
                    </div>
                </div>
            `).join('');

            // Re-attach listeners
            document.querySelectorAll('.qty-btn.minus').forEach(btn => {
                btn.addEventListener('click', () => updateQty(btn.dataset.id, -1));
            });
            document.querySelectorAll('.qty-btn.plus').forEach(btn => {
                btn.addEventListener('click', () => updateQty(btn.dataset.id, 1));
            });
            document.querySelectorAll('.remove-btn').forEach(btn => {
                btn.addEventListener('click', () => removeFromCart(btn.dataset.id));
            });
        }
    }

    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', () => {
            const product = {
                id: btn.dataset.id,
                name: btn.dataset.name,
                price: parseFloat(btn.dataset.price),
                img: btn.dataset.img
            };
            addToCart(product);
        });
    });

    // Initial Cart Load
    updateCartUI();


    // --- Smooth Scroll ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Scroll Animation ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.product-card, .about-content, .section-header');
    fadeElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
});
