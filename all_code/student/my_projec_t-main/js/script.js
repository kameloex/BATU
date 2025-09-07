
const table_navbar_main_1 = document.querySelector('.table_navbar_main_1');
const navLinks = document.querySelector('.nav-links_main_1');

table_navbar_main_1.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    table_navbar_main_1.classList.toggle('toggle');
});

window.addEventListener('scroll', () => {
    const nav_1 = document.querySelector('nav_1');
    if (window.scrollY > 50) {
        nav_1.style.height = '60px';
        nav_1.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
    } else {
        nav_1.style.height = '80px';
        nav_1.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.2)';
    }
});

// ////////////////////////////////////////////////////////////////////////////////



const table_navbar_main_2 = document.querySelector('.table_navbar_main_2');
const navL = document.querySelector('.nav-links_header_2');

table_navbar_main_2.addEventListener('click', () => {
    navL.classList.toggle('open');
    table_navbar_main_2.classList.toggle('toggle');
});

window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav_2');
    if (window.scrollY > 50) {
        nav.style.height = '60px';
        nav.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
    } else {
        nav.style.height = '80px';
        nav.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.2)';
    }
});
