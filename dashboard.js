// Dashboard JavaScript Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Profile popup functionality
    const profileBtn = document.getElementById('profileBtn');
    const profilePopup = document.getElementById('profilePopup');
    const closeProfile = document.getElementById('closeProfile');

    profileBtn.addEventListener('click', function() {
        profilePopup.classList.add('active');
    });

    closeProfile.addEventListener('click', function() {
        profilePopup.classList.remove('active');
    });

    // Close popup when clicking outside
    profilePopup.addEventListener('click', function(e) {
        if (e.target === profilePopup) {
            profilePopup.classList.remove('active');
        }
    });

    // Navigation tabs functionality
    const navTabs = document.querySelectorAll('.nav-tab');
    const contentSections = document.querySelectorAll('.content-section');

    navTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all tabs and sections
            navTabs.forEach(t => t.classList.remove('active'));
            contentSections.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding section
            this.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
            
            // Trigger progress bar animation when progress tab is clicked
            if (targetTab === 'progress') {
                setTimeout(() => {
                    animateProgressBars();
                }, 300);
            }
        });
    });

    // Profile option buttons functionality
    const optionBtns = document.querySelectorAll('.option-btn');
    optionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const section = this.getAttribute('data-section');
            showMessage(`${this.querySelector('span').textContent} feature coming soon!`, 'info');
            profilePopup.classList.remove('active');
        });
    });

    // Course card interactions
    const coursCards = document.querySelectorAll('.course-card:not(.coming-soon)');
    coursCards.forEach(card => {
        const enrollBtn = card.querySelector('.enroll-btn');
        
        enrollBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            const courseName = card.querySelector('h3').textContent;
            
            // Special handling for Java course
            if (courseName === 'Java Programming') {
                // Switch to Java course dedicated section
                navTabs.forEach(t => t.classList.remove('active'));
                contentSections.forEach(s => s.classList.remove('active'));
                
                document.querySelector('[data-tab="java-course"]').classList.add('active');
                document.getElementById('java-course').classList.add('active');
                
                showMessage('Welcome to Java Programming! Explore the comprehensive curriculum below.', 'success');
                return;
            }
            
            showMessage(`Enrollment for ${courseName} initiated! Check your email for details.`, 'success');
            
            // Add enrollment animation
            this.innerHTML = '<i class="fas fa-check"></i> Enrolled!';
            this.style.background = 'linear-gradient(45deg, #2ecc71, #27ae60)';
            
            setTimeout(() => {
                this.innerHTML = '<span>Enroll Now</span><i class="fas fa-arrow-right"></i>';
                this.style.background = 'linear-gradient(45deg, #0096ff, #00d4ff)';
            }, 3000);
        });
        
        // Course card click to show topics (only for Python)
        card.addEventListener('click', function() {
            const courseName = this.querySelector('h3').textContent;
            if (courseName === 'Python Programming') {
                const topics = this.querySelectorAll('.topic-item');
                topics.forEach((topic, index) => {
                    setTimeout(() => {
                        topic.style.transform = 'scale(1.05)';
                        topic.style.background = 'rgba(0, 150, 255, 0.2)';
                        
                        setTimeout(() => {
                            topic.style.transform = 'scale(1)';
                            topic.style.background = 'rgba(255, 255, 255, 0.05)';
                        }, 200);
                    }, index * 100);
                });
            }
        });
    });

    // Coming soon course interaction
    const comingSoonCard = document.querySelector('.course-card.coming-soon');
    if (comingSoonCard) {
        comingSoonCard.addEventListener('click', function() {
            showMessage('C Programming course is under development. Stay tuned for updates!', 'info');
            
            const rocket = this.querySelector('.coming-soon-animation i');
            rocket.style.animation = 'rocketLaunch 1s ease';
            
            setTimeout(() => {
                rocket.style.animation = 'rocket 2s ease-in-out infinite';
            }, 1000);
        });
    }

    // Progress bar animation
    function animateProgressBars() {
        const progressBars = document.querySelectorAll('.progress-bar');
        
        progressBars.forEach((bar, index) => {
            const progress = bar.getAttribute('data-progress');
            
            setTimeout(() => {
                bar.style.width = '0%';
                setTimeout(() => {
                    bar.style.width = progress + '%';
                }, 100);
            }, index * 200);
        });
    }

    // Hero card interactions
    const heroCard = document.querySelector('.hero-card');
    if (heroCard) {
        heroCard.addEventListener('click', function() {
            showMessage('Congratulations Warrior! You are this week\'s coding champion! 🏆', 'success');
            
            // Add celebration effect
            createCelebrationEffect();
        });
    }
    
    // Java course dedicated section interactions
    const startCourseBtn = document.querySelector('.start-course-btn');
    if (startCourseBtn) {
        startCourseBtn.addEventListener('click', function() {
            showMessage('Java course starting soon! Get ready to become a Java hero! ☕', 'success');
            
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Preparing Course...';
            this.style.background = 'linear-gradient(45deg, #2ecc71, #27ae60)';
            
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-check"></i> Course Ready!';
                
                setTimeout(() => {
                    this.innerHTML = '<span>Start Learning</span><i class="fas fa-play"></i>';
                    this.style.background = 'linear-gradient(45deg, #f89820, #ed8b00)';
                }, 2000);
            }, 2000);
        });
    }
    
    // Topic card interactions in Java course
    const topicCards = document.querySelectorAll('.topic-card');
    topicCards.forEach(card => {
        card.addEventListener('click', function() {
            const topicName = this.querySelector('h4').textContent;
            showMessage(`${topicName} module selected! Deep dive into this topic.`, 'info');
            
            // Add ripple effect
            const ripple = document.createElement('div');
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(248, 152, 32, 0.6);
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = (rect.width / 2 - size / 2) + 'px';
            ripple.style.top = (rect.height / 2 - size / 2) + 'px';
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                if (ripple.parentNode) {
                    ripple.remove();
                }
            }, 600);
        });
    });

    // Message display function
    function showMessage(text, type) {
        // Remove existing message
        const existingMessage = document.querySelector('.dashboard-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // Create new message
        const message = document.createElement('div');
        message.className = `dashboard-message ${type}`;
        message.textContent = text;
        
        // Style the message
        message.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 2rem;
            border-radius: 15px;
            color: white;
            font-weight: 500;
            z-index: 1001;
            animation: slideInRight 0.5s ease;
            max-width: 350px;
            text-align: center;
            backdrop-filter: blur(15px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
        `;
        
        if (type === 'success') {
            message.style.background = 'rgba(46, 204, 113, 0.9)';
            message.style.borderColor = 'rgba(46, 204, 113, 0.5)';
        } else if (type === 'info') {
            message.style.background = 'rgba(52, 152, 219, 0.9)';
            message.style.borderColor = 'rgba(52, 152, 219, 0.5)';
        } else {
            message.style.background = 'rgba(231, 76, 60, 0.9)';
            message.style.borderColor = 'rgba(231, 76, 60, 0.5)';
        }
        
        document.body.appendChild(message);
        
        // Auto remove after 4 seconds
        setTimeout(() => {
            if (message.parentNode) {
                message.style.animation = 'slideOutRight 0.5s ease';
                setTimeout(() => message.remove(), 500);
            }
        }, 4000);
    }

    // Celebration effect for hero of the week
    function createCelebrationEffect() {
        const colors = ['#ffd700', '#ff6b6b', '#4ecdc4', '#45b7d1', '#ffd93d'];
        
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.style.cssText = `
                    position: fixed;
                    width: 10px;
                    height: 10px;
                    background: ${colors[Math.floor(Math.random() * colors.length)]};
                    top: -10px;
                    left: ${Math.random() * 100}%;
                    border-radius: 50%;
                    z-index: 1000;
                    animation: confettiFall 3s ease-out forwards;
                `;
                
                document.body.appendChild(confetti);
                
                setTimeout(() => {
                    if (confetti.parentNode) {
                        confetti.remove();
                    }
                }, 3000);
            }, i * 100);
        }
    }

    // Enhanced hover effects for buttons
    const allButtons = document.querySelectorAll('button, .enroll-btn');
    allButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.02)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Alt + 1, 2, 3 for quick navigation
        if (e.altKey) {
            switch(e.key) {
                case '1':
                    document.querySelector('[data-tab="courses"]').click();
                    break;
                case '2':
                    document.querySelector('[data-tab="progress"]').click();
                    break;
                case '3':
                    document.querySelector('[data-tab="hero-week"]').click();
                    break;
                case 'p':
                    profileBtn.click();
                    break;
            }
        }
        
        // Escape to close popup
        if (e.key === 'Escape') {
            profilePopup.classList.remove('active');
        }
    });

    // Initialize progress bars on page load if progress section is active
    if (document.getElementById('progress').classList.contains('active')) {
        setTimeout(() => {
            animateProgressBars();
        }, 500);
    }

    // Add dynamic background particles
    createBackgroundParticles();

    function createBackgroundParticles() {
        const particleContainer = document.createElement('div');
        particleContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: -1;
        `;
        
        document.body.appendChild(particleContainer);
        
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 2px;
                height: 2px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                animation: float ${3 + Math.random() * 4}s ease-in-out infinite;
                animation-delay: ${Math.random() * 2}s;
            `;
            
            particleContainer.appendChild(particle);
        }
    }

    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        @keyframes confettiFall {
            0% {
                transform: translateY(-10px) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translateY(100vh) rotate(360deg);
                opacity: 0;
            }
        }
        
        @keyframes rocketLaunch {
            0% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-50px) rotate(45deg); }
            100% { transform: translateY(-100px) rotate(90deg); opacity: 0; }
        }
        
        @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
        }
        
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});

// Welcome message on page load
window.addEventListener('load', function() {
    setTimeout(() => {
        const welcomeMessage = document.createElement('div');
        welcomeMessage.textContent = '🦸‍♂️ Welcome to Javengers Academy Dashboard! 🦸‍♀️';
        welcomeMessage.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0, 150, 255, 0.95);
            color: white;
            padding: 2rem 3rem;
            border-radius: 20px;
            font-size: 1.2rem;
            font-weight: 600;
            z-index: 1002;
            animation: welcomeAnimation 4s ease;
            text-align: center;
            backdrop-filter: blur(20px);
            border: 2px solid rgba(255, 255, 255, 0.3);
            box-shadow: 0 0 30px rgba(0, 150, 255, 0.5);
        `;
        
        document.body.appendChild(welcomeMessage);
        
        setTimeout(() => {
            if (welcomeMessage.parentNode) {
                welcomeMessage.remove();
            }
        }, 4000);
    }, 1000);
    
    // Add welcome animation
    const welcomeStyle = document.createElement('style');
    welcomeStyle.textContent = `
        @keyframes welcomeAnimation {
            0% { opacity: 0; transform: translate(-50%, -50%) scale(0.5); }
            20% { opacity: 1; transform: translate(-50%, -50%) scale(1.1); }
            80% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
            100% { opacity: 0; transform: translate(-50%, -50%) scale(0.9); }
        }
    `;
    document.head.appendChild(welcomeStyle);
});
