    // Loader
        window.onload = () => {
            const loader = document.getElementById('loader');
            loader.style.opacity = '0';
            setTimeout(() => loader.style.display = 'none', 800);
            reveal();
        };

        // Scroll Reveal
        function reveal() {
            var reveals = document.querySelectorAll(".reveal");
            for (var i = 0; i < reveals.length; i++) {
                var windowHeight = window.innerHeight;
                var elementTop = reveals[i].getBoundingClientRect().top;
                var elementVisible = 150;
                if (elementTop < windowHeight - elementVisible) {
                    reveals[i].classList.add("active");
                }
            }
        }
        window.addEventListener("scroll", reveal);

        // Navbar Scroll
        window.addEventListener('scroll', () => {
            const nav = document.getElementById('navbar');
            if (window.scrollY > 100) nav.classList.add('scrolled');
            else nav.classList.remove('scrolled');
        });

        // Mobile Menu
        function toggleMenu() {
            document.getElementById('navLinks').classList.toggle('active');
        }

        // Service Card
        function toggleService(card) {
            const isActive = card.classList.contains('active');
            document.querySelectorAll('.service-card').forEach(c => c.classList.remove('active'));
            if (!isActive) card.classList.add('active');
        }

        // Comparison Slider
        const slider = document.getElementById('comparisonSlider');
        slider.oninput = (e) => {
            const val = e.target.value;
            document.getElementById('afterImage').style.width = val + '%';
            document.getElementById('sliderHandle').style.left = val + '%';
        };

        // Lightbox
        function openLightbox(src) {
            const lb = document.getElementById('lightbox');
            document.getElementById('lightboxImg').src = src;
            lb.style.display = 'flex';
        }

        // Booking Modal
        function handleBooking(e) {
            e.preventDefault();
            document.getElementById('confirm-modal').style.display = 'flex';
        }

        function closeModal() {
            document.getElementById('confirm-modal').style.display = 'none';
        }
