
function initSwiperSlider({ selector, withClickSlide = false, withActiveBg = false, slidesPerViewBreakpoints = null }) {
  const container = document.querySelector(selector);
  if (!container) return;

  const swiperInstance = new Swiper(`${selector} .swiper`, {
    loop: true,
    pagination: {
      el: `${selector} .swiper-pagination`,
      clickable: true,
      renderBullet: function (index, className) {
        const number = (index + 1).toString().padStart(2, "0");
        return `<span class="${className}" data-index="${number}"></span>`;
      }
    },
    ...(slidesPerViewBreakpoints ? { breakpoints: slidesPerViewBreakpoints } : {}),
    ...(withActiveBg ? {
      on: {
        slideChange: function () {
          const activeIndex = this.realIndex;
          const slides = container.querySelectorAll('.swiper-slide');
          slides.forEach((slide, i) => {
            slide.classList.toggle('active-bg', i === activeIndex);
          });
        }
      }
    } : {})
  });

  if (withClickSlide) {
    const slides = container.querySelectorAll('.swiper-slide');
    slides.forEach((slide, index) => {
      slide.addEventListener('click', () => {
        swiperInstance.slideToLoop(index); 
        slideToLoop
      });
    });
  }
}

// 初始化 hero 區塊
initSwiperSlider({
  selector: '.hero',
  withClickSlide: true,
  withActiveBg: true
});

// 初始化 social 區塊
initSwiperSlider({
  selector: '.social',
  slidesPerViewBreakpoints: {
    748: { slidesPerView: 2 },
    1023: { slidesPerView: 3 }
  }
});

// 初始化 look-more 區塊
initSwiperSlider({
  selector: '.look-more',
  slidesPerViewBreakpoints: {
    748: { slidesPerView: 2 },
    1023: { slidesPerView: 3 }
  }
});


//lastly-news 頁
initSwiperSlider({
  selector: '.coming-news',
  slidesPerViewBreakpoints: {
    748: { slidesPerView: 2 },
    1023: { slidesPerView: 3 }
  }
});

//abouts-us 頁
initSwiperSlider({
  selector: '.advantages',
  slidesPerViewBreakpoints: {
    748: { slidesPerView: 3 },
    1023: { slidesPerView: 3 }
  }
});

//services 頁
initSwiperSlider({
  selector: '.services',
  slidesPerViewBreakpoints: {
    748: { slidesPerView: 2 },
    1023: { slidesPerView: 3 }
  }
});
