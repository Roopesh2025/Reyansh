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

// Energy Usage Calculator Function
function calculateUsage() {
    const lights = parseInt(document.getElementById('lights').value) || 0;
    const fans = parseInt(document.getElementById('fans').value) || 0;
    const acs = parseInt(document.getElementById('acs').value) || 0;
    const washing = parseInt(document.getElementById('washing').value) || 0;
    const fridge = parseInt(document.getElementById('fridge').value) || 0;
    const others = parseFloat(document.getElementById('others').value) || 0;

    const lightsDaily = (lights * 10 * 5) / 1000;
    const fansDaily = (fans * 70 * 8) / 1000;
    const acsDaily = (acs * 1500 * 6) / 1000;
    const washingDaily = (washing * 500 * 1) / 1000;
    const fridgeDaily = (fridge * 150 * 24) / 1000;
    const othersDaily = others;

    document.getElementById('lightsConsumption').textContent = lightsDaily.toFixed(2) + ' kWh/day';
    document.getElementById('fansConsumption').textContent = fansDaily.toFixed(2) + ' kWh/day';
    document.getElementById('acsConsumption').textContent = acsDaily.toFixed(2) + ' kWh/day';
    document.getElementById('washingConsumption').textContent = washingDaily.toFixed(2) + ' kWh/day';
    document.getElementById('fridgeConsumption').textContent = fridgeDaily.toFixed(2) + ' kWh/day';
    document.getElementById('othersConsumption').textContent = othersDaily.toFixed(2) + ' kWh/day';

    const dailyTotal = lightsDaily + fansDaily + acsDaily + washingDaily + fridgeDaily + othersDaily;
    const monthlyTotal = dailyTotal * 30;
    const yearlyTotal = dailyTotal * 365;
    const monthlyCost = monthlyTotal * 8;

    document.getElementById('dailyTotal').textContent = dailyTotal.toFixed(2);
    document.getElementById('monthlyTotal').textContent = monthlyTotal.toFixed(1);
    document.getElementById('yearlyTotal').textContent = yearlyTotal.toFixed(0);
    document.getElementById('monthlyCost').textContent = '₹' + monthlyCost.toFixed(0);

    let recommendation, systemCost, savings;
    if (dailyTotal <= 12) {
        recommendation = '3kW Solar System (Single Phase)';
        systemCost = '₹2,20,000';
        savings = (monthlyCost * 0.85).toFixed(0);
    } else if (dailyTotal <= 20) {
        recommendation = '5kW Solar System (Single Phase)';
        systemCost = '₹3,40,000';
        savings = (monthlyCost * 0.9).toFixed(0);
    } else {
        recommendation = '5kW Solar System (Three Phase)';
        systemCost = '₹3,60,000';
        savings = (monthlyCost * 0.9).toFixed(0);
    }

    document.getElementById('recommendationText').innerHTML = `
        Based on your consumption of ${dailyTotal.toFixed(2)} kWh/day, we recommend our <strong>${recommendation}</strong> which can meet most of your energy needs. This system costs <strong>${systemCost}</strong> and can reduce your electricity bill by up to 90%. You’ll save approximately <strong>₹${savings}/month</strong> on electricity bills!
    `;
}

// Attach input event listeners and initialize calculator on DOM ready
document.addEventListener('DOMContentLoaded', function() {
    ['lights','fans','acs','washing','fridge','others'].forEach(function(id) {
        const input = document.getElementById(id);
        if (input) {
            input.addEventListener('input', calculateUsage);
        }
    });
    calculateUsage();
});
