document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            document.querySelector('header').classList.toggle('show-menu');
        });
    }

    // Dropdown user menu
    const userDropdownBtn = document.querySelector('.user-dropdown-btn');
    if (userDropdownBtn) {
        userDropdownBtn.addEventListener('click', function() {
            document.querySelector('.user-dropdown-content').classList.toggle('show');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', function(event) {
            if (!event.target.closest('.user-dropdown')) {
                const dropdownContent = document.querySelector('.user-dropdown-content');
                if (dropdownContent && dropdownContent.classList.contains('show')) {
                    dropdownContent.classList.remove('show');
                }
            }
        });
    }

    // Logout functionality
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            // Send AJAX request to logout.php
            fetch('php/logout.php', {
                method: 'POST',
                credentials: 'same-origin'
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    window.location.href = 'index.html';
                }
            })
            .catch(error => {
                console.error('Error:', error);
            });
        });
    }

    // Toggle password visibility
    const togglePasswordBtns = document.querySelectorAll('.toggle-password');
    if (togglePasswordBtns.length > 0) {
        togglePasswordBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const passwordField = this.previousElementSibling;
                const type = passwordField.getAttribute('type') === 'password' ? 'text' : 'password';
                passwordField.setAttribute('type', type);
                this.classList.toggle('fa-eye');
                this.classList.toggle('fa-eye-slash');
            });
        });
    }

    // Add animation classes to elements when they come into view
    const animateOnScroll = function() {
        const elementsToAnimate = document.querySelectorAll('.animate-on-scroll');
        elementsToAnimate.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            if (elementPosition < windowHeight - 100) {
                const animationClass = element.dataset.animation || 'animate-fade-in';
                element.classList.add(animationClass);
            }
        });
    };

    // Run on load
    animateOnScroll();

    // Run on scroll
    window.addEventListener('scroll', animateOnScroll);

    // Check if user is logged in (for header display)
    const checkLoginStatus = async function() {
        try {
            const response = await fetch('php/check_login.php', {
                method: 'GET',
                credentials: 'same-origin'
            });
            const data = await response.json();
            
            const authButtons = document.querySelector('.auth-buttons');
            if (authButtons) {
                if (data.loggedIn) {
                    // User is logged in, show user dropdown
                    authButtons.innerHTML = `
                        <div class="user-dropdown">
                            <button class="user-dropdown-btn">
                                <img src="${data.avatar || 'images/default-avatar.jpg'}" alt="User" class="user-avatar">
                                <span>${data.name}</span>
                                <i class="fas fa-chevron-down"></i>
                            </button>
                            <div class="user-dropdown-content">
                                <a href="dashboard.html"><i class="fas fa-tachometer-alt"></i> Dashboard</a>
                                <a href="profile.html"><i class="fas fa-user"></i> My Profile</a>
                                <a href="my-campaigns.html"><i class="fas fa-bullhorn"></i> My Campaigns</a>
                                <a href="donations.html"><i class="fas fa-hand-holding-usd"></i> My Donations</a>
                                <a href="settings.html"><i class="fas fa-cog"></i> Settings</a>
                                <a href="#" id="logout-btn"><i class="fas fa-sign-out-alt"></i> Logout</a>
                            </div>
                        </div>
                    `;
                    
                    // Add event listener for the logout button
                    document.getElementById('logout-btn').addEventListener('click', function(e) {
                        e.preventDefault();
                        fetch('php/logout.php', {
                            method: 'POST',
                            credentials: 'same-origin'
                        })
                        .then(response => response.json())
                        .then(data => {
                            if (data.success) {
                                window.location.href = 'index.html';
                            }
                        })
                        .catch(error => {
                            console.error('Error:', error);
                        });
                    });

                    // Add event listener for user dropdown
                    document.querySelector('.user-dropdown-btn').addEventListener('click', function() {
                        document.querySelector('.user-dropdown-content').classList.toggle('show');
                    });
                }
            }
        } catch (error) {
            console.error('Error checking login status:', error);
        }
    };

    // Check login status on page load
    checkLoginStatus();
});
function shareToAllApps() {
    const shareData = {
        title: 'Support My Campaign!',
        text: 'Check out this amazing campaign and support it!',
        url: window.location.href // Shares the current page URL
    };

    // Check if the Web Share API is supported
    if (navigator.share) {
        navigator.share(shareData)
            .then(() => console.log('Successfully shared'))
            .catch((error) => console.log('Error sharing:', error));
    } else {
        alert('Your browser does not support the Web Share API. Please share manually.');
    }
}