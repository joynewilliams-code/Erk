/* =========================================================
   erik — Hero  |  animation GSAP
   ========================================================= */
(function () {
  "use strict";

  var DESIGN_WIDTH = 1920;
  var DESIGN_HEIGHT = 1071.8;

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var plate = document.getElementById("plate");
  var running = [];

  /* ---------- Adapter la scène 16:9 à l'écran ---------- */
  function fit() {
    var scale = Math.min(window.innerWidth / DESIGN_WIDTH, window.innerHeight / DESIGN_HEIGHT);
    plate.style.setProperty("--s", scale);
  }

  /* ---------- Séquence d'animation ---------- */
  function play() {
    running.forEach(function (anim) { anim.kill(); });
    running = [];

    gsap.set(
      ["#logo", "#divider", "#nav a", "#menu", "#eyebrow", "#word-1", "#word-2",
       "#tagline", "#cta", "#scroll", ".light"],
      { clearProps: "all" }
    );

    if (reduceMotion) return;

    gsap.set(".light", { opacity: 0 });

    var tl = gsap.timeline({ defaults: { ease: "power2.out" } });

    // Caméra : lente avancée dans la profondeur du lobby
    tl.from("#bg-img", { opacity: 0, duration: 1.6, ease: "power1.out" }, 0);
    tl.fromTo("#bg-img", { scale: 1 }, { scale: 1.055, duration: 16, ease: "sine.inOut" }, 0);

    // Logo, puis navigation
    tl.from("#logo", { opacity: 0, filter: "blur(8px)", letterSpacing: "0.08em", duration: 2.2, ease: "power2.inOut" }, 0.6);
    tl.from("#divider", { opacity: 0, scaleY: 0, duration: 1.2 }, 1.6);
    tl.from("#nav a", { opacity: 0, duration: 1.4, stagger: 0.16, ease: "none" }, 1.9);
    tl.from("#menu", { opacity: 0, duration: 1.4, ease: "none" }, 2.4);

    // Titre : « Extraordinary » monte lentement
    tl.from("#eyebrow", { opacity: 0, duration: 1.6, ease: "none" }, 2.6);
    tl.from("#rule", { scaleX: 0, duration: 1.6, ease: "power3.inOut" }, 3.0);
    tl.from("#word-1", { opacity: 0, y: 70, duration: 3.4 }, 3.0);

    // « Results » : révélation rouge de gauche à droite
    tl.fromTo("#word-2",
      { clipPath: "inset(0 100% 0 0)", y: 22 },
      { clipPath: "inset(0 -2% 0 0)", y: 0, duration: 2.2, ease: "power3.inOut" }, 5.2);
    tl.from("#word-2", { filter: "blur(6px)", duration: 2.2 }, 5.2);

    // Slogan, bouton, indicateur de scroll
    tl.from("#tagline", { opacity: 0, y: 18, duration: 2 }, 6.6);
    tl.fromTo("#cta",
      { clipPath: "inset(0 100% 0 0)", opacity: 0 },
      { clipPath: "inset(0 0% 0 0)", opacity: 1, duration: 1.6, ease: "power3.inOut" }, 7.6);
    tl.from("#cta svg", { x: -14, opacity: 0, duration: 1.2 }, 8.4);
    tl.from("#scroll", { opacity: 0, duration: 1.4, ease: "none" }, 8.8);

    // Lumière : apparition, puis dérive continue
    tl.to(".light", { opacity: 1, duration: 3, stagger: 0.5, ease: "sine.inOut" }, 3);

    running.push(
      tl,
      drift(".light-1", { x: -30, y: 40, opacity: 0.55, duration: 5 }),
      drift(".light-2", { x: 60, y: -20, opacity: 0.5, duration: 7 }),
      drift(".light-3", { x: -80, y: 20, opacity: 0.45, duration: 9 }),
      drift("#scroll-arrow", { y: 5, duration: 1.2 }, 9)
    );
  }

  /* Mouvement doux en boucle */
  function drift(target, vars, delay) {
    vars.repeat = -1;
    vars.yoyo = true;
    vars.ease = "sine.inOut";
    vars.delay = delay || 4;
    return gsap.to(target, vars);
  }

  /* ---------- Démarrage ---------- */
  fit();
  window.addEventListener("resize", fit);

  document.getElementById("replay").addEventListener("click", play);
  document.addEventListener("keydown", function (e) {
    if (e.key === "r" || e.key === "R") play();
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(play);
  } else {
    window.addEventListener("load", play);
  }
})();
