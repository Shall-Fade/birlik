const heroSlider = new Swiper(".hero-slider", {
  slidesPerView: 1,
  speed: 1000, // длительность перехода в мс (по умолчанию 300)
  effect: "fade",
  loop: true,
  autoplay: {
    delay: 8000,
    disableOnInteraction: false,
  },
});

const newsSlider = new Swiper(".news-slider", {
  slidesPerView: 1,
  spaceBetween: 10,
  loop: true,
  navigation: {
    nextEl: ".slider-btn-next",
    prevEl: ".slider-btn-prev",
  },
  pagination: {
    el: ".slider-pagination", // Целевой элемент
    type: "bullets", // Тип пагинации: 'bullets', 'progressbar' или 'fraction'
    clickable: true, // Позволяют переходить по точкам
  },
  breakpoints: {
    620: {
      // Мобильная точка
      slidesPerView: 2,
      spaceBetween: 15,
    },
    990: {
      // Планшетная точка
      slidesPerView: 3,
      spaceBetween: 20,
    },
  },
});

const peopleSlider = new Swiper(".people-slider", {
  slidesPerView: 2,
  spaceBetween: 10,
  loop: true,
  navigation: {
    nextEl: ".slider-btn-next",
    prevEl: ".slider-btn-prev",
  },
  pagination: {
    el: ".slider-pagination", // Целевой элемент
    type: "bullets", // Тип пагинации: 'bullets', 'progressbar' или 'fraction'
    clickable: true, // Позволяют переходить по точкам
  },
  breakpoints: {
    620: {
      // Мобильная точка
      slidesPerView: 3,
      spaceBetween: 15,
    },
    990: {
      // Планшетная точка
      slidesPerView: 5,
      spaceBetween: 20,
    },
  },
});

const librarySlider = new Swiper(".library-slider", {
  slidesPerView: 2,
  spaceBetween: 10,
  loop: true,
  navigation: {
    nextEl: ".slider-btn-next",
    prevEl: ".slider-btn-prev",
  },
  pagination: {
    el: ".slider-pagination", // Целевой элемент
    type: "bullets", // Тип пагинации: 'bullets', 'progressbar' или 'fraction'
    clickable: true, // Позволяют переходить по точкам
  },
  breakpoints: {
    620: {
      // Мобильная точка
      slidesPerView: 4,
      spaceBetween: 15,
    },
    990: {
      // Планшетная точка
      slidesPerView: 6,
      spaceBetween: 20,
    },
  },
});
