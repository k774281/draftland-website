const swiper = new Swiper('.cocktail-slider', {    
    slidesPerView: 1.2,
    spaceBetween: 8,
    loop: true,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    navigation: {
      nextEl: '.bestseller .next',
      prevEl: '.bestseller .prev',
    },
    breakpoints: {
      768: {
        slidesPerView: 2.2
      },
      1024: {
        slidesPerView: 3
      }
    }
  });