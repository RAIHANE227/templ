/**
 * Main initialization
 */
function initializeApp() {
    // Initialize all components
    initSwiper();
    initCartDropdown();
    initMobileMenu();
    initTabs();
    initShopFilters();
    initSearchToggle();
    initProductQuantity();
}

// Initialize when DOM is fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    // If DOM is already loaded, initialize immediately
    initializeApp();
}

/**
 * Initialize Swiper slider
 */
function initSwiper() {
    if (typeof Swiper === 'undefined') {
        console.error('Swiper is not loaded');
        return;
    }

    // Main Slider
    const mainSlider = document.querySelector('.main-slider');
    if (!mainSlider) return;
    
    // Initialize main slider
    const swiper = new Swiper('.main-slider', {
        // Core parameters
        loop: true,
        effect: 'slide',
        speed: 800,
        grabCursor: true,
        slidesPerView: 1,
        spaceBetween: 0,
        centeredSlides: true,
        
        // Navigation arrows
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
            disabledClass: 'swiper-button-disabled',
            hiddenClass: 'swiper-button-hidden',
            lockClass: 'swiper-button-lock',
        },
        
        // Autoplay configuration
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
        },
        
        // Pagination
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            type: 'bullets',
            dynamicBullets: true,
        },
        
        // Performance
        preloadImages: false,
        lazy: {
            loadPrevNext: true,
            loadPrevNextAmount: 2,
        },
        
        // Callbacks
        on: {
            init: function() {
                console.log('Main Slider initialized');
                // Ensure buttons are visible
                const nextBtn = mainSlider.querySelector('.swiper-button-next');
                const prevBtn = mainSlider.querySelector('.swiper-button-prev');
                if (nextBtn) nextBtn.style.display = 'flex';
                if (prevBtn) prevBtn.style.display = 'flex';
                
                // Reset transform to fix initial position
                const wrapper = mainSlider.querySelector('.swiper-wrapper');
                if (wrapper) {
                    wrapper.style.transform = 'translate3d(0px, 0px, 0px)';
                }
            },
            slideChange: function() {
                console.log('Slide changed to index:', this.activeIndex);
            },
            resize: function() {
                this.update();
            }
        }
    });
}

/**
 * Initialize cart dropdown functionality
 */
function initCartDropdown() {
    const cartIcon = document.querySelector('.cart-wrapper');
    const cartDropdown = cartIcon ? cartIcon.querySelector('.group-hover\\:block') : null;

    if (!cartIcon || !cartDropdown) return;

    let timer;
    const hideDelay = 500; // ms

    const showDropdown = () => {
        clearTimeout(timer);
        cartDropdown.classList.remove('hidden');
    };

    const hideDropdown = () => {
        timer = setTimeout(() => {
            cartDropdown.classList.add('hidden');
        }, hideDelay);
    };

    // Show/hide dropdown on hover
    cartIcon.addEventListener('mouseenter', showDropdown);
    cartIcon.addEventListener('mouseleave', hideDropdown);
    
    // Keep dropdown open when hovering over it
    cartDropdown.addEventListener('mouseenter', () => clearTimeout(timer));
    cartDropdown.addEventListener('mouseleave', hideDropdown);
}

/**
 * Initialize mobile menu toggle
 */
function initMobileMenu() {
    // Add a small delay to ensure the header is fully loaded
    setTimeout(() => {
        const hamburgerBtn = document.getElementById('hamburger');
        const mobileMenu = document.getElementById('mobile-menu-placeholder');
        
        if (!hamburgerBtn || !mobileMenu) {
            console.error('Mobile menu elements not found. Retrying...');
            setTimeout(initMobileMenu, 100); // Retry after 100ms
            return;
        }

        // Initialize the hamburger button
        function setupHamburger() {
            hamburgerBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                mobileMenu.classList.toggle('hidden');
                
                // Toggle aria-expanded for accessibility
                const isExpanded = hamburgerBtn.getAttribute('aria-expanded') === 'true';
                hamburgerBtn.setAttribute('aria-expanded', String(!isExpanded));
                
                // Toggle between menu and close icon
                const menuIcon = hamburgerBtn.querySelector('svg');
                if (menuIcon) {
                    if (mobileMenu.classList.contains('hidden')) {
                        menuIcon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>';
                    } else {
                        menuIcon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>';
                    }
                }
            });
            
            // Close menu when clicking outside
            document.addEventListener('click', function(e) {
                if (mobileMenu && !mobileMenu.contains(e.target) && 
                    hamburgerBtn && !hamburgerBtn.contains(e.target)) {
                    mobileMenu.classList.add('hidden');
                    hamburgerBtn.setAttribute('aria-expanded', 'false');
                    const menuIcon = hamburgerBtn.querySelector('svg');
                    if (menuIcon) {
                        menuIcon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>';
                    }
                }
            });
            
            console.log('Mobile menu initialized successfully');
        }

        // If the header is loaded via AJAX, we need to wait for it
        if (hamburgerBtn && mobileMenu) {
            setupHamburger();
        } else {
            // If not found, try again after a short delay
            console.log('Waiting for header to load...');
            setTimeout(initMobileMenu, 100);
        }
    }, 100); // Initial delay to ensure header is loaded
}

