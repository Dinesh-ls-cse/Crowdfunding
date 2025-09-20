document.addEventListener('DOMContentLoaded', function() {
    // Tab functionality
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Remove active class from all buttons and panes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            // Add active class to clicked button and corresponding pane
            this.classList.add('active');
            const activePane = document.querySelector(`.tab-pane#${tabId}-tab`);
            if (activePane) {
                activePane.classList.add('active');
            }
        });
    });
    
    // FAQ accordion functionality
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.parentElement;
            const isActive = faqItem.classList.contains('active');
            
            // Close all FAQ items
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
                const toggle = item.querySelector('.faq-toggle i');
                toggle.classList.remove('fa-minus');
                toggle.classList.add('fa-plus');
            });
            
            // If the clicked item wasn't active, open it
            if (!isActive) {
                faqItem.classList.add('active');
                const toggle = this.querySelector('.faq-toggle i');
                toggle.classList.remove('fa-plus');
                toggle.classList.add('fa-minus');
            }
        });
    });
    
    // Animated counter for metrics section
    function animateCounter() {
        const counters = document.querySelectorAll('.animate-counter .metric-value');
        const speed = 200; // Lower is faster
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'));
            const isMonetary = counter.textContent.includes('$');
            let count = 0;
            
            const updateCount = () => {
                const increment = target / speed;
                
                if (count < target) {
                    count += increment;
                    if (count > target) count = target;
                    
                    if (isMonetary) {
                        counter.textContent = '$' + Math.floor(count);
                    } else {
                        counter.textContent = Math.floor(count).toLocaleString();
                    }
                    
                    setTimeout(updateCount, 1);
                } else {
                    counter.textContent = isMonetary ? '$' + target.toLocaleString() : target.toLocaleString();
                }
            };
            
            // Start animation when element is in viewport
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        updateCount();
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });
            
            observer.observe(counter);
        });
    }
    
    // Animate elements when they come into view
    const animateOnScroll = function() {
        const elementsToAnimate = document.querySelectorAll('.animate-slide-up, .animate-fade-in');
        
        elementsToAnimate.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementPosition < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Run animations on load and scroll
    animateOnScroll();
    animateCounter();
    window.addEventListener('scroll', animateOnScroll);
});
