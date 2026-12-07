(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const projectLinks = {
    gagopop: { website: "", process: "", pdf: "" },
    project02: { website: "", process: "", pdf: "" },
    project03: { website: "", process: "", pdf: "" },
  };

  function playIntro() {
    if (!window.gsap || prefersReducedMotion.matches) return;

    const path = document.querySelector("#trail-path");
    const length = path.getTotalLength();
    const timeline = window.gsap.timeline({ defaults: { ease: "power2.out" } });
    timeline
      .fromTo(path, { strokeDasharray: `${length} ${length}`, strokeDashoffset: length },
        { strokeDashoffset: 0, duration: 3.4, ease: "power1.inOut" }, 0)
      .from(".hero-stars", { opacity: 0.3, duration: 2.3 }, 0)
      .from(".hero-dancer", { opacity: 0, y: 12, duration: 1 }, 1.15)
      .from(".hero-heading", { opacity: 0, y: 11, duration: 0.85 }, 2.75)
      .from(".hero-star", { opacity: 0, scale: 0.75, duration: 0.65 }, 3.05);

    prefersReducedMotion.addEventListener("change", (event) => {
      if (event.matches) timeline.progress(1).pause();
    });
  }

  function bindProjects($) {
    const $track = $(".project-track");
    const $status = $(".project-status");

    $track.on("keydown", function (event) {
      if (event.target !== this || !["ArrowRight", "ArrowLeft"].includes(event.key)) return;
      event.preventDefault();
      const direction = event.key === "ArrowRight" ? 1 : -1;
      const card = this.querySelector(".project");
      const gap = Number.parseFloat(getComputedStyle(this).columnGap);
      this.scrollBy({
        left: direction * (card.offsetWidth + gap),
        behavior: prefersReducedMotion.matches ? "auto" : "smooth",
      });
    });

    $track.on("click", "button[data-action]", function () {
      const project = this.closest("[data-project]");
      const target = projectLinks[project.dataset.project]?.[this.dataset.action];
      if (target) {
        window.location.assign(target);
        return;
      }
      $status.text(`${project.getAttribute("aria-label")}의 ${this.textContent.trim()} 링크가 등록되지 않았어요.`);
    });
  }

  if (window.jQuery) {
    window.jQuery(($) => {
      bindProjects($);
      if (document.readyState === "complete") playIntro();
      else $(window).one("load", playIntro);
    });
  } else if (document.readyState === "complete") {
    playIntro();
  } else {
    window.addEventListener("load", playIntro, { once: true });
  }
})();
