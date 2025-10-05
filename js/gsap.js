gsap.registerPlugin(ScrollTrigger);
  gsap.to(".hero", {
    backgroundPosition: "center -60px", // 模擬背景慢速位移
    ease: "none",
    scrollTrigger: {
      trigger: ".main",
      start: "top bottom",
      end: "top top",
      scrub: true
    }
  });

