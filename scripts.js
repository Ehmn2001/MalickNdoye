function nextSection(sectionsContainer) {
    changeSection(sectionsContainer, 1);
}

function prevSection(sectionsContainer) {
    changeSection(sectionsContainer, -1);
}

function changeSection(sectionsContainer, direction) {
    const sections = Array.from(sectionsContainer.querySelectorAll('.project-section'));
    const activeSection = sectionsContainer.querySelector('.project-section.active');
    let currentIndex = sections.indexOf(activeSection);
    let nextIndex = (currentIndex + direction + sections.length) % sections.length;

    activeSection.classList.remove('active');
    sections[nextIndex].classList.add('active');
}

function nextSlide(carousel) {
    changeSlide(carousel, 1);
}

function prevSlide(carousel) {
    changeSlide(carousel, -1);
}

function changeSlide(carousel, direction) {
    const carouselInner = carousel.querySelector('.carousel-inner');
    const items = Array.from(carouselInner.querySelectorAll('.carousel-item'));
    const activeItem = carouselInner.querySelector('.carousel-item.active');
    let currentIndex = items.indexOf(activeItem);
    let nextIndex = (currentIndex + direction + items.length) % items.length;

    activeItem.classList.remove('active');
    items[nextIndex].classList.add('active');
    carouselInner.style.transform = `translateX(-${items[nextIndex].offsetLeft}px)`;
}


function toggleNavbar() {
    const navbar = document.getElementById('navbar');
    const mainContent = document.getElementById('main-content');
    navbar.classList.toggle('active');
    mainContent.classList.toggle('active');
}