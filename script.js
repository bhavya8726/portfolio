       /* =========================================
           1. CANVAS PARTICLE ANIMATION
           ========================================= */
        const canvas = document.getElementById('particles-canvas');
        const ctx = canvas.getContext('2d');

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        let particlesArray;

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2;
                this.speedX = (Math.random() * 0.5) - 0.25;
                this.speedY = (Math.random() * 0.5) - 0.25;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                // Bounce off edges
                if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
                if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
            }
            draw() {
                ctx.fillStyle = '#00d4ff';
                ctx.globalAlpha = 0.5;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function initParticles() {
            particlesArray = [];
            let numberOfParticles = (canvas.height * canvas.width) / 15000;
            for (let i = 0; i < numberOfParticles; i++) {
                particlesArray.push(new Particle());
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
                particlesArray[i].draw();
            }
            requestAnimationFrame(animateParticles);
        }

        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initParticles();
        });

        initParticles();
        animateParticles();

        /* =========================================
           2. TYPEWRITER ANIMATION
           ========================================= */
        const typeTextElement = document.getElementById('typewriter');
        const phrases = ["BCA Student", "Python & JavaScript Developer", "Problem Solver"];
        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 100;

        function typeWriter() {
            const currentPhrase = phrases[phraseIndex];

            if (isDeleting) {
                typeTextElement.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 50;
            } else {
                typeTextElement.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 100;
            }

            if (!isDeleting && charIndex === currentPhrase.length) {
                isDeleting = true;
                typeSpeed = 2000; // Pause at end
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                typeSpeed = 500;
            }

            setTimeout(typeWriter, typeSpeed);
        }

        document.addEventListener('DOMContentLoaded', typeWriter);

        /* =========================================
           3. SCROLL REVEAL
           ========================================= */
        function revealOnScroll() {
            const reveals = document.querySelectorAll('.reveal');
            const windowHeight = window.innerHeight;
            const elementVisible = 150;

            for (let i = 0; i < reveals.length; i++) {
                const elementTop = reveals[i].getBoundingClientRect().top;
                if (elementTop < windowHeight - elementVisible) {
                    reveals[i].classList.add('active');
                }
            }
        }

        window.addEventListener('scroll', revealOnScroll);
        // Trigger once on load
        revealOnScroll();

        /* =========================================
           4. CONTACT FORM LOGIC (EMAIL / WHATSAPP)
           ========================================= */
        const form = document.getElementById('contactForm');
        const toggle = document.getElementById('msgModeToggle');
        const submitBtn = document.getElementById('submitBtn');
        const statusMsg = document.getElementById('statusMessage');

        // Update button text on toggle
        toggle.addEventListener('change', function () {
            if (this.checked) {
                submitBtn.innerText = "Send via WhatsApp";
                submitBtn.classList.remove('btn-primary-custom');
                submitBtn.classList.add('btn-success');
            } else {
                submitBtn.innerText = "Send Message";
                submitBtn.classList.add('btn-primary-custom');
                submitBtn.classList.remove('btn-success');
            }
        });

        form.addEventListener('submit', function (e) {
            e.preventDefault();

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            // Simple validation
            if (!name || !email || !message) return;

            if (toggle.checked) {
                // WhatsApp Logic
                const phoneNumber = "917016534083";
                const text = `Hi, I am ${name} (${email}). ${message}`;
                const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;

                // Open WhatsApp
                window.open(url, '_blank');

                showSuccess("Opening WhatsApp...");
            } else {
                // Email Logic (mailto simulation)
                const mailtoLink = `mailto:bhavyananda226@gmail.com?subject=Portfolio Contact from ${name}&body=Name: ${name}%0D%0AEmail: ${email}%0D%0AMessage: ${message}`;
                window.location.href = mailtoLink;

                showSuccess("Email client opened!");
            }
        });

        function showSuccess(msg) {
            statusMsg.innerText = msg;
            statusMsg.style.display = 'block';
            form.reset();
            setTimeout(() => {
                statusMsg.style.display = 'none';
            }, 3000);
        }
        const cursor = document.querySelector('.cursor-follower');
        let mouseX = 0, mouseY = 0; // Mouse position
        let cursorX = 0, cursorY = 0; // Cursor position

        // Update mouse coordinates
        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        // Smooth animation loop
        function animate() {
            // Determine how fast the cursor catches up (0.1 = slow/smooth)
            let distX = mouseX - cursorX;
            let distY = mouseY - cursorY;

            cursorX = cursorX + (distX * 0.15);
            cursorY = cursorY + (distY * 0.15);

            cursor.style.left = cursorX + 'px';
            cursor.style.top = cursorY + 'px';

            requestAnimationFrame(animate);
        }
        animate();

        // Scale up when hovering over links or buttons
        const interactives = document.querySelectorAll('a, button, .glass-card, .contact-input');
        interactives.forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('cursor-hover'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('cursor-hover'));
        });

        /* =========================================
           5. 3D TILT EFFECT INITIALIZATION
           ========================================= */
        VanillaTilt.init(document.querySelectorAll(".glass-card"), {
            max: 15,          // Max tilt rotation (degrees)
            speed: 400,       // Speed of the enter/exit transition
            glare: true,      // Enables the reflection effect
            "max-glare": 0.2, // Sets maximum glare opacity
            gyroscope: true   // Allows tilting on mobile devices
        });

        let lastScroll = 0;
        window.addEventListener("scroll", () => {
            const currentScroll = window.pageYOffset;
            const navbar = document.querySelector(".navbar");

            if (currentScroll <= 0) {
                navbar.style.boxShadow = "none";
            }
            if (currentScroll > lastScroll && currentScroll > 100) {
                // Scrolling down
                navbar.style.transform = "translateY(-100%)";
            } else {
                // Scrolling up
                navbar.style.transform = "translateY(0)";
                navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,0.5)";
            }
            lastScroll = currentScroll;
        });
        const magnetLinks = document.querySelectorAll('.nav-link, .btn-custom');
        magnetLinks.forEach(link => {
            link.addEventListener('mousemove', (e) => {
                const pos = link.getBoundingClientRect();
                const x = e.clientX - pos.left - pos.width / 2;
                const y = e.clientY - pos.top - pos.height / 2;
                link.style.transform = `translate(${x * 0.3}px, ${y * 0.5}px)`;
            });
            link.addEventListener('mouseleave', () => {
                link.style.transform = 'translate(0px, 0px)';
            });
        });