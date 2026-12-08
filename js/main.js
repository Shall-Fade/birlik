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
$(document).ready(function() {
  $(".lang-switcher__btn").click(function() {
    $('.lang-switcher__list').fadeIn(300);
  })
})

// Нажатие по области вне блока
$(document).mouseup(function (e) {
  let container = $(".lang-switcher__list");
  if (!container.is(e.target) && container.has(e.target).length === 0) {
    container.fadeOut(300);
  }
});

// Нажатие на esc
$(document).keyup(function (e) {
  if (e.keyCode === 27) {
    $(".lang-switcher__list").fadeOut(300);
  }
});