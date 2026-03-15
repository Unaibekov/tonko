gsap.registerPlugin(ScrollTrigger);

const hero = document.querySelector(".hero");
const deer = document.querySelector(".deer");

if (hero) {
  gsap.set(".scene__layer--sun-light", { scale: 2, filter: "blur(8px)" });
  gsap.set(".scene__layer--sun", { scale: 2 });
  gsap.set(".scene__layer--cloud-left", { x: 0 });
  gsap.set(".scene__layer--cloud-right", { x: 0 });
  gsap.set(".scene__layer--krona-left", { yPercent: 115 });
  gsap.set(".scene__layer--krona-right", { yPercent: 115 });
  gsap.set(".scene__layer--trees-back", { yPercent: 130 });
  gsap.set(".scene__layer--trees-front", { yPercent: 130 });
  gsap.set(".scene__layer--hill", { yPercent: 115 });
  gsap.set(".scene__deer", { yPercent: 130, autoAlpha: 1 });

  const scene = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "70% bottom",
      scrub: 1.2
    }
  });

  scene
    .to(".scene__layer--cloud-left", { x: -220, duration: 0.84 }, 0)
    .to(".scene__layer--cloud-right", { x: 220, duration: 0.84 }, 0)
    .to(".scene__layer--sun-light", { scale: 4, filter: "blur(0px)", duration: 0.84 }, 0)
    .to(".scene__layer--sun", { scale: 4, duration: 0.84 }, 0)
    .to(".scene__layer--krona-left", { yPercent: 0 }, 0.28)
    .to(".scene__layer--krona-right", { yPercent: 0 }, 0.28)
    .to(".scene__layer--trees-back", { yPercent: 0, duration: 0.52 }, 0.3)
    .to(".scene__layer--trees-front", { yPercent: 0, duration: 0.52 }, 0.3)
    .to(".scene__layer--hill", { yPercent: 0 }, 0.34)
    .to(".scene__deer", { yPercent: 0, duration: 0.44, ease: "power2.out" }, 0.42)
    ;

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    gsap.set(".scene__layer--krona-left", { transformOrigin: "18% 100%" });
    gsap.set(".scene__layer--krona-right", { transformOrigin: "82% 100%" });

    gsap.to(".scene__layer--krona-left", {
      rotation: -2.2,
      x: -10,
      duration: 4.8,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true
    });

    gsap.to(".scene__layer--krona-right", {
      rotation: 1.8,
      x: 8,
      duration: 5.6,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true
    });
  }
}

