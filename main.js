const menuBtn=document.getElementById("menu-btn");
const navlinks=document.getElementById("nav-links");
const menuBtnIcon=menuBtn.querySelector("i")


menuBtn.addEventListener("click",(e)=>{
    navlinks.classList.toggle("open");

    const isOpen=navlinks.classList.contains("open");
    menuBtnIcon.setAttribute("class",isOpen ? "ri-close-line":"ri-menu-line")

});

navlinks.addEventListener("click" ,(e)=>{
    navlinks.classList.remove("open");
    menuBtnIcon.setAttribute("class","ri-menu-line")


})

const scrollRevealOption={
    distance:"50px",
    origin:"bottom",
    duration:1000

};

// Reveal h2
ScrollReveal().reveal(".header__container h2", {
    ...scrollRevealOption,
});

// Reveal h1
ScrollReveal().reveal(".header__container h1", {
    ...scrollRevealOption,
    delay: 500,
});

// Reveal paragraph
ScrollReveal().reveal(".header__container p", {
    ...scrollRevealOption,
    delay: 1000,
});

// Reveal buttons
ScrollReveal().reveal(".header__btns", {
    ...scrollRevealOption,
    delay: 1500,
});

ScrollReveal().reveal(".steps__card", {
    ...scrollRevealOption,
    interval: 500,
});

ScrollReveal().reveal(".explore__card", {
    duration:1000,
    interval: 500,
});

ScrollReveal().reveal(".job__card", {
    ...scrollRevealOption,
    interval: 500,
});

ScrollReveal().reveal(".offer__card", {
    ...scrollRevealOption,
    interval: 500,
});

const swiper = new Swiper(".swiper", {
  loop: true,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
});
