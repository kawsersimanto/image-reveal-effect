const revealContainers = document.querySelectorAll("[data-reveal]");

revealContainers.forEach((container) => {
  const inner = container.querySelector("[data-reveal-inner]");
  const image = container.querySelector("[data-reveal-image]");

  gsap.set(container, {
    autoAlpha: 0,
    overflow: "hidden",
    position: "relative"
  });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: container,
      toggleActions: "restart none none reset"
    }
  });

  tl.set(container, { autoAlpha: 1 });
  tl.from(container, 1.5, {
    xPercent: -100,
    ease: Power2.out
  });
  tl.from(inner, 1.5, {
    xPercent: 100,
    scale: 1.3,
    delay: -1.5,
    ease: Power2.out
  });
});
