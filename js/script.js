 // Theme Switcher
        const themeSwitcher = document.querySelector('.theme-switcher');
        const themeIcon = themeSwitcher.querySelector('i');

        themeSwitcher.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');

            if (document.body.classList.contains('dark-mode')) {
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
            } else {
                themeIcon.classList.remove('fa-sun');
                themeIcon.classList.add('fa-moon');
            }
        });

        // Simple Hero Slider
        const heroSlides = document.querySelectorAll('.hero-slide');
        let currentSlide = 0;

        function showSlide(n) {
            heroSlides.forEach(slide => slide.classList.remove('active'));
            currentSlide = (n + heroSlides.length) % heroSlides.length;
            heroSlides[currentSlide].classList.add('active');
        }

        // Auto slide change
        setInterval(() => {
            showSlide(currentSlide + 1);
        }, 5000);

        // Product quick view simulation
        const quickViewButtons = document.querySelectorAll('.action-btn .fa-eye');
        quickViewButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                alert('Quick view feature would open a modal with product details here!');
            });
        });

        // Countdown Timer
        function updateCountdown() {
            const days = document.getElementById('days');
            const hours = document.getElementById('hours');
            const minutes = document.getElementById('minutes');
            const seconds = document.getElementById('seconds');

            let daysVal = parseInt(days.textContent);
            let hoursVal = parseInt(hours.textContent);
            let minutesVal = parseInt(minutes.textContent);
            let secondsVal = parseInt(seconds.textContent);

            secondsVal--;

            if (secondsVal < 0) {
                secondsVal = 59;
                minutesVal--;

                if (minutesVal < 0) {
                    minutesVal = 59;
                    hoursVal--;

                    if (hoursVal < 0) {
                        hoursVal = 23;
                        daysVal--;

                        if (daysVal < 0) {
                            // Countdown finished
                            daysVal = 0;
                            hoursVal = 0;
                            minutesVal = 0;
                            secondsVal = 0;
                            return;
                        }
                    }
                }
            }

            days.textContent = daysVal.toString().padStart(2, '0');
            hours.textContent = hoursVal.toString().padStart(2, '0');
            minutes.textContent = minutesVal.toString().padStart(2, '0');
            seconds.textContent = secondsVal.toString().padStart(2, '0');
        }

        setInterval(updateCountdown, 1000);