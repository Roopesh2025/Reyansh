// Mobile Navigation Toggle

document.addEventListener('DOMContentLoaded', function() {

    const navToggle = document.getElementById('navToggle');

    const navList = document.querySelector('.nav__list');

    if (navToggle && navList) {

        navToggle.addEventListener('click', function() {

            navList.classList.toggle('show');

        });

        // Close mobile menu when clicking on a link

        const navLinks = document.querySelectorAll('.nav__link');

        navLinks.forEach(link => {

            link.addEventListener('click', function() {

                navList.classList.remove('show');

            });

        });

        // Close mobile menu when clicking outside

        document.addEventListener('click', function(event) {

            if (!navToggle.contains(event.target) && !navList.contains(event.target)) {

                navList.classList.remove('show');

            }

        });

    }

});

// Smooth Scrolling and Active Navigation

document.addEventListener('DOMContentLoaded', function() {

    const navLinks = document.querySelectorAll('.nav__link[href^="#"]');

    const sections = document.querySelectorAll('section[id]');

    // Smooth scrolling for navigation links

    navLinks.forEach(link => {

        link.addEventListener('click', function(e) {

            e.preventDefault();

            const targetId = this.getAttribute('href').substring(1);

            const targetSection = document.getElementById(targetId);

            if (targetSection) {

                const headerHeight = document.querySelector('.header').offsetHeight;

                const targetPosition = targetSection.offsetTop - headerHeight - 20;

                window.scrollTo({

                    top: targetPosition,

                    behavior: 'smooth'

                });

            }

        });

    });

    // Update active navigation link on scroll

    function updateActiveNav() {

        let current = '';

        const scrollY = window.pageYOffset;

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 90;

            if (scrollY > sectionTop) {

                current = section.getAttribute('id');

            }

        });

        navLinks.forEach(link => {

            link.classList.remove('active');

            if (link.getAttribute('href') === '#' + current) {

                link.classList.add('active');

            }

        });

    }

    window.addEventListener('scroll', updateActiveNav);

});
 