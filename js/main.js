// 1. Написать скрипт для смены темы +-
// 2. Написать скрипт для прилипания хедера при прокрутке
// 3. Написать скрипт для открытия/закрытия мобильного меню +-
// 4. Написать скрипт для открытия/закрытия блока с языками
// 5. Написать скрипт для открытия/закрытия меню в хедере

// Открытие мобильного меню
// Нажатие на кнопку
$(document).ready(function () {
  $(".header-mob-btn").click(function () {
    $(".header__mobile").toggleClass("header__mobile--open");
  });
});

// Нажатие на крестик
$(document).ready(function () {
  $(".header__mobile-close").click(function () {
    $(".header__mobile").removeClass("header__mobile--open");
  });
});

// Нажатие по области вне блока
$(document).mouseup(function (e) {
  let container = $(".header__mobile-block");
  if (!container.is(e.target) && container.has(e.target).length === 0) {
    $(".header__mobile").removeClass("header__mobile--open");
  }
});

// Нажатие на esc
$(document).keyup(function (e) {
  if (e.keyCode === 27) {
    $(".header__mobile").removeClass("header__mobile--open");
  }
});

// Открытие списка языков
// Нажатие на кнопку
$(document).ready(function () {
  $(".lang-switcher__btn").click(function () {
    $(".lang-switcher__list").stop(true, true).fadeToggle(300);
  });
});

// Нажатие по области вне блока
$(document).mouseup(function (e) {
  let container = $(".lang-switcher__list");
  if (
    !container.is(e.target) &&
    container.has(e.target).length === 0 &&
    !$(".lang-switcher__btn").is(e.target) &&
    $(".lang-switcher__btn").has(e.target).length === 0
  ) {
    container.stop(true, true).fadeOut(300);
  }
});

// Нажатие на esc
$(document).keyup(function (e) {
  if (e.keyCode === 27) {
    $(".lang-switcher__list").stop(true, true).fadeOut(300);
  }
});

// Открытие меню в хедере
// Наведение на пункт меню
$(function () {
  $(".header__bottom-item:has(.header__bottom-dropdown)").hover(
    function () {
      $(this)
        .addClass("header__bottom-item--opened")
        .children(".header__bottom-dropdown")
        .stop(true, true)
        .slideDown(200);
    },
    function () {
      $(this)
        .removeClass("header__bottom-item--opened")
        .children(".header__bottom-dropdown")
        .stop(true, true)
        .slideUp(200);
    },
  );
});

// Открытие меню в мобильном меню
// Нажатие на пункт меню
$(document).ready(function () {
  $(".header__mobile-item:has(.header__mobile-dropdown)").click(function () {
    if (!$(this).hasClass("header__mobile-item--opened")) {
      $(this)
        .addClass("header__mobile-item--opened")
        .children(".header__mobile-dropdown")
        .stop(true, true)
        .slideDown(200);
    } else {
      $(this)
        .removeClass("header__mobile-item--opened")
        .children(".header__mobile-dropdown")
        .stop(true, true)
        .slideUp(200);
    }
  });
});

// Открытие/закрытие мобильных фильтров
// Нажатие на кнопку
$(document).ready(function () {
  $(".mob-filter__btn").click(function () {
    $(".mob-filter__form").slideDown(300);
  });
});

// Нажатие на крестик
$(document).ready(function () {
  $(".mob-filter__btn-close").click(function () {
    $(".mob-filter__form").slideUp(300);
  });
});

// Нажатие по области вне блока
$(document).mouseup(function (e) {
  let container = $(".mob-filter__form");
  if (!container.is(e.target) && container.has(e.target).length === 0) {
    $(".mob-filter__form").slideUp(300);
  }
});

// Нажатие на esc
$(document).keyup(function (e) {
  if (e.keyCode === 27) {
    $(".mob-filter__form").slideUp(300);
  }
});

// Открытие/закрытие мобильной сортировки
// Нажатие на кнопку
$(document).ready(function () {
  $(".mob-sort__btn").click(function () {
    $(".mob-sort__block").slideDown(300);
  });
});

// Нажатие на крестик
$(document).ready(function () {
  $(".mob-sort__btn-close").click(function () {
    $(".mob-sort__block").slideUp(300);
  });
});

// Нажатие по области вне блока
$(document).mouseup(function (e) {
  let container = $(".mob-sort__block");
  if (!container.is(e.target) && container.has(e.target).length === 0) {
    $(".mob-sort__block").slideUp(300);
  }
});

// Нажатие на esc
$(document).keyup(function (e) {
  if (e.keyCode === 27) {
    $(".mob-sort__block").slideUp(300);
  }
});