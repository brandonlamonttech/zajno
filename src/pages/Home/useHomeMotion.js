import { useEffect } from "react";

const prefersReducedMotion = () =>
  window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useHomeMotion(pageKey = "") {
  useEffect(() => {
    if (prefersReducedMotion()) {
      document.body.classList.add("is-loaded");
      return undefined;
    }

    const body = document.body;
    const root = document.documentElement;
    const loaderNumber = document.querySelector("[class*='loader'] span");
    let loaderFrame = 0;
    let loaderValue = 0;
    let cursorX = -100;
    let cursorY = -100;
    let smoothX = -100;
    let smoothY = -100;
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let raf = 0;
    const isHome = window.location.pathname === "/" || window.location.pathname === "/index.html";
    const homeMedia = [...document.querySelectorAll("[data-home-media]")];
    const homeShowreel = document.querySelector("[data-home-showreel]");
    const homeSlider = document.querySelector("[data-home-slider]");
    const homeHero = document.querySelector("[data-home-hero]");
    const heroHoverTargets = [...document.querySelectorAll("[data-hero-hover]")];
    const homeHover = { index: -1, slider: false };

    document.querySelectorAll(".masked-copy").forEach((element) => {
      if (element.dataset.zajnoSplit === "true") return;
      const words = element.textContent.trim().split(/(\s+)/);
      element.textContent = "";
      words.forEach((word, index) => {
        if (/^\s+$/.test(word)) {
          element.appendChild(document.createTextNode(word));
          return;
        }
        const wrapper = document.createElement("span");
        wrapper.className = "z-mask-word";
        wrapper.style.setProperty("--wi", String(index));
        const inner = document.createElement("span");
        inner.textContent = word;
        wrapper.appendChild(inner);
        element.appendChild(wrapper);
      });
      element.dataset.zajnoSplit = "true";
    });

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 }
    );

    document.querySelectorAll("[data-reveal]").forEach((element) => {
      revealObserver.observe(element);
    });

    const parallaxNodes = [...document.querySelectorAll("[data-parallax]")];
    const homeMediaState = homeMedia.map(() => ({ bw: 1, kin: 0 }));

    const tickLoader = () => {
      loaderValue += (100 - loaderValue) * 0.075;
      if (loaderNumber) loaderNumber.textContent = String(Math.min(100, Math.round(loaderValue)));
      if (loaderValue < 99.4) {
        loaderFrame = requestAnimationFrame(tickLoader);
      } else {
        if (loaderNumber) loaderNumber.textContent = "100";
        window.setTimeout(() => body.classList.add("is-loaded"), 140);
      }
    };

    const animate = () => {
      const scrollY = window.scrollY;
      const deltaY = scrollY - lastScrollY;
      lastScrollY = scrollY;
      scrollVelocity += (deltaY - scrollVelocity) * 0.12;
      const clampedVelocity = Math.max(-7, Math.min(7, scrollVelocity * 0.035));
      const mediaScale = 1 + Math.min(0.075, Math.abs(scrollVelocity) * 0.0012);
      const heroHeight = homeHero ? homeHero.offsetHeight : 0;
      let heroIsOver = false;

      smoothX += (cursorX - smoothX) * 0.18;
      smoothY += (cursorY - smoothY) * 0.18;
      root.style.setProperty("--cursor-x", `${smoothX}px`);
      root.style.setProperty("--cursor-y", `${smoothY}px`);
      root.style.setProperty("--scroll-skew", `${clampedVelocity}deg`);
      root.style.setProperty("--scroll-scale", `${mediaScale}`);
      body.classList.toggle("home-showreel-visible", isHome && scrollY > 1);

      const viewport = window.innerHeight || 1;
      parallaxNodes.forEach((node) => {
        const speed = Number(node.dataset.parallax || 0);
        const rect = node.getBoundingClientRect();
        const progress = (rect.top + rect.height * 0.5 - viewport * 0.5) / viewport;
        node.style.setProperty("--parallax-y", `${-progress * speed}px`);
      });

      if (isHome) {
        heroHoverTargets.forEach((node) => {
          const rect = node.getBoundingClientRect();
          if (
            cursorX >= rect.left &&
            cursorX <= rect.right &&
            cursorY >= rect.top &&
            cursorY <= rect.bottom
          ) {
            heroIsOver = true;
          }
        });

        homeMedia.forEach((node, index) => {
          const rect = node.getBoundingClientRect();
          const over =
            cursorX >= rect.left &&
            cursorX <= rect.right &&
            cursorY >= rect.top &&
            cursorY <= rect.bottom;
          const inHeroRange = scrollY < heroHeight + viewport * 0.4;
          const targetBw = over || (index === 0 && inHeroRange && cursorY < rect.bottom) ? 0 : 1;
          const targetKin = over ? 1 : 0;
          const state = homeMediaState[index];
          state.bw += (targetBw - state.bw) * 0.08;
          state.kin += (targetKin - state.kin) * 0.16;
          node.style.setProperty("--home-bw", state.bw.toFixed(4));
          node.style.setProperty("--home-kin", state.kin.toFixed(4));
        });
        body.classList.toggle("home-hero-hover", heroIsOver);
      }

      raf = requestAnimationFrame(animate);
    };

    const moveCursor = (event) => {
      body.classList.add("has-pointer");
      cursorX = event.clientX;
      cursorY = event.clientY;
    };

    const enterLink = () => body.classList.add("is-linking");
    const leaveLink = () => body.classList.remove("is-linking");
    const interactive = [...document.querySelectorAll("a, button")];
    interactive.forEach((element) => {
      element.addEventListener("pointerenter", enterLink);
      element.addEventListener("pointerleave", leaveLink);
    });

    const cleanupTilt = [];
    document.querySelectorAll("[data-tilt]").forEach((card) => {
      const move = (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty("--tilt-x", `${x * 10}deg`);
        card.style.setProperty("--tilt-y", `${-y * 10}deg`);
        card.style.setProperty("--hover-x", `${x * 20}px`);
        card.style.setProperty("--hover-y", `${y * 20}px`);
      };
      const leave = () => {
        card.style.setProperty("--tilt-x", "0deg");
        card.style.setProperty("--tilt-y", "0deg");
        card.style.setProperty("--hover-x", "0px");
        card.style.setProperty("--hover-y", "0px");
      };
      card.addEventListener("pointermove", move);
      card.addEventListener("pointerleave", leave);
      cleanupTilt.push(() => {
        card.removeEventListener("pointermove", move);
        card.removeEventListener("pointerleave", leave);
      });
    });

    const cleanupMagnet = [];
    document.querySelectorAll("[data-magnetic]").forEach((node) => {
      const move = (event) => {
        const rect = node.getBoundingClientRect();
        const x = event.clientX - (rect.left + rect.width / 2);
        const y = event.clientY - (rect.top + rect.height / 2);
        node.style.setProperty("--mag-x", `${x * 0.22}px`);
        node.style.setProperty("--mag-y", `${y * 0.22}px`);
      };
      const leave = () => {
        node.style.setProperty("--mag-x", "0px");
        node.style.setProperty("--mag-y", "0px");
      };
      node.addEventListener("pointermove", move);
      node.addEventListener("pointerleave", leave);
      cleanupMagnet.push(() => {
        node.removeEventListener("pointermove", move);
        node.removeEventListener("pointerleave", leave);
      });
    });

    const cleanupDrags = [];
    document.querySelectorAll("[data-drag-scroll]").forEach((track) => {
      let down = false;
      let startX = 0;
      let startLeft = 0;
      let targetLeft = track.scrollLeft;
      const wheel = (event) => {
        if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
          event.preventDefault();
          targetLeft += event.deltaY;
          targetLeft = Math.max(0, Math.min(track.scrollWidth - track.clientWidth, targetLeft));
          track.scrollTo({ left: targetLeft, behavior: "smooth" });
        }
      };
      const pointerDown = (event) => {
        down = true;
        startX = event.clientX;
        startLeft = track.scrollLeft;
        targetLeft = startLeft;
        track.setPointerCapture(event.pointerId);
        track.classList.add("is-dragging");
      };
      const pointerMove = (event) => {
        if (!down) return;
        targetLeft = startLeft - (event.clientX - startX) * 1.65;
        track.scrollLeft = targetLeft;
      };
      const pointerUp = () => {
        down = false;
        track.classList.remove("is-dragging");
      };
      track.addEventListener("wheel", wheel, { passive: false });
      track.addEventListener("pointerdown", pointerDown);
      track.addEventListener("pointermove", pointerMove);
      track.addEventListener("pointerup", pointerUp);
      track.addEventListener("pointercancel", pointerUp);
      cleanupDrags.push(() => {
        track.removeEventListener("wheel", wheel);
        track.removeEventListener("pointerdown", pointerDown);
        track.removeEventListener("pointermove", pointerMove);
        track.removeEventListener("pointerup", pointerUp);
        track.removeEventListener("pointercancel", pointerUp);
      });
    });

    const cleanupHomeShowreel = [];
    if (homeShowreel) {
      const enter = () => body.classList.add("home-showreel-hover");
      const leave = () => body.classList.remove("home-showreel-hover");
      homeShowreel.addEventListener("pointerenter", enter);
      homeShowreel.addEventListener("pointerleave", leave);
      cleanupHomeShowreel.push(() => {
        homeShowreel.removeEventListener("pointerenter", enter);
        homeShowreel.removeEventListener("pointerleave", leave);
      });
    }

    window.addEventListener("pointermove", moveCursor);
    tickLoader();
    animate();

    return () => {
      cancelAnimationFrame(loaderFrame);
      cancelAnimationFrame(raf);
      revealObserver.disconnect();
      window.removeEventListener("pointermove", moveCursor);
      interactive.forEach((element) => {
        element.removeEventListener("pointerenter", enterLink);
        element.removeEventListener("pointerleave", leaveLink);
      });
      cleanupTilt.forEach((cleanup) => cleanup());
      cleanupMagnet.forEach((cleanup) => cleanup());
      cleanupDrags.forEach((cleanup) => cleanup());
      cleanupHomeShowreel.forEach((cleanup) => cleanup());
      body.classList.remove("is-loaded", "has-pointer", "is-linking");
      body.classList.remove("home-showreel-visible", "home-showreel-hover", "home-hero-hover");
    };
  }, [pageKey]);
}