/**
 * Initialize tabs functionality
 */
function initTabs() {
    const tabs = document.querySelectorAll('.tab');
    const contents = document.querySelectorAll('.tab-content');
    
    if (tabs.length > 0 && contents.length > 0) {
        tabs.forEach(tab => {
            tab.addEventListener('click', function() {
                // Remove active class from all tabs and hide all contents
                tabs.forEach(t => {
                    t.classList.remove('active');
                    t.setAttribute('aria-selected', 'false');
                });
                contents.forEach(c => c.classList.add('hidden'));

                // Activate clicked tab and show corresponding content
                this.classList.add('active');
                this.setAttribute('aria-selected', 'true');
                const content = document.querySelector(`#${this.id.replace('-tab', '-content')}`);
                if (content) content.classList.remove('hidden');
            });
        });
        
        // Activate first tab by default
        if (tabs[0]) tabs[0].click();
    }
}

/**
 * Initialize shop filters
 */
function initShopFilters() {
    // Toggle filters on mobile
    const toggleButton = document.getElementById('products-toggle-filters');
    const filters = document.getElementById('filters');
    if (toggleButton && filters) {
        toggleButton.addEventListener('click', function() {
            filters.classList.toggle('hidden');
            this.textContent = filters.classList.contains('hidden') ? 'Show Filters' : 'Hide Filters';
        });
    }
    
    // Select element with arrow toggle
    const selectElement = document.querySelector('select');
    const arrowDown = document.getElementById('arrow-down');
    const arrowUp = document.getElementById('arrow-up');
    if (selectElement && arrowDown && arrowUp) {
        selectElement.addEventListener('click', function() {
            arrowDown.classList.toggle('hidden');
            arrowUp.classList.toggle('hidden');
        });
    }
}

/**
 * Initialize search toggle
 */
function initSearchToggle() {
    const searchIcon = document.getElementById('search-icon');
    const searchField = document.getElementById('search-field');
    if (searchIcon && searchField) {
        searchIcon.addEventListener('click', function() {
            searchField.classList.toggle('hidden');
            searchField.classList.toggle('search-slide-down');
        });
    }
}

/**
 * Initialize product quantity controls
 */
function initProductQuantity() {
    // Single product page quantity
    const decreaseButton = document.getElementById('decrease');
    const increaseButton = document.getElementById('increase');
    const quantityInput = document.getElementById('quantity');
    
    if (decreaseButton && increaseButton && quantityInput) {
        decreaseButton.addEventListener('click', function() {
            let quantity = parseInt(quantityInput.value, 10);
            if (quantity > 1) quantityInput.value = quantity - 1;
            updateButtons();
        });

        increaseButton.addEventListener('click', function() {
            let quantity = parseInt(quantityInput.value, 10);
            quantityInput.value = quantity + 1;
            updateButtons();
        });

        function updateButtons() {
            if (parseInt(quantityInput.value, 10) === 1) {
                decreaseButton.setAttribute('disabled', true);
            } else {
                decreaseButton.removeAttribute('disabled');
            }
        }
        updateButtons();
    }
    
    // Cart page quantity controls
    document.querySelectorAll('.cart-increment').forEach(button => {
        button.addEventListener('click', function() {
            const quantityElement = this.previousElementSibling;
            if (quantityElement) {
                let quantity = parseInt(quantityElement.textContent, 10);
                quantityElement.textContent = quantity + 1;
            }
        });
    });

    document.querySelectorAll('.cart-decrement').forEach(button => {
        button.addEventListener('click', function() {
            const quantityElement = this.nextElementSibling;
            if (quantityElement) {
                let quantity = parseInt(quantityElement.textContent, 10);
                if (quantity > 1) quantityElement.textContent = quantity - 1;
            }
        });
    });
}

// Global functions that need to be accessible from HTML
window.changeImage = function(element) {
    const mainImage = document.getElementById('main-image');
    if (mainImage && element) {
        mainImage.src = element.getAttribute('data-full');
    }
};

window.toggleDropdown = function(id, show) {
    const dropdown = document.getElementById(id);
    if (dropdown) {
        if (show) dropdown.classList.remove('hidden');
        else dropdown.classList.add('hidden');
    }
};
