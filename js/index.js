document.addEventListener("DOMContentLoaded", function(){    
  // banner slider
  const slides = document.querySelectorAll('.slide-img');
  const fruits = document.querySelectorAll('.fruits');
  const heroTitle = document.querySelectorAll('.title-wrapper h1')
  let current = 0;

  // reset all group(glass、fruit、word)
  fruits.forEach(group => {
    gsap.set(group, { opacity: 0 });
    gsap.set(group.querySelectorAll('.fruit'), { scale: 0, opacity: 0, y: 50 });
  });
  slides.forEach(slide => {
    gsap.set(slide, { opacity: 0, y: 50 });
  });
  heroTitle.forEach(title => {
    gsap.set(title, { y: 55, opacity: 0 });
  });
  gsap.set(heroTitle[0], { y: 0, opacity: 1 });
  
  animateSlide(0, true, 1);

  function animateSlide(newIndex, force = false, direction = 1) {
    if (newIndex === current && !force) return;

    const oldSlide = slides[current];
    const newSlide = slides[newIndex];
    const oldFruits = fruits[current];
    const newFruits = fruits[newIndex];
    const oldTitle = heroTitle[current];
    const newTitle = heroTitle[newIndex];
    const offset = 55;

    const tl = gsap.timeline();

    tl.to(oldSlide, {
    y: 50,
    opacity: 0,
    duration: 0.6,
    ease: "power2.in"
    });
    
    tl.to(oldTitle, {
      y: -direction === 1 ? -offset : offset,
      opacity: 0,
      duration: 0.5,
      ease: "power2.in"
    },"-=0.5")
  
    tl.set(newTitle, { y: direction === 1 ? offset : -offset5, opacity:0 })
    
    tl.fromTo(newSlide,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
      force ? "+=0" : "-=0.3"
    );

    tl.to(oldFruits.querySelectorAll('.fruit'), {
      scale: 0,
      opacity: 0,
      duration: 0.3,
      ease: "power2.in"
    }, "-=0.8");

    tl.to(newTitle, {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: "power2.out"
    }, "<");
  

    tl.set(newFruits.querySelectorAll('.fruit'), {
      y: 50,
      scale: 0,
      opacity: 1
    });

    tl.set(newFruits, {
      opacity: 1
    });

    tl.to(newFruits.querySelectorAll('.fruit'), {
      y: 0,
      scale: 1,
      opacity: 1,
      duration: 1,
      ease: "power2.out",
      stagger: 0.1
    }, "-=0.5");

    current = newIndex;
  }

  document.querySelector(".next").addEventListener("click", e => {
    e.preventDefault();
    const nextIndex = (current + 1) % slides.length;
    animateSlide(nextIndex, 1);
  });

  document.querySelector(".prev").addEventListener("click", e => {
    e.preventDefault();
    const prevIndex = (current - 1 + slides.length) % slides.length;
    animateSlide(prevIndex, -1);
  });

// social media
  const swiper = new Swiper(".social-carousel", {
    slidesPerView: 1.2,
    centeredSlides: true,
    spaceBetween: 8,
    loop: true,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    breakpoints: {
      768: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 30,
      },
    },
  });
  const swiperEl = document.querySelector('.swiper-wrapper');
  swiperEl.addEventListener('mouseenter', () => {
    swiper.autoplay.stop();
  });

  swiperEl.addEventListener('mouseleave', () => {
    swiper.autoplay.start();
  });



})
