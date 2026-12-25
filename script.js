const openBtn = document.getElementById('openLiveModal');
const closeBtn = document.getElementById('closeLiveModal');
const modal = document.getElementById('liveModal');

openBtn.addEventListener('click', () => {
  modal.classList.add('active');
});

closeBtn.addEventListener('click', () => {
  modal.classList.remove('active');
});

modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.classList.remove('active');
  }
});

const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;
let currentIndex = 0;

function updateCarousel() {
  slides.forEach((slide, i) => {
    let offset = (i - currentIndex + totalSlides) % totalSlides;
    if (offset > Math.floor(totalSlides / 2)) {
      offset -= totalSlides;
    }

    if (offset === 0) {
      slide.style.transform = 'translateX(0) scale(1)';
      slide.style.opacity = '1';
      slide.style.filter = 'blur(0px)';
      slide.style.zIndex = '5';
    } else if (offset === -1) {
      slide.style.transform = 'translateX(-180px) scale(0.84)';
      slide.style.opacity = '0.8';
      slide.style.filter = 'blur(0.4px)';
      slide.style.zIndex = '3';
    } else if (offset === 1) {
      slide.style.transform = 'translateX(180px) scale(0.84)';
      slide.style.opacity = '0.8';
      slide.style.filter = 'blur(0.4px)';
      slide.style.zIndex = '3';
    } else {
      slide.style.transform = 'translateX(320px) scale(0.7)';
      slide.style.opacity = '0.45';
      slide.style.filter = 'blur(0.8px)';
      slide.style.zIndex = '1';
    }
  });
}

slides.forEach((slide, i) => {
  slide.addEventListener('click', () => {
    currentIndex = i;
    updateCarousel();
  });
});

setInterval(() => {
  currentIndex = (currentIndex + 1) % totalSlides;
  updateCarousel();
}, 2500);

updateCarousel();