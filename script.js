// NAVIGATION SMOOTH SCROLL
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        targetSection.scrollIntoView({
            behavior: 'smooth'
        });
    });
});


// HERO BUTTON SCROLL
const heroButton = document.querySelector('#home button');

heroButton.addEventListener('click', () => {
    document.querySelector('#portfolio').scrollIntoView({
        behavior: 'smooth'
    });
});


// CONTACT FORM MESSAGE
const form = document.querySelector('form');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    alert('Thank you for contacting LuxeGraphix!');

    form.reset();
});


// HEADER BACKGROUND ON SCROLL
const header = document.querySelector('header');

window.addEventListener('scroll', () => {

    if(window.scrollY > 50){
        header.style.background = '#111';
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.3)';
    } else {
        header.style.background = '#000';
        header.style.boxShadow = 'none';
    }
});


// SIMPLE FADE-IN EFFECT
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {

    sections.forEach(section => {

        const sectionTop = section.getBoundingClientRect().top;

        if(sectionTop < window.innerHeight - 100){
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }
    });
});


// INITIAL SECTION STYLE
sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(50px)';
    section.style.transition = 'all 0.8s ease';
});