if (deer && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const leftEye = deer.querySelector(".deer__eye--left");
  const rightEye = deer.querySelector(".deer__eye--right");
  const leftApple = leftEye?.querySelector(".deer__eye-apple");
  const rightApple = rightEye?.querySelector(".deer__eye-apple");
  const leftGlare = leftEye?.querySelector(".deer__eye-glare");
  const rightGlare = rightEye?.querySelector(".deer__eye-glare");
  const leftWhite = leftEye?.querySelector(".deer__eye-white");
  const rightWhite = rightEye?.querySelector(".deer__eye-white");

  gsap.set(deer, { transformOrigin: "50% 100%" });
  gsap.set(".deer__head-group", { transformOrigin: "28% 78%" });
  gsap.set(".deer__tail", { transformOrigin: "18% 65%" });
  gsap.set([".deer__ear--left", ".deer__ear--right"], { transformOrigin: "50% 88%" });
  gsap.set([".deer__horn--left", ".deer__horn--right"], { transformOrigin: "50% 100%" });
  gsap.set([".deer__brow--left", ".deer__brow--right"], { transformOrigin: "50% 50%" });
  gsap.set([".deer__nostril--left", ".deer__nostril--right"], { transformOrigin: "50% 50%" });
  gsap.set(".deer__mouth", { transformOrigin: "70% 40%" });

  const breathe = gsap.timeline({
    repeat: -1,
    yoyo: true,
    defaults: { duration: 2.6, ease: "sine.inOut" }
  });

  breathe
    .to(deer, { y: -6, rotate: -0.9, duration: 3.1 }, 0)
    .to(".deer__mouth", { y: 1.8, rotate: 2.5, duration: 2.8 }, 0.15)
    .to([".deer__nostril--left", ".deer__nostril--right"], { scale: 0.96, duration: 2.8 }, 0.15)
    .to(".deer__tail", { rotation: -5, x: -1, duration: 2.4 }, 0.2);

  gsap.to(".deer__head-group", {
    x: 3,
    y: -4,
    rotation: 2.2,
    duration: 2.8,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true
  });

  gsap.to(".deer__ear--left", {
    rotation: -4,
    y: 1,
    duration: 1.7,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true
  });

  gsap.to(".deer__ear--right", {
    rotation: 3,
    y: -2,
    duration: 2.1,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true
  });

  gsap.to(".deer__brow--left", {
    y: -2,
    rotation: -3,
    duration: 2.6,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true
  });

  gsap.to(".deer__brow--right", {
    y: -1,
    rotation: 2,
    duration: 2.2,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true
  });

  function moveEyes() {
    const x = gsap.utils.random(-4, 7, 1);
    const y = gsap.utils.random(-3, 4, 1);
    const duration = gsap.utils.random(0.5, 1.4);

    gsap.to([leftApple, rightApple], {
      x,
      y,
      duration,
      ease: "sine.inOut"
    });

    gsap.to([leftGlare, rightGlare], {
      x: x * 0.7,
      y: y * 0.7,
      duration,
      ease: "sine.inOut",
      onComplete: () => gsap.delayedCall(gsap.utils.random(0.3, 1.8), moveEyes)
    });
  }

  function earFlick() {
    const target = Math.random() > 0.5 ? ".deer__ear--left" : ".deer__ear--right";
    const dir = target.endsWith("left") ? -1 : 1;

    gsap.timeline({
      onComplete: () => gsap.delayedCall(gsap.utils.random(1.8, 4.6), earFlick)
    })
      .to(target, {
        rotation: dir * gsap.utils.random(8, 12),
        y: gsap.utils.random(-4, -1),
        duration: 0.14,
        ease: "power2.out"
      })
      .to(target, {
        rotation: dir * gsap.utils.random(-2, 3),
        y: 0,
        duration: 0.42,
        ease: "elastic.out(1, 0.5)"
      });
  }

  function tailFlick() {
    gsap.timeline({
      onComplete: () => gsap.delayedCall(gsap.utils.random(2.6, 6), tailFlick)
    })
      .to(".deer__tail", {
        rotation: gsap.utils.random(-18, -11),
        x: -2,
        duration: 0.18,
        ease: "power2.out"
      })
      .to(".deer__tail", {
        rotation: gsap.utils.random(2, 5),
        x: 1,
        duration: 0.28,
        ease: "power1.inOut"
      })
      .to(".deer__tail", {
        rotation: gsap.utils.random(-4, -1),
        x: 0,
        duration: 0.55,
        ease: "elastic.out(1, 0.45)"
      });
  }

  function sniff() {
    gsap.timeline({
      onComplete: () => gsap.delayedCall(gsap.utils.random(3.2, 7.2), sniff)
    })
      .to([".deer__nostril--left", ".deer__nostril--right"], {
        scale: 0.9,
        duration: 0.12,
        ease: "power2.out"
      })
      .to(".deer__mouth", {
        y: 2,
        rotate: 4,
        duration: 0.16,
        ease: "power1.out"
      }, 0)
      .to([".deer__nostril--left", ".deer__nostril--right"], {
        scale: 1,
        duration: 0.3,
        ease: "sine.out"
      })
      .to(".deer__mouth", {
        y: 0,
        rotate: 0,
        duration: 0.34,
        ease: "sine.out"
      }, "<");
  }

  function blink(delay = gsap.utils.random(2.4, 5.6)) {
    gsap.delayedCall(delay, () => {
      const blinkTl = gsap.timeline({
        onComplete: () => {
          if (Math.random() > 0.72) {
            blink(gsap.utils.random(0.12, 0.26));
          } else {
            blink();
          }
        }
      });

      blinkTl
        .to([leftEye, rightEye], { duration: 0.08, scaleY: 0.08, y: 3, ease: "power2.in" })
        .to([leftWhite, rightWhite], { duration: 0.08, scaleY: 0.2, ease: "power2.in" }, 0)
        .to([".deer__brow--left", ".deer__brow--right"], { duration: 0.08, y: 2 }, 0)
        .to([leftEye, rightEye], { duration: 0.14, scaleY: 1, y: 0, ease: "power2.out" })
        .to([leftWhite, rightWhite], { duration: 0.14, scaleY: 1, ease: "power2.out" }, "<")
        .to([".deer__brow--left", ".deer__brow--right"], { duration: 0.14, y: 0 }, "<");
    });
  }

  moveEyes();
  earFlick();
  tailFlick();
  sniff();
  blink();
}
