const productName = 'In System AI';
document.title = `${productName} | Infraestructura para agencias`;

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.from('.hero-copy > *', {
    opacity: 0,
    y: 32,
    duration: 0.8,
    stagger: 0.12,
    ease: 'power2.out'
  });

  gsap.from('.hero-visual', {
    opacity: 0,
    x: 32,
    duration: 1,
    delay: 0.15,
    ease: 'power2.out'
  });

  gsap.utils.toArray('.benefit-card').forEach((card) => {
    gsap.from(card, {
      opacity: 0,
      y: 28,
      duration: 0.75,
      scrollTrigger: {
        trigger: card,
        start: 'top 82%'
      }
    });
  });

  gsap.utils.toArray('.gallery-slide').forEach((slide) => {
    gsap.from(slide, {
      opacity: 0,
      y: 20,
      duration: 0.8,
      scrollTrigger: {
        trigger: slide,
        start: 'top 88%'
      }
    });
  });
}

const lenis = new Lenis({
  duration: 1.1,
  smoothWheel: true
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

const gallery = new Swiper('.gallery-slider', {
  loop: true,
  speed: 700,
  slidesPerView: 1,
  spaceBetween: 20,
  breakpoints: {
    768: {
      slidesPerView: 1.4,
      centeredSlides: true
    }
  }
});
