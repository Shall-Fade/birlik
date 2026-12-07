const heroSlider = new Swiper(".hero-slider", {
  slidesPerView: 1,
  speed: 1000,              // длительность перехода в мс (по умолчанию 300)
  effect: 'fade', 
  loop: true,
  autoplay: {
    delay: 8000,
    disableOnInteraction: false,
  },
});
