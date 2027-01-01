// Scroll animations (GSAP + ScrollTrigger).
// Everything is readable without this file: elements are only hidden at the
// moment their own animation is set up, and nothing runs when the visitor
// prefers reduced motion.
document.addEventListener("DOMContentLoaded", () => {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  const media = gsap.matchMedia();
  const all = (selector, root = document) => gsap.utils.toArray(selector, root);

  media.add({
    motion: "(prefers-reduced-motion: no-preference)",
    desktop: "(min-width: 861px)"
  }, (context) => {
    const { motion, desktop } = context.conditions;
    if (!motion) return;

    revealHeadings();
    revealBlocks(desktop);
    countNumbers();
    if (desktop) addParallax();

    revealCards(document.getElementById("rfGrid"));
    revealCards(document.getElementById("rtCardsGrid"));

    // Filters draw the lists again: a short stagger shows what changed
    const onRender = ({ detail: list }) => {
      gsap.from(list.children, { opacity: 0, y: 26, duration: 0.6, stagger: 0.05, ease: "power3.out", clearProps: "all" });
      ScrollTrigger.refresh();
    };
    document.addEventListener("royyal:rendered", onRender);
    return () => document.removeEventListener("royyal:rendered", onRender);
  });

  // Headings rise word by word from behind a mask
  function revealHeadings() {
    all(".rt-top-bar h2, .rf-header h2, .rx-head h2, .rx-fb-left h2, .rx-contact-band h4").forEach((heading) => {
      if (!heading.querySelector(".word")) splitWords(heading);
      gsap.from(heading.querySelectorAll(".word > span"), {
        yPercent: 110, duration: 1, stagger: 0.06, ease: "power4.out",
        scrollTrigger: { trigger: heading, start: "top 88%", once: true }
      });
    });
  }

  function splitWords(node) {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.ELEMENT_NODE) return splitWords(child);
      if (child.nodeType !== Node.TEXT_NODE) return;
      const pieces = child.textContent.split(/(\s+)/).filter(Boolean).map((piece) => {
        if (!piece.trim()) return document.createTextNode(piece);
        const mask = document.createElement("span");
        const word = document.createElement("span");
        mask.className = "word";
        word.textContent = piece;
        mask.append(word);
        return mask;
      });
      child.replaceWith(...pieces);
    });
  }

  function revealBlocks(desktop) {
    const groups = [
      [".rt-brand-tag, .rf-eyebrow, .rx-eyebrow, .rf-header-left p, .rx-head p", 20],
      [".rt-filter-bar, .rf-tabs, .rt-bottom-hud", 26],
      [".rx-marquee, .rx-feedback-box", 50],
      [".rx-fcontact, .rx-fcol", 34]
    ];
    groups.forEach(([selector, y]) => {
      ScrollTrigger.batch(selector, {
        start: "top 90%",
        once: true,
        onEnter: (items) => gsap.to(items, { opacity: 1, y: 0, duration: 0.9, stagger: 0.09, ease: "power3.out", clearProps: "all" })
      });
      gsap.set(selector, { opacity: 0, y: desktop ? y : y * 0.6 });
    });
  }

  // Cards slide up in turn while their photo opens like a curtain
  function revealCards(list) {
    const cards = [...list.children];
    gsap.set(cards, { opacity: 0, y: 48 });
    const show = (items) => {
      gsap.to(items, { opacity: 1, y: 0, duration: 0.95, stagger: 0.09, ease: "power3.out", clearProps: "opacity,transform" });
      const photos = items.flatMap((item) => [...item.querySelectorAll(".rf-card-visual")]);
      if (photos.length) gsap.from(photos, { clipPath: "inset(0 0 100% 0)", duration: 1.15, stagger: 0.09, ease: "power3.inOut", clearProps: "clipPath" });
    };
    // A sideways rail appears together; a grid appears row by row
    if (getComputedStyle(list).overflowX === "auto") {
      ScrollTrigger.create({ trigger: list, start: "top 85%", once: true, onEnter: () => show(cards) });
    } else {
      ScrollTrigger.batch(cards, { start: "top 90%", once: true, onEnter: show });
    }
  }

  // Count up to figures that are already written in the page
  function countNumbers() {
    all("[data-count]").forEach((element) => {
      const finalText = element.textContent;
      const target = Number(element.dataset.count);
      const suffix = finalText.replace(/[\d.,]+/, "");
      const decimals = (element.dataset.count.split(".")[1] || "").length;
      const counter = { value: 0 };
      gsap.to(counter, {
        value: target, duration: 1.8, ease: "power2.out",
        scrollTrigger: { trigger: element, start: "top 92%", once: true },
        onUpdate: () => {
          element.textContent = counter.value.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
        },
        onComplete: () => { element.textContent = finalText; }
      });
    });
  }

  function addParallax() {
    const drift = (target, trigger, from, to, start = "top bottom") =>
      gsap.fromTo(target, { yPercent: from }, { yPercent: to, ease: "none", scrollTrigger: { trigger, start, end: "bottom top", scrub: true } });
    drift(".fk-track", ".fk-slider", 0, 14, "top top");
    drift("#rtBgLayer", ".rt-showcase", -7, 7);
    drift(".rx-feedback-bg", ".rx-feedback-section", -8, 8);
  }
});
