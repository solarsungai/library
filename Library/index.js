console.log('Вёрстка соответствует макету при ширине 768px +26\nДо 640px не появляется горизонтальная полоса прокрутки\nКонтент не обрезается и не удаляется +12\nНа ширине экрана 768рх реализовано адаптивное меню +12\nИтоговая оценка : 50');

(function () {
const burgerIcon = document.querySelector('.burger');
const navigation = document.querySelector('.navigation');
const burgerCloseIcon = document.querySelector('.burger-close');
const profileIcon = document.querySelector('.icon-profile');
const navigationLinks = document.querySelectorAll ('.header-link')
burgerIcon.addEventListener('click', () => {
    navigation.classList.add('navigation_active');
    burgerCloseIcon.classList.add('burger-close_active');
    burgerIcon.classList.add('burger-meniu_noactive');
    profileIcon.classList.add('icon-profile_meniuactive');
});
burgerCloseIcon.addEventListener('click', () => {
    navigation.classList.remove('navigation_active');
    burgerCloseIcon.classList.remove('burger-close_active');
    burgerIcon.classList.remove('burger-meniu_noactive');
    profileIcon.classList.remove('icon-profile_meniuactive');
});
if (window.innerWidth <= 1024) {
    for (let i = 0; i < navigationLinks.length; i += 1) {
        navigationLinks[i].addEventListener('click', () => {
            navigation.classList.remove('navigation_active');
            burgerCloseIcon.classList.remove('burger-close_active');
            burgerIcon.classList.remove('burger-meniu_noactive');
            profileIcon.classList.remove('icon-profile_meniuactive');
        });
    }
}
}());