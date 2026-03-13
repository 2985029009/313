const startDate = new Date(2026, 2, 13, 0, 0, 0).getTime();

function updateClock() {
    const clock = document.getElementById("uptime-clock");
    if (!clock) return;

    const now = new Date().getTime();
    const distance = now - startDate;

    if (distance < 0) {
        clock.innerHTML = "网站还在筹备中！";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    clock.innerHTML =
        days + " 天 " +
        hours + " 小时 " +
        minutes + " 分钟 " +
        seconds + " 秒";
}

setInterval(updateClock, 1000);
updateClock();

const track = document.getElementById("carouselTrack");
const dots = document.querySelectorAll(".dot");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentIndex = 0;
const totalSlides = dots.length;

function updateCarousel(index) {
    if (!track || totalSlides === 0) return;

    currentIndex = (index + totalSlides) % totalSlides;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentIndex);
    });
}

if (prevBtn) {
    prevBtn.addEventListener("click", () => {
        updateCarousel(currentIndex - 1);
        resetAutoPlay();
    });
}

if (nextBtn) {
    nextBtn.addEventListener("click", () => {
        updateCarousel(currentIndex + 1);
        resetAutoPlay();
    });
}

dots.forEach(dot => {
    dot.addEventListener("click", () => {
        updateCarousel(Number(dot.dataset.index));
        resetAutoPlay();
    });
});

let autoPlay = setInterval(() => {
    updateCarousel(currentIndex + 1);
}, 5000);

function resetAutoPlay() {
    clearInterval(autoPlay);
    autoPlay = setInterval(() => {
        updateCarousel(currentIndex + 1);
    }, 5000);
}