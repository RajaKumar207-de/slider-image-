const slides = document.querySelectorAll(".item");
const thumbs = document.querySelectorAll(".thumb");

const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

const progressBar = document.querySelector(".progress-bar");

let currentIndex = 0;
let autoSlide;

const AUTO_TIME = 4000;

// ------------------------
// SHOW SLIDE
// ------------------------

function showSlide(index) {

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    thumbs.forEach(thumb => {
        thumb.classList.remove("active");
    });

    slides[index].classList.add("active");
    thumbs[index].classList.add("active");

    autoScrollThumbnail(index);

    restartProgressBar();
}

// ------------------------
// NEXT
// ------------------------

function nextSlide() {

    currentIndex++;

    if (currentIndex >= slides.length) {
        currentIndex = 0;
    }

    showSlide(currentIndex);
}

// ------------------------
// PREV
// ------------------------

function prevSlide() {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = slides.length - 1;
    }

    showSlide(currentIndex);
}

// ------------------------
// BUTTON EVENTS
// ------------------------

nextBtn.addEventListener("click", () => {

    nextSlide();
    restartAutoSlide();

});

prevBtn.addEventListener("click", () => {

    prevSlide();
    restartAutoSlide();

});

// ------------------------
// THUMBNAIL CLICK
// ------------------------

thumbs.forEach((thumb, index) => {

    thumb.addEventListener("click", () => {

        currentIndex = index;

        showSlide(currentIndex);

        restartAutoSlide();

    });

});

// ------------------------
// AUTO SLIDE
// ------------------------

function startAutoSlide() {

    autoSlide = setInterval(() => {

        nextSlide();

    }, AUTO_TIME);

}

function restartAutoSlide() {

    clearInterval(autoSlide);

    startAutoSlide();

}

// ------------------------
// PROGRESS BAR
// ------------------------

function restartProgressBar() {

    progressBar.classList.remove("animate");

    void progressBar.offsetWidth;

    progressBar.classList.add("animate");

}

// ------------------------
// AUTO THUMBNAIL SCROLL
// ------------------------

function autoScrollThumbnail(index) {

    thumbs[index].scrollIntoView({

        behavior: "smooth",
        inline: "center",
        block: "nearest"

    });

}

// ------------------------
// TOUCH SWIPE SUPPORT
// ------------------------

let touchStartX = 0;
let touchEndX = 0;

document.addEventListener("touchstart", (e) => {

    touchStartX = e.changedTouches[0].screenX;

});

document.addEventListener("touchend", (e) => {

    touchEndX = e.changedTouches[0].screenX;

    handleSwipe();

});

function handleSwipe() {

    const distance = touchStartX - touchEndX;

    if (distance > 50) {

        nextSlide();
        restartAutoSlide();

    }

    if (distance < -50) {

        prevSlide();
        restartAutoSlide();

    }

}

// ------------------------
// KEYBOARD SUPPORT
// ------------------------

document.addEventListener("keydown", (e) => {

    if (e.key === "ArrowRight") {

        nextSlide();
        restartAutoSlide();

    }

    if (e.key === "ArrowLeft") {

        prevSlide();
        restartAutoSlide();

    }

});

// ------------------------
// PAUSE ON HOVER
// ------------------------

const carousel = document.querySelector(".carousel");

carousel.addEventListener("mouseenter", () => {

    clearInterval(autoSlide);

});

carousel.addEventListener("mouseleave", () => {

    startAutoSlide();

});

// ------------------------
// INIT
// ------------------------

showSlide(currentIndex);
startAutoSlide();
restartProgressBar();