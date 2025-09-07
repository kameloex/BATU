document.addEventListener("DOMContentLoaded", function () {
  const title = "Welcome   to   BATU";
  const container = document.getElementById("animatedTitle");

  container.innerHTML = "";

  [...title].forEach((char, i) => {
    const span = document.createElement("span");
    span.textContent = char;
    span.classList.add("letter");
    span.style.animationDelay = `${i * 0.1}s`;
    container.prepend(span);
  });

  ///////////////////////////////////////////////////////////////

  setTimeout(function () {
    document.querySelector(".text p").style.opacity = "1";
  }, 1000);

  ///////////////////////////////////////////////////////////////
  const slider = document.querySelector(".slider");
  const images = document.querySelectorAll(".image_of_slider");
  const nextBtn = document.querySelector("#nextBtn"); 
  const prevBtn = document.querySelector("#prevBtn"); 
  let currentIndex = 0;
  const totalImages = images.length;
  let autoSlideInterval;

  function initializeSlider() {
    slider.style.width = `${totalImages * 100}%`;
    images.forEach(img => {
      img.style.width = `${100 / totalImages}%`;
      img.style.display = "block";
    });
    slide();
  }

  function slide() {
    const translateValue = -(currentIndex * (100 / totalImages));
    slider.style.transform = `translateX(${translateValue}%)`;
  }

  // function startAutoSlide() {
  //   clearInterval(autoSlideInterval);
  //   autoSlideInterval = setInterval(() => {
  //     currentIndex = (currentIndex + 1) % totalImages;
  //     slide();
  //   }, 4000);
  // }

  nextBtn.addEventListener("click", function () {
    clearInterval(autoSlideInterval);
    currentIndex = (currentIndex + 1) % totalImages;
    slide();
    startAutoSlide();
  });

  prevBtn.addEventListener("click", function () {
    clearInterval(autoSlideInterval);
    currentIndex = (currentIndex - 1 + totalImages) % totalImages;
    slide();
    startAutoSlide();
  });

  initializeSlider();
  startAutoSlide();
});
