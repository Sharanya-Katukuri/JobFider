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

// reveal ONLY visible cards initially
ScrollReveal().reveal(".explore__card:not(.more-category)", {
  duration: 1000,
  interval: 200,
});

const toggleBtn = document.getElementById("toggleCategories");
const moreCategories = document.querySelectorAll(".explore__card.more-category");

let expanded = false;

toggleBtn.addEventListener("click", () => {
  expanded = !expanded;

  moreCategories.forEach(card => {
    card.style.display = expanded ? "block" : "none";
  });

  toggleBtn.innerText = expanded
    ? "Show Less"
    : "View All Categories";

  // reveal animation when showing
  if (expanded) {
    ScrollReveal().reveal(".more-category", {
      duration: 800,
      interval: 150,
    });
  }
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


