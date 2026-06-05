/* ==========================================================================
   INTERACTIVE CYBERNETIC LOGIC - REYA STACY G PORTFOLIO
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ---------------------------------------------------------
    // 1. SYSTEM CLOCK & DIAGNOSTIC ENVIRONMENT
    // ---------------------------------------------------------
    function updateSystemClock() {
        const clockElement = document.getElementById('system-clock');
        if (!clockElement) return;
        
        // Show current local time with IST format
        const now = new Date();
        const options = {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        };
        
        const formatter = new Intl.DateTimeFormat('en-IN', options);
        clockElement.textContent = `${formatter.format(now)} IST`;
    }
    
    setInterval(updateSystemClock, 1000);
    updateSystemClock();

    // Client environment info for the hero console logger
    const ipElement = document.getElementById('console-ip');
    const osElement = document.getElementById('console-os');
    
    // Generate a cool simulated node-specific IP address
    if (ipElement) {
        const randomIP = `10.140.${Math.floor(Math.random() * 254) + 1}.${Math.floor(Math.random() * 254) + 1}`;
        ipElement.textContent = randomIP;
    }
    
    // Read user platform information
    if (osElement) {
        let platformStr = "Windows x64 OS";
        if (navigator.userAgent.indexOf("Win") !== -1) platformStr = "Windows NT Client";
        else if (navigator.userAgent.indexOf("Mac") !== -1) platformStr = "macOS UNIX Client";
        else if (navigator.userAgent.indexOf("X11") !== -1) platformStr = "UNIX Client";
        else if (navigator.userAgent.indexOf("Linux") !== -1) platformStr = "Linux Kernel Client";
        osElement.textContent = platformStr;
    }

    // ---------------------------------------------------------
    // 2. AUDIO SYNTHESIZER ENGINE (Web Audio API)
    // ---------------------------------------------------------
    let audioContext = null;
    let audioEnabled = false;
    const audioToggleBtn = document.getElementById('audio-toggle-btn');
    const audioStatusText = document.getElementById('audio-status-text');
    const audioIcon = document.getElementById('audio-icon');

    function initAudioContext() {
        if (!audioContext) {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
    }

    // Dynamic synthesizer play function
    function playBeep(freq, type, duration, volume) {
        if (!audioEnabled || !audioContext) return;
        
        try {
            initAudioContext();
            if (audioContext.state === 'suspended') {
                audioContext.resume();
            }

            const osc = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            osc.type = type || 'sine';
            osc.frequency.setValueAtTime(freq, audioContext.currentTime);
            
            // Sweep frequency for specific click sounds to sound more robotic
            if (type === 'sawtooth' || type === 'triangle') {
                osc.frequency.exponentialRampToValueAtTime(freq / 2, audioContext.currentTime + duration);
            }

            gainNode.gain.setValueAtTime(volume || 0.05, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + duration);

            osc.connect(gainNode);
            gainNode.connect(audioContext.destination);

            osc.start();
            osc.stop(audioContext.currentTime + duration);
        } catch (e) {
            console.warn("Audio Synthesizer block state: ", e);
        }
    }

    // Triggering dynamic sounds
    function playHoverSound() {
        playBeep(900, 'sine', 0.06, 0.02);
    }

    function playClickSound() {
        playBeep(1200, 'triangle', 0.12, 0.08);
    }

    function playTypewriterSound() {
        // High pitch micro noises
        playBeep(1800 + Math.random() * 200, 'sine', 0.015, 0.015);
    }

    function playSuccessSweep() {
        if (!audioEnabled || !audioContext) return;
        try {
            initAudioContext();
            const now = audioContext.currentTime;
            
            // Generate multiple harmonic beeps to simulate high-security secure clearance confirmation
            for (let i = 0; i < 3; i++) {
                const osc = audioContext.createOscillator();
                const gain = audioContext.createGain();
                
                osc.type = 'sine';
                osc.frequency.setValueAtTime(440 + i * 220, now + i * 0.08);
                osc.frequency.exponentialRampToValueAtTime(880 + i * 220, now + i * 0.08 + 0.15);
                
                gain.gain.setValueAtTime(0.04, now + i * 0.08);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 0.15);
                
                osc.connect(gain);
                gain.connect(audioContext.destination);
                
                osc.start(now + i * 0.08);
                osc.stop(now + i * 0.08 + 0.15);
            }
        } catch(e){}
    }

    // Toggle Button listener
    if (audioToggleBtn) {
        audioToggleBtn.addEventListener('click', () => {
            audioEnabled = !audioEnabled;
            if (audioEnabled) {
                initAudioContext();
                audioStatusText.textContent = "AUDIO_ON";
                audioIcon.textContent = "🔊";
                audioToggleBtn.style.borderColor = "var(--accent-cyan)";
                audioToggleBtn.style.color = "var(--accent-cyan)";
                playBeep(800, 'sine', 0.15, 0.05);
            } else {
                audioStatusText.textContent = "AUDIO_OFF";
                audioIcon.textContent = "🔇";
                audioToggleBtn.style.borderColor = "var(--border-cyan)";
                audioToggleBtn.style.color = "var(--text-secondary)";
            }
        });
    }

    // Attach synth hooks to navigation / cards
    document.querySelectorAll('.btn-sound-click').forEach(elem => {
        elem.addEventListener('click', playClickSound);
    });

    document.querySelectorAll('.card-sound-hover').forEach(elem => {
        elem.addEventListener('mouseenter', playHoverSound);
    });

    // ---------------------------------------------------------
    // 3. CANVAS CYBER CONNECTION BACKGROUND
    // ---------------------------------------------------------
    const canvas = document.getElementById('canvas-cyber');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particlesArray = [];
        const maxParticles = 60;

        // Set dimensions
        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 1.5 + 0.5;
                this.speedX = Math.random() * 0.4 - 0.2;
                this.speedY = Math.random() * 0.4 - 0.2;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                // Wall collision wrapping
                if (this.x > canvas.width) this.x = 0;
                else if (this.x < 0) this.x = canvas.width;

                if (this.y > canvas.height) this.y = 0;
                else if (this.y < 0) this.y = canvas.height;
            }
            draw() {
                ctx.fillStyle = 'rgba(0, 242, 254, 0.4)';
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function initParticles() {
            particlesArray = [];
            for (let i = 0; i < maxParticles; i++) {
                particlesArray.push(new Particle());
            }
        }
        initParticles();

        function connectParticles() {
            let opacityValue = 1;
            const maxDistance = 140;
            for (let a = 0; a < particlesArray.length; a++) {
                for (let b = a; b < particlesArray.length; b++) {
                    const dx = particlesArray[a].x - particlesArray[b].x;
                    const dy = particlesArray[a].y - particlesArray[b].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < maxDistance) {
                        opacityValue = 1 - (distance / maxDistance);
                        ctx.strokeStyle = `rgba(0, 242, 254, ${opacityValue * 0.08})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                        ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                        ctx.stroke();
                    }
                }
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
                particlesArray[i].draw();
            }
            connectParticles();
            requestAnimationFrame(animateParticles);
        }
        animateParticles();
    }

    // ---------------------------------------------------------
    // 4. TERMINAL TYPEWRITER EFFECT
    // ---------------------------------------------------------
    const textTarget = document.getElementById('terminal-typing-text');
    const taglineContent = "System Status: Online. Translating complex code into scalable, next-gen reality.";
    let charIndex = 0;

    function typeWriterEffect() {
        if (!textTarget) return;
        
        if (charIndex < taglineContent.length) {
            textTarget.textContent += taglineContent.charAt(charIndex);
            
            // Randomize speed slightly for authentic retro feel
            charIndex++;
            if (charIndex % 3 === 0) playTypewriterSound();
            
            setTimeout(typeWriterEffect, Math.random() * 40 + 20);
        } else {
            // Append flashing terminal cursor
            const cursorSpan = document.createElement('span');
            cursorSpan.className = 'blinking-cursor';
            cursorSpan.textContent = '_';
            textTarget.appendChild(cursorSpan);
        }
    }
    
    // Trigger terminal typewriter after a brief loading gap
    setTimeout(typeWriterEffect, 1000);

    // ---------------------------------------------------------
    // 4b. DYNAMIC HERO SUBTITLE TYPEWRITER
    // ---------------------------------------------------------
    const subtitleEl = document.getElementById('hero-typewriter-text');
    if (subtitleEl) {
        const typewriterStrings = [
            "Cloud & Software Developer",
            "Full-Stack Coder",
            "Salesforce Agentblazer '25",
            "GCP // Terraform Architect",
            "Load Balancing Engineer",
            "GenAI & Agent Integrator",
            "UI/UX Designer",
            "Web Developer"
        ];
        
        let stringIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        const typingSpeed = 80;    // speed of typing in ms
        const erasingSpeed = 40;   // speed of backspacing in ms
        const pauseTime = 1800;    // pause after fully typing string

        function typeSubtitle() {
            const currentString = typewriterStrings[stringIndex];
            
            if (isDeleting) {
                // Backspace character
                subtitleEl.textContent = currentString.substring(0, charIndex - 1);
                charIndex--;
                
                if (charIndex === 0) {
                    isDeleting = false;
                    stringIndex = (stringIndex + 1) % typewriterStrings.length;
                    setTimeout(typeSubtitle, 300); // pause before starting to type again
                } else {
                    setTimeout(typeSubtitle, erasingSpeed);
                }
            } else {
                // Type character
                subtitleEl.textContent = currentString.substring(0, charIndex + 1);
                charIndex++;
                
                if (charIndex === currentString.length) {
                    isDeleting = true;
                    setTimeout(typeSubtitle, pauseTime); // pause when fully typed
                } else {
                    setTimeout(typeSubtitle, typingSpeed);
                }
            }
        }
        
        // Start typewriter
        setTimeout(typeSubtitle, 500);
    }

    // ---------------------------------------------------------
    // 5. HERO CONSOLE SIMULATION LOGS
    // ---------------------------------------------------------
    const consoleLogContainer = document.getElementById('hero-console-log');
    const logsSequence = [
        { text: "[OK] Firewall filters bypassed. Handshake secure.", color: "text-success", delay: 2000 },
        { text: "[OK] Core configurations scanned... System online.", color: "text-success", delay: 3500 },
        { text: "[LOAD] Accessing Salesforce clearance credentials...", color: "text-purple", delay: 5000 },
        { text: "[VERIFIED] Agentblazer Champion profile established.", color: "text-success", delay: 6500 },
        { text: "[OK] Mapping structural deployments of MediQR, GreenTech, SpaceTracker...", color: "text-cyan", delay: 8000 },
        { text: "[READY] Command deck open. Select navigations to dispatch.", color: "text-success", delay: 9500 }
    ];

    logsSequence.forEach(log => {
        setTimeout(() => {
            if (!consoleLogContainer) return;
            
            const line = document.createElement('div');
            line.className = `console-line ${log.color || ''}`;
            
            const prompt = document.createElement('span');
            prompt.className = 'console-prompt';
            prompt.textContent = '>';
            
            const content = document.createElement('span');
            content.textContent = ` ${log.text}`;
            
            line.appendChild(prompt);
            line.appendChild(content);
            
            // Append line before cursor line
            const cursorLine = consoleLogContainer.querySelector('.blinking-cursor-line');
            if (cursorLine) {
                consoleLogContainer.insertBefore(line, cursorLine);
                playBeep(400, 'sine', 0.05, 0.015);
            }
        }, log.delay);
    });

    // ---------------------------------------------------------
    // 6. TECH MATRIX SECTIONS SWITCHING
    // ---------------------------------------------------------
    const filterTabs = document.querySelectorAll('#skill-tabs-nav .tab-btn');
    const skillNodes = document.querySelectorAll('#skills-display-grid .skill-node');

    // Pre-process skill nodes to save original widths and metadata
    skillNodes.forEach(node => {
        const barFill = node.querySelector('.skill-bar-fill');
        const levelText = node.querySelector('.skill-level');
        const metadataEl = node.querySelector('.skill-metadata');
        
        if (barFill && levelText) {
            // Save original percentage width
            const pct = barFill.style.width || levelText.textContent.trim();
            node.setAttribute('data-target-width', pct);
        }
        if (metadataEl) {
            // Save original metadata text
            const text = metadataEl.textContent.trim();
            node.setAttribute('data-original-metadata', text);
            
            // Extract the key (part before the colon)
            const parts = text.split(':');
            const key = parts[0].trim();
            node.setAttribute('data-metadata-key', key);
        }
    });

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active classes
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const category = tab.dataset.category;
            
            const matchingNodes = [];
            const nonMatchingNodes = [];
            
            skillNodes.forEach(node => {
                const nodeCategory = node.dataset.category;
                if (category === 'all' || nodeCategory === category) {
                    matchingNodes.push(node);
                } else {
                    nonMatchingNodes.push(node);
                }
            });

            // Hide non-matching nodes immediately to clear screen
            nonMatchingNodes.forEach(node => {
                node.classList.add('filtered-out');
                node.style.opacity = '0';
                node.style.transform = 'translateY(15px) scale(0.95)';
                const barFill = node.querySelector('.skill-bar-fill');
                if (barFill) barFill.style.width = '0%';
            });

            // Sequentially load matching nodes
            matchingNodes.forEach((node, index) => {
                node.classList.remove('filtered-out');
                
                // Set initial hidden state for sequential load-in
                node.style.opacity = '0';
                node.style.transform = 'translateY(15px) scale(0.95)';
                node.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                
                const barFill = node.querySelector('.skill-bar-fill');
                if (barFill) {
                    barFill.style.transition = 'none';
                    barFill.style.width = '0%';
                }
                
                const metadataEl = node.querySelector('.skill-metadata');
                const key = node.getAttribute('data-metadata-key');
                const originalText = node.getAttribute('data-original-metadata');
                
                if (metadataEl && key) {
                    metadataEl.innerHTML = `<span class="metadata-loading">[INITIALIZING_${key}...]</span>`;
                }

                // Sequential delay
                setTimeout(() => {
                    node.style.opacity = '1';
                    node.style.transform = 'translateY(0) scale(1)';
                    
                    // Play typewriter-like click sound
                    if (audioEnabled) {
                        playBeep(900 + index * 50, 'sine', 0.04, 0.015);
                    }

                    // Animate progress bar fill
                    const targetWidth = node.getAttribute('data-target-width');
                    const levelText = node.querySelector('.skill-level');
                    if (barFill && targetWidth) {
                        // Force a reflow to ensure the transition from 0% is animated
                        barFill.offsetHeight; 
                        barFill.style.transition = 'width 0.8s cubic-bezier(0.25, 0.8, 0.25, 1)';
                        barFill.style.width = targetWidth;
                    }
                    if (levelText && targetWidth) {
                        const targetValue = parseInt(targetWidth) || 0;
                        animateCounter(levelText, targetValue, 800);
                    }

                    // Simulated terminal flash transition to lock state
                    setTimeout(() => {
                        if (metadataEl && originalText) {
                            metadataEl.innerHTML = originalText;
                            metadataEl.style.transition = 'text-shadow 0.3s ease';
                            metadataEl.style.textShadow = '0 0 8px var(--accent-cyan)';
                            setTimeout(() => {
                                metadataEl.style.textShadow = 'none';
                            }, 300);
                        }
                    }, 800);

                }, index * 100); // 100ms sequential typewriter entrance delay
            });
        });
    });

    // ---------------------------------------------------------
    // 6b. RE-TRIGGERING SCROLL ANIMATIONS FOR TECH_MATRIX
    // ---------------------------------------------------------
    
    // Initialize clearance badge original text
    const badgeElements = document.querySelectorAll('#tech-matrix .status-msg');
    badgeElements.forEach(elem => {
        const text = elem.textContent.trim();
        elem.setAttribute('data-original-msg', text);
        elem.textContent = ''; // start empty
    });

    // Helper function to animate numbers counting up
    function animateCounter(element, targetValue, durationMs = 1500) {
        const startTime = performance.now();
        
        if (element.animationFrameId) {
            cancelAnimationFrame(element.animationFrameId);
        }
        
        function update(currentTime) {
            const elapsedTime = currentTime - startTime;
            if (elapsedTime >= durationMs) {
                element.textContent = `${targetValue}%`;
                return;
            }
            const progress = elapsedTime / durationMs;
            const easeProgress = progress * (2 - progress); // easeOutQuad
            const currentValue = Math.floor(easeProgress * targetValue);
            element.textContent = `${currentValue}%`;
            element.animationFrameId = requestAnimationFrame(update);
        }
        
        element.animationFrameId = requestAnimationFrame(update);
    }

    // Helper function for continuous, infinite badge typewriter loop
    function runInfiniteTypewriter(elem) {
        const fullText = elem.getAttribute('data-original-msg');
        if (!fullText) return;

        let charIndex = 0;
        let isDeleting = false;
        const typingSpeed = 60;  // speed of typing letter-by-letter in ms
        const erasingSpeed = 30; // speed of backspacing in ms
        const pauseTime = 2000;  // 2 seconds pause for readability

        function loop() {
            // Guard clause: stop if parent says so
            if (elem.getAttribute('data-typewriter-stopped') === 'true') {
                return;
            }

            if (isDeleting) {
                // Erase letter-by-letter
                elem.textContent = fullText.substring(0, charIndex - 1);
                charIndex--;

                if (charIndex === 0) {
                    isDeleting = false;
                    elem.typewriterTimeout = setTimeout(loop, 200); // short pause before typing
                } else {
                    elem.typewriterTimeout = setTimeout(loop, erasingSpeed);
                }
            } else {
                // Type letter-by-letter
                elem.textContent = fullText.substring(0, charIndex + 1);
                charIndex++;

                if (charIndex === fullText.length) {
                    isDeleting = true;
                    elem.typewriterTimeout = setTimeout(loop, pauseTime);
                } else {
                    elem.typewriterTimeout = setTimeout(loop, typingSpeed);
                }
            }
        }

        // Reset and begin loop
        elem.setAttribute('data-typewriter-stopped', 'false');
        loop();
    }

    function triggerMatrixAnimations() {
        // 1. Animate visible skill nodes
        const activeSkillNodes = document.querySelectorAll('#skills-display-grid .skill-node:not(.filtered-out)');
        activeSkillNodes.forEach((node, index) => {
            const barFill = node.querySelector('.skill-bar-fill');
            const levelText = node.querySelector('.skill-level');
            const targetWidth = node.getAttribute('data-target-width');
            
            if (barFill && targetWidth) {
                barFill.style.transition = 'none';
                barFill.style.width = '0%';
                
                // Force reflow
                barFill.offsetHeight;
                
                barFill.style.transition = 'width 1.5s cubic-bezier(0.25, 0.8, 0.25, 1)';
                barFill.style.width = targetWidth;
            }
            
            if (levelText && targetWidth) {
                const targetValue = parseInt(targetWidth) || 0;
                animateCounter(levelText, targetValue, 1500);
            }
        });
        
        // 2. Start infinite typewriters for clearance badges
        badgeElements.forEach((elem, index) => {
            if (elem.typewriterTimeout) {
                clearTimeout(elem.typewriterTimeout);
            }
            elem.setAttribute('data-typewriter-stopped', 'false');
            
            setTimeout(() => {
                runInfiniteTypewriter(elem);
            }, index * 200); // Stagger loop starts slightly
        });
    }

    function resetMatrixAnimations() {
        // Reset skills
        skillNodes.forEach(node => {
            const barFill = node.querySelector('.skill-bar-fill');
            const levelText = node.querySelector('.skill-level');
            
            if (barFill) {
                barFill.style.transition = 'none';
                barFill.style.width = '0%';
            }
            if (levelText) {
                if (levelText.animationFrameId) {
                    cancelAnimationFrame(levelText.animationFrameId);
                }
                levelText.textContent = '0%';
            }
        });
        
        // Stop infinite typewriters and clear text
        badgeElements.forEach(elem => {
            elem.setAttribute('data-typewriter-stopped', 'true');
            if (elem.typewriterTimeout) {
                clearTimeout(elem.typewriterTimeout);
            }
            elem.textContent = '';
        });
    }

    // Scroll observer specific to #tech-matrix (continuous re-triggering)
    const techMatrixSection = document.getElementById('tech-matrix');
    if (techMatrixSection) {
        const matrixObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    triggerMatrixAnimations();
                } else {
                    resetMatrixAnimations();
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -40px 0px'
        });
        
        matrixObserver.observe(techMatrixSection);
    }



    // ---------------------------------------------------------
    // 8. NAVIGATION SCROLL SPY & MOBILE MENU
    // ---------------------------------------------------------
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.desktop-nav .nav-link');
    const mobileLinks = document.querySelectorAll('.mobile-nav-menu .mobile-nav-link');

    // Scroll spy tracker
    window.addEventListener('scroll', () => {
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 150)) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });

        mobileLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });

    // Mobile Hamburger Menu Trigger
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileNavLinks = document.getElementById('mobile-nav-links');

    if (mobileMenuToggle && mobileNavLinks) {
        mobileMenuToggle.addEventListener('click', () => {
            const isVisible = mobileNavLinks.style.display === 'flex';
            
            if (isVisible) {
                mobileNavLinks.style.display = 'none';
                mobileMenuToggle.classList.remove('open');
            } else {
                mobileNavLinks.style.display = 'flex';
                mobileMenuToggle.classList.add('open');
                playClickSound();
            }
        });

        // Close menu when clicking links
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileNavLinks.style.display = 'none';
                mobileMenuToggle.classList.remove('open');
            });
        });
    }

    // ---------------------------------------------------------
    // 9. SECURE UPLINK MESSAGE ROUTING LOGIC
    // ---------------------------------------------------------
    const contactForm = document.getElementById('contact-terminal-form');
    const diagnosticsConsole = document.getElementById('form-diagnostics-logs');
    const submitBtn = document.getElementById('submit-transmission-btn');

    if (contactForm && diagnosticsConsole) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nameInput = document.getElementById('form-sender-name').value;
            
            // Disable submit button during transmission to prevent double sending
            if (submitBtn) {
                submitBtn.disabled = true;
                const btnText = submitBtn.querySelector('.btn-inner-text');
                if (btnText) btnText.textContent = "TRANSMITTING...";
            }
            
            // Dynamic Timestamp helper
            const getTimestamp = () => {
                const now = new Date();
                return `[${now.toTimeString().split(' ')[0]}]`;
            };

            // Write logging steps to diagnostics terminal simulator
            const addLogLine = (text, className = '') => {
                const logLine = document.createElement('div');
                logLine.className = `log-line ${className}`;
                logLine.innerHTML = `<span class="log-timestamp">${getTimestamp()}</span> ${text}`;
                diagnosticsConsole.appendChild(logLine);
                diagnosticsConsole.scrollTop = diagnosticsConsole.scrollHeight;
                playBeep(600, 'sine', 0.05, 0.02);
            };

            // Start transmission sequence logs
            addLogLine(`INITIALIZING TRANSMISSION... Sender: "${nameInput}"`, 'text-cyan');
            
            setTimeout(() => {
                addLogLine(`ENVELOPE_LOCK: Serializing message body to JSON logs...`);
            }, 800);

            setTimeout(() => {
                addLogLine(`SECURE_TUNNEL: Routing packages via Formspree gateway...`);
            }, 1800);

            setTimeout(() => {
                addLogLine(`CRYPT_CHECK: Packing client credentials securely...`);
            }, 2800);

            // Trigger real AJAX POST request to Formspree
            const formData = new FormData(contactForm);
            const fetchPromise = fetch(contactForm.action || 'https://formspree.io/f/meewojno', {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            // Wait for both the visual simulation timing and the fetch request response
            Promise.all([
                fetchPromise,
                new Promise(resolve => setTimeout(resolve, 3800))
            ])
            .then(([response]) => {
                if (response.ok) {
                    addLogLine(`UPLINK_SUCCESS: Message package successfully delivered to 24211a05gm@bvrit.ac.in`, 'text-success');
                    playSuccessSweep();
                    contactForm.reset();
                } else {
                    addLogLine(`UPLINK_ERROR: Gateway rejected package with status ${response.status}`, 'text-error');
                }
            })
            .catch(error => {
                console.error('Submission error:', error);
                addLogLine(`UPLINK_ERROR: Connection timed out or server unreachable`, 'text-error');
            })
            .finally(() => {
                // Restore button state
                if (submitBtn) {
                    submitBtn.disabled = false;
                    const btnText = submitBtn.querySelector('.btn-inner-text');
                    if (btnText) btnText.textContent = "EXECUTE_TRANSMISSION";
                }
            });
        });
    }

    // ---------------------------------------------------------
    // 10. REVEAL ON SCROLL INTERSECTION OBSERVER
    // ---------------------------------------------------------
    const revealSelectors = [
        '.section-header-container',
        '.project-card',
        '.skill-node',
        '.clearance-card',
        '.timeline-entry',
        '.uplink-form-wrapper',
        '.uplink-logs-wrapper'
    ];

    // Auto-apply reveal class to selected components
    revealSelectors.forEach(selector => {
        document.querySelectorAll(selector).forEach(elem => {
            elem.classList.add('reveal-element');
        });
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target); // Trigger once
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    // Start observing revealable elements
    document.querySelectorAll('.reveal-element').forEach(elem => {
        revealObserver.observe(elem);
    });

    // ---------------------------------------------------------
    // 11. PROJECT VIDEO HOVER PREVIEWS
    // ---------------------------------------------------------
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        const previewContainer = card.querySelector('.project-video-preview');
        if (!previewContainer) return; // Skip if no preview container
        
        const videoUrl = previewContainer.getAttribute('data-video-url');
        const thumbnail = previewContainer.querySelector('.static-thumbnail');
        let hoverTimeout = null;
        
        card.addEventListener('mouseenter', () => {
            // Debounce delay of 200ms to prevent loading streams on rapid cursor passes
            hoverTimeout = setTimeout(() => {
                if (!previewContainer.querySelector('iframe')) {
                    const iframe = document.createElement('iframe');
                    iframe.src = videoUrl;
                    iframe.title = "YouTube Video Preview";
                    iframe.allow = "autoplay; encrypted-media";
                    iframe.setAttribute('frameborder', '0');
                    
                    // Hide thumbnail once video has started mounting
                    if (thumbnail) thumbnail.style.opacity = '0';
                    
                    previewContainer.appendChild(iframe);
                }
            }, 200);
        });
        
        card.addEventListener('mouseleave', () => {
            if (hoverTimeout) {
                clearTimeout(hoverTimeout);
            }
            
            // Instantly unmount iframe to cut the stream
            const iframe = previewContainer.querySelector('iframe');
            if (iframe) {
                iframe.remove();
            }
            
            // Restore thumbnail opacity
            if (thumbnail) {
                thumbnail.style.opacity = '1';
            }
        });
    });
});
