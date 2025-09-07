const swiper = new Swiper(".swiper-container", {
    loop: true,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });

const counters = document.querySelectorAll(".counter");
const statsSection = document.querySelector("#stats");
let animationStarted = false;

function animateCounter(counter) {
  const target = +counter.dataset.target;
  let duration = 2000;

  // if (target < 100) {
  //   duration = 3000;
  // }

  const startTime = performance.now();

  const update = (currentTime) => {
    const elapsedTime = currentTime - startTime;
    const progress = Math.min(elapsedTime / duration, 1);

    const currentValue = Math.floor(progress * target);
    counter.textContent = currentValue.toLocaleString();

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      counter.textContent = target.toLocaleString();
    }
  };

  requestAnimationFrame(update);
}

const observer = new IntersectionObserver(
  (entries) => {
    if (entries[0].isIntersecting && !animationStarted) {
      animationStarted = true;
      counters.forEach(animateCounter);
    }
  },
  { threshold: 0.5 }
);

observer.observe(statsSection);
