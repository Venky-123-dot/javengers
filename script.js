// Hero Access Form Handler
document.addEventListener('DOMContentLoaded', function() {
    const heroForm = document.getElementById('heroForm');
    const assembleBtn = document.querySelector('.assemble-btn');
    
    // Form submission handler
    heroForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const heroUsername = document.getElementById('heroUsername').value;
        const secretIdentity = document.getElementById('secretIdentity').value;
        const captchaAnswer = document.querySelector('input[name="captcha"]:checked');
        
        // Validate form
        if (!heroUsername || !secretIdentity || !captchaAnswer) {
            showMessage('Please fill in all fields and complete the captcha!', 'error');
            return;
        }
        
        // Check captcha answer
        if (captchaAnswer.value !== 'thor') {
            showMessage('Incorrect! Only Thor can wield Mjolnir. Try again, hero!', 'error');
            return;
        }
        
        // Success animation
        assembleBtn.textContent = 'ASSEMBLING...';
        assembleBtn.style.background = 'linear-gradient(45deg, #2ecc71, #27ae60)';
        
        setTimeout(() => {
            showMessage(`Welcome to the Academy, ${heroUsername}! Your training begins now.`, 'success');
            assembleBtn.textContent = 'ASSEMBLED ✓';
            
            // Redirect to dashboard after successful login
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);
        }, 2000);
    });
    
    // Input focus effects
    const inputs = document.querySelectorAll('input[type="text"], input[type="password"]');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
            this.parentElement.style.transition = 'transform 0.3s ease';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    });
    
    // Captcha option hover effects
    const captchaOptions = document.querySelectorAll('.captcha-option');
    captchaOptions.forEach(option => {
        option.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        option.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Message display function
    function showMessage(text, type) {
        // Remove existing message
        const existingMessage = document.querySelector('.hero-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // Create new message
        const message = document.createElement('div');
        message.className = `hero-message ${type}`;
        message.textContent = text;
        
        // Style the message
        message.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 2rem;
            border-radius: 10px;
            color: white;
            font-weight: 500;
            z-index: 1000;
            animation: slideIn 0.5s ease;
            max-width: 300px;
            text-align: center;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.2);
        `;
        
        if (type === 'success') {
            message.style.background = 'rgba(46, 204, 113, 0.9)';
            message.style.boxShadow = '0 0 20px rgba(46, 204, 113, 0.5)';
        } else {
            message.style.background = 'rgba(231, 76, 60, 0.9)';
            message.style.boxShadow = '0 0 20px rgba(231, 76, 60, 0.5)';
        }
        
        document.body.appendChild(message);
        
        // Auto remove after 4 seconds
        setTimeout(() => {
            if (message.parentNode) {
                message.style.animation = 'slideOut 0.5s ease';
                setTimeout(() => message.remove(), 500);
            }
        }, 4000);
    }
    
    // Add slide animations to CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Enhanced background interactions
    const thorHammer = document.querySelector('.thor-hammer');
    const captainShield = document.querySelector('.captain-shield');
    const pantherPaw = document.querySelector('.panther-paw');
    
    // Add click interactions to background elements
    if (thorHammer) {
        thorHammer.addEventListener('click', function() {
            this.style.animation = 'hammerStrike 0.8s ease';
            setTimeout(() => {
                this.style.animation = '';
            }, 800);
        });
    }
    
    if (captainShield) {
        captainShield.addEventListener('click', function() {
            this.style.animation = 'shieldSpin 1s ease';
            setTimeout(() => {
                this.style.animation = '';
            }, 1000);
        });
    }
    
    if (pantherPaw) {
        pantherPaw.addEventListener('click', function() {
            this.style.animation = 'pawPulse 0.6s ease';
            setTimeout(() => {
                this.style.animation = 'glow 3s ease-in-out infinite alternate';
            }, 600);
        });
    }
    
    // Add the new animations to CSS
    const additionalStyle = document.createElement('style');
    additionalStyle.textContent = `
        @keyframes hammerStrike {
            0% { transform: rotate(-30deg) scale(1); }
            50% { transform: rotate(-10deg) scale(1.2); }
            100% { transform: rotate(-30deg) scale(1); }
        }
        
        @keyframes shieldSpin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
        
        @keyframes pawPulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.3); }
            100% { transform: scale(1); }
        }
    `;
    document.head.appendChild(additionalStyle);
});

// Konami code easter egg for extra hero powers
let konamiCode = [];
const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // Up Up Down Down Left Right Left Right B A

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.keyCode);
    
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.length === konamiSequence.length && 
        konamiCode.every((code, index) => code === konamiSequence[index])) {
        
        // Activate hero mode
        document.body.style.animation = 'heroMode 2s ease';
        
        const heroMessage = document.createElement('div');
        heroMessage.textContent = '🦸‍♂️ HERO MODE ACTIVATED! 🦸‍♀️';
        heroMessage.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            font-size: 2rem;
            color: gold;
            text-shadow: 0 0 20px rgba(255, 215, 0, 0.8);
            z-index: 9999;
            animation: heroModeText 3s ease;
            font-family: 'Orbitron', monospace;
            font-weight: 900;
        `;
        
        document.body.appendChild(heroMessage);
        
        setTimeout(() => heroMessage.remove(), 3000);
        konamiCode = [];
    }
});

// Add hero mode animations
const heroModeStyle = document.createElement('style');
heroModeStyle.textContent = `
    @keyframes heroMode {
        0% { filter: hue-rotate(0deg); }
        25% { filter: hue-rotate(90deg); }
        50% { filter: hue-rotate(180deg); }
        75% { filter: hue-rotate(270deg); }
        100% { filter: hue-rotate(360deg); }
    }
    
    @keyframes heroModeText {
        0% { opacity: 0; transform: translate(-50%, -50%) scale(0.5); }
        20% { opacity: 1; transform: translate(-50%, -50%) scale(1.2); }
        80% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
    }
`;
document.head.appendChild(heroModeStyle);
