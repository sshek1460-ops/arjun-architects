/**
 * Arjun Architects - Website Core JavaScript
 * Handles: Preloader, Responsive Navbar, GSAP Scroll Reveals, 
 * Portfolio Masonry Filters, Testimonials, Interactive Booking Calendar,
 * and WEBEE DEVELOPERS signature popup control.
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. PRELOADER DISMISSAL
    // ==========================================
    const preloader = document.getElementById('preloader');
    
    // Fallback to remove preloader after 3.5 seconds if window load is slow
    const preloaderTimeout = setTimeout(dismissPreloader, 3500);

    window.addEventListener('load', () => {
        clearTimeout(preloaderTimeout);
        // Add a slight delay to let the drawing path finish gracefully
        setTimeout(dismissPreloader, 1000);
    });

    function dismissPreloader() {
        if (preloader && !preloader.classList.contains('dismiss')) {
            preloader.classList.add('dismiss');
            // Trigger Hero entrance animations once preloader dismisses
            triggerHeroAnimations();
        }
    }

    // ==========================================
    // 2. MOBILE MENU DRAWER & GLASSY NAVBAR
    // ==========================================
    const navbar = document.getElementById('navbar');
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Scroll Navbar Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close Menu when clicking Links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
            
            // Set Active Menu State manually on click
            navLinks.forEach(item => item.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // ==========================================
    // 3. GSAP ENTRANCE & SCROLL ANIMATIONS
    // ==========================================
    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    function triggerHeroAnimations() {
        // Hero Content reveals
        gsap.from('#hero-rating-badge', {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out'
        });

        gsap.from('#hero-title', {
            y: 40,
            opacity: 0,
            duration: 1,
            delay: 0.2,
            ease: 'power4.out'
        });

        gsap.from('#hero-subtitle', {
            y: 30,
            opacity: 0,
            duration: 0.8,
            delay: 0.4,
            ease: 'power3.out'
        });

        gsap.from('#hero-ctas', {
            y: 20,
            opacity: 0,
            duration: 0.8,
            delay: 0.6,
            ease: 'power3.out'
        });

        gsap.from('#hero-visual', {
            x: 50,
            opacity: 0,
            duration: 1.2,
            delay: 0.3,
            ease: 'power3.out'
        });
    }

    // Scroll Reveals
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            y: 40,
            opacity: 0,
            duration: 0.8,
            ease: 'power2.out'
        });
    });

    // Counter Stats Animation
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        gsap.fromTo(counter, {
            textContent: 0
        }, {
            textContent: target,
            duration: 2.5,
            ease: 'power1.out',
            scrollTrigger: {
                trigger: counter,
                start: 'top 90%'
            },
            snap: { textContent: 1 },
            onUpdate: function() {
                // Formatting for outputting integers
                counter.innerHTML = Math.floor(counter.textContent);
            }
        });
    });

    // ==========================================
    // 4. PORTFOLIO SHOWCASE FILTERS & ZOOM
    // ==========================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active classes
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                if (filterValue === 'all' || item.classList.contains(filterValue)) {
                    gsap.to(item, {
                        scale: 1,
                        opacity: 1,
                        duration: 0.4,
                        display: 'block',
                        ease: 'power2.out'
                    });
                } else {
                    gsap.to(item, {
                        scale: 0.8,
                        opacity: 0,
                        duration: 0.4,
                        display: 'none',
                        ease: 'power2.out'
                    });
                }
            });
        });
    });

    // Lightbox Functionality
    const lightbox = document.getElementById('portfolio-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close-btn');
    const zoomButtons = document.querySelectorAll('.btn-portfolio-zoom');

    zoomButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const card = btn.closest('.portfolio-item');
            const img = card.querySelector('.portfolio-img');
            const title = card.querySelector('.portfolio-title').textContent;
            const cat = card.querySelector('.portfolio-cat').textContent;

            lightboxImg.src = img.src;
            lightboxCaption.innerHTML = `<strong>${title}</strong> — ${cat}`;
            lightbox.style.display = 'block';
            lightbox.setAttribute('aria-hidden', 'false');
        });
    });

    function closeLightbox() {
        lightbox.style.display = 'none';
        lightbox.setAttribute('aria-hidden', 'true');
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    // ==========================================
    // 5. TESTIMONIALS CAROUSEL SLIDER
    // ==========================================
    const reviewsWrapper = document.getElementById('reviews-wrapper');
    const reviewCards = document.querySelectorAll('.review-card');
    const sliderDots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    const totalSlides = reviewCards.length;
    let autoSlideInterval;

    function goToSlide(index) {
        if (index < 0) index = totalSlides - 1;
        if (index >= totalSlides) index = 0;
        
        currentSlide = index;
        reviewsWrapper.style.transform = `translateX(-${currentSlide * 100}%)`;
        
        // Update dots
        sliderDots.forEach(dot => dot.classList.remove('active'));
        sliderDots[currentSlide].classList.add('active');
    }

    sliderDots.forEach(dot => {
        dot.addEventListener('click', () => {
            const slideIndex = parseInt(dot.getAttribute('data-slide'));
            goToSlide(slideIndex);
            resetAutoSlide();
        });
    });

    function startAutoSlide() {
        autoSlideInterval = setInterval(() => {
            goToSlide(currentSlide + 1);
        }, 5000); // Shift slide every 5 seconds
    }

    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    }

    startAutoSlide();

    // ==========================================
    // 6. MULTI-STEP APPOINTMENT SYSTEM (CALENDAR)
    // ==========================================
    const appointmentForm = document.getElementById('appointment-form');
    const formSteps = document.querySelectorAll('.form-step-content');
    const stepIndicators = document.querySelectorAll('.step-indicator');
    const nextStepBtns = document.querySelectorAll('.btn-next-step');
    const prevStepBtns = document.querySelectorAll('.btn-prev-step');
    const btnGotoStep3 = document.getElementById('btn-goto-step-3');
    
    let currentStep = 1;

    // Step navigation
    nextStepBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (validateStep(currentStep)) {
                transitionStep(currentStep + 1);
            }
        });
    });

    prevStepBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            transitionStep(currentStep - 1);
        });
    });

    function transitionStep(targetStep) {
        // Step classes updates
        formSteps.forEach(step => step.classList.remove('active'));
        document.getElementById(`step-${targetStep}-content`).classList.add('active');

        stepIndicators.forEach(ind => {
            const indStep = parseInt(ind.getAttribute('data-step'));
            if (indStep === targetStep) {
                ind.classList.add('active');
                ind.classList.remove('completed');
            } else if (indStep < targetStep) {
                ind.classList.add('completed');
                ind.classList.remove('active');
            } else {
                ind.classList.remove('active', 'completed');
            }
        });

        currentStep = targetStep;
    }

    function validateStep(step) {
        if (step === 1) {
            // Check that a service is selected (always checked by default radio)
            return true;
        }
        if (step === 2) {
            // Check if date and time slots are filled
            const dateVal = document.getElementById('selected-date').value;
            const timeVal = document.getElementById('selected-time').value;
            if (!dateVal || !timeVal) {
                alert('Please select both a date and a time slot.');
                return false;
            }
            return true;
        }
        return true;
    }

    // Dynamic Custom Calendar Generation
    const calendarDaysContainer = document.getElementById('calendar-days');
    const calendarMonthYear = document.getElementById('calendar-month-year');
    const prevMonthBtn = document.getElementById('prev-month-btn');
    const nextMonthBtn = document.getElementById('next-month-btn');

    let calendarDate = new Date(); // Today's date reference
    let today = new Date();
    let selectedDateObj = null;

    function renderCalendar() {
        const year = calendarDate.getFullYear();
        const month = calendarDate.getMonth();

        // Month Names
        const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
        calendarMonthYear.textContent = `${monthNames[month]} ${year}`;

        // Get first day of the month & total days
        const firstDayIndex = new Date(year, month, 1).getDay();
        const totalDays = new Date(year, month + 1, 0).getDate();

        // Clear container
        calendarDaysContainer.innerHTML = '';

        // Add blank cells for preceding days
        for (let i = 0; i < firstDayIndex; i++) {
            const emptyCell = document.createElement('div');
            emptyCell.classList.add('calendar-day-cell', 'disabled');
            calendarDaysContainer.appendChild(emptyCell);
        }

        // Add day cells
        for (let day = 1; day <= totalDays; day++) {
            const dayCell = document.createElement('div');
            dayCell.classList.add('calendar-day-cell');
            dayCell.textContent = day;

            const thisCellDate = new Date(year, month, day);
            
            // Check if day is in past or Sunday (closed)
            const isSunday = thisCellDate.getDay() === 0;
            const isPast = thisCellDate.setHours(0,0,0,0) < today.setHours(0,0,0,0);

            if (isPast || isSunday) {
                dayCell.classList.add('disabled');
            } else {
                // If it is selected, add active style
                if (selectedDateObj && 
                    selectedDateObj.getDate() === day && 
                    selectedDateObj.getMonth() === month && 
                    selectedDateObj.getFullYear() === year) {
                    dayCell.classList.add('active');
                }

                dayCell.addEventListener('click', () => {
                    // Update selection
                    document.querySelectorAll('.calendar-day-cell').forEach(c => c.classList.remove('active'));
                    dayCell.classList.add('active');
                    
                    selectedDateObj = new Date(year, month, day);
                    
                    // Format date as YYYY-MM-DD
                    const formattedDate = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                    document.getElementById('selected-date').value = formattedDate;
                    
                    checkCalendarSlotSelections();
                });
            }

            calendarDaysContainer.appendChild(dayCell);
        }
    }

    prevMonthBtn.addEventListener('click', () => {
        // Only allow going back to current month, not prior months
        if (calendarDate.getMonth() !== today.getMonth() || calendarDate.getFullYear() !== today.getFullYear()) {
            calendarDate.setMonth(calendarDate.getMonth() - 1);
            renderCalendar();
        }
    });

    nextMonthBtn.addEventListener('click', () => {
        calendarDate.setMonth(calendarDate.getMonth() + 1);
        renderCalendar();
    });

    // Time Slot selection
    const timeSlotBtns = document.querySelectorAll('.time-slot-btn');
    timeSlotBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            timeSlotBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            document.getElementById('selected-time').value = btn.getAttribute('data-time');
            checkCalendarSlotSelections();
        });
    });

    function checkCalendarSlotSelections() {
        const dateVal = document.getElementById('selected-date').value;
        const timeVal = document.getElementById('selected-time').value;
        
        if (dateVal && timeVal) {
            btnGotoStep3.disabled = false;
        } else {
            btnGotoStep3.disabled = true;
        }
    }

    renderCalendar();

    // Form Submission & LocalStorage persistence
    appointmentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Final validation
        let isValid = true;
        const nameField = document.getElementById('client-name');
        const phoneField = document.getElementById('client-phone');
        const descField = document.getElementById('client-message');

        if (!nameField.value.trim()) {
            nameField.closest('.form-field').classList.add('error');
            isValid = false;
        } else {
            nameField.closest('.form-field').classList.remove('error');
        }

        if (!phoneField.value.trim()) {
            phoneField.closest('.form-field').classList.add('error');
            isValid = false;
        } else {
            phoneField.closest('.form-field').classList.remove('error');
        }

        if (!descField.value.trim()) {
            descField.closest('.form-field').classList.add('error');
            isValid = false;
        } else {
            descField.closest('.form-field').classList.remove('error');
        }

        if (!isValid) return;

        // Process data
        const service = document.querySelector('input[name="consultation_type"]:checked').value;
        const date = document.getElementById('selected-date').value;
        const time = document.getElementById('selected-time').value;
        const name = nameField.value.trim();
        const phone = phoneField.value.trim();
        const email = document.getElementById('client-email').value.trim();
        const message = descField.value.trim();

        const bookingObj = {
            id: Date.now(),
            service,
            date,
            time,
            name,
            phone,
            email,
            message,
            timestamp: new Date().toISOString()
        };

        // Cache appointment in LocalStorage
        let currentBookings = JSON.parse(localStorage.getItem('arjun_appointments') || '[]');
        currentBookings.push(bookingObj);
        localStorage.setItem('arjun_appointments', JSON.stringify(currentBookings));

        // Display Summary Receipt details
        document.getElementById('receipt-service').textContent = service;
        document.getElementById('receipt-datetime').textContent = `${date} at ${time}`;
        document.getElementById('receipt-name').textContent = name;

        // Animate transition to Success state
        appointmentForm.style.display = 'none';
        document.getElementById('booking-success-screen').classList.add('active');
    });

    // Reset Booking screen back to step 1
    const resetBookingBtn = document.getElementById('btn-reset-booking');
    resetBookingBtn.addEventListener('click', () => {
        // Clear fields
        appointmentForm.reset();
        document.getElementById('selected-date').value = '';
        document.getElementById('selected-time').value = '';
        selectedDateObj = null;
        timeSlotBtns.forEach(btn => btn.classList.remove('active'));
        btnGotoStep3.disabled = true;

        // Reset step
        transitionStep(1);

        // Show form & hide success
        appointmentForm.style.display = 'block';
        document.getElementById('booking-success-screen').classList.remove('active');
        renderCalendar();
    });

    // ==========================================
    // 7. WEBEE DEVELOPERS POPUP NOTIFICATION
    // ==========================================
    const webeePopup = document.getElementById('webee-popup-card');
    const webeeCloseBtn = document.getElementById('webee-popup-close-btn');
    const signatureTrigger = document.getElementById('dev-signature-trigger');
    let hasPoppedUp = false;

    // Trigger on scroll near bottom of page
    window.addEventListener('scroll', () => {
        const threshold = document.documentElement.scrollHeight - window.innerHeight - 150;
        if (window.scrollY >= threshold && !hasPoppedUp) {
            triggerWebeePopup();
        }
    });

    // Trigger on click footer developer text
    signatureTrigger.addEventListener('click', (e) => {
        e.preventDefault();
        triggerWebeePopup();
    });

    function triggerWebeePopup() {
        webeePopup.classList.add('show');
        hasPoppedUp = true;
    }

    webeeCloseBtn.addEventListener('click', () => {
        webeePopup.classList.remove('show');
    });
});
