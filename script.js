// Small shared helpers -------------------------------------------------------
const icon = (name) => `<svg class="ico" aria-hidden="true"><use href="#i-${name}"/></svg>`;

// Line icon for each tour's symbol in the data below
const tourIcons = {
  "💼": "briefcase", "💞": "heart", "🏰": "fort",
  "🛕": "temple", "🙏": "temple", "🕊️": "temple",
  "🏔️": "mountain", "❄️": "mountain", "🐅": "mountain", "🌊": "mountain", "🏕️": "mountain"
};

// Dates in the visitor's own time zone, as date fields need them (YYYY-MM-DD)
function localDate(daysAhead = 0) {
  const date = new Date();
  date.setDate(date.getDate() + daysAhead);
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
}
const niceDate = (value) => new Date(`${value}T12:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
const niceTime = (value) => new Date(`2000-01-01T${value}`).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true });

// Light copy of a local photo (built by tools/build-optimized-images.py)
const lightPhoto = (src) => /^assets\/(?!media|optimized|uploads)/.test(src)
  ? src.replace(/^assets\//, "assets/optimized/").replace(/\.\w+$/, ".webp")
  : src;

// If a light copy is missing, fall back to the original photo once
document.addEventListener("error", (e) => {
  const original = e.target.dataset?.original;
  if (!original) return;
  delete e.target.dataset.original;
  e.target.src = original;
}, true);

const photoTag = (src, alt, extra = "") =>
  `<img src="${esc(lightPhoto(src))}" data-original="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async" ${extra}/>`;

// Cards open on click; let the keyboard do the same
function makeCardAccessible(card, label) {
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", label);
  card.addEventListener("keydown", (e) => {
    if (e.target !== card || (e.key !== "Enter" && e.key !== " ")) return;
    e.preventDefault();
    card.click();
  });
}

// Looping decoration rests while its section is out of view
document.addEventListener("DOMContentLoaded", () => {
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) =>
    entry.target.classList.toggle("is-offscreen", !entry.isIntersecting)));
  document.querySelectorAll("#home, #destinations, #reviews").forEach((section) => observer.observe(section));

  // The light in each section comes up once, when it is first reached
  const lights = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("lit");
    lights.unobserve(entry.target);
  }), { rootMargin: "0px 0px -25% 0px" });
  document.querySelectorAll("#home, #destinations, #fleet, #reviews, #feedback, #contact").forEach((section) => lights.observe(section));
});

// Tells animations.js that a list was drawn again
const announceRender = (element) =>
  document.dispatchEvent(new CustomEvent("royyal:rendered", { detail: element }));

// Move focus into a dialog, keep Tab inside it, and give focus back on close
const dialogFocus = {
  opener: null,
  open(overlay, closeButton) {
    if (!overlay.contains(document.activeElement)) this.opener = document.activeElement;
    requestAnimationFrame(() => closeButton.focus({ preventScroll: true }));
    overlay.onkeydown = (e) => {
      if (e.key !== "Tab") return;
      const items = [...overlay.querySelectorAll("a[href],button,input,select,textarea")].filter((el) => el.offsetParent);
      const edge = e.shiftKey ? items[0] : items[items.length - 1];
      if (document.activeElement !== edge) return;
      e.preventDefault();
      (e.shiftKey ? items[items.length - 1] : items[0]).focus();
    };
  },
  close() {
    this.opener?.focus({ preventScroll: true });
    this.opener = null;
  }
};

const corporateDestinations = [
  "North India", "Delhi", "Himachal Pradesh", "Chandrataal", "Dalhousie",
  "Dharamshala", "Kaza", "Manali", "Shimla", "Spiti Valley", "Kashmir",
  "Gulmarg", "Pahalgam", "Sonmarg", "Srinagar", "Leh-Ladakh", "Kargil",
  "Leh", "Nubra Valley", "Pangong Tso", "Turtuk", "Amritsar", "Chandigarh",
  "Kurukshetra", "Panipat", "Uttarakhand", "Jim Corbett Park", "Haridwar",
  "Mussoorie", "Nainital", "Rishikesh", "Chardham Yatra", "Uttar Pradesh",
  "Agra", "Ayodhya", "Fatehpur Sikri", "Jhansi", "Lucknow", "Mathura",
  "Prayagraj", "Sarnath", "Varanasi", "Vrindavan"
];

// Tours and vehicles live in data/catalogue.js, which the admin panel updates
const catalogue = window.royyalCatalogue;
const visibleTours = catalogue.tours.filter((tour) => !tour.hidden);
const visibleVehicles = catalogue.vehicles.filter((vehicle) => !vehicle.hidden);

// Catalogue text is plain text, so make it safe to place inside HTML
const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Credit the photographer only while the tour still uses the credited photo
function tourPhotoCredit(pkg) {
  const credit = window.tourCardPhotoCredits?.[pkg.id];
  if (credit && pkg.cover === `assets/tour-card-photos/${credit.file}`) return credit;
  return Object.values(window.corporateBannerCredits || {})
    .find((item) => pkg.cover === `assets/corporate-banners/${item.file}`);
}

function renderPhotoCredit(pkg, destination) {
  const element = document.getElementById("corporateBannerCredit");
  const credit = pkg.id === "corporate-tours"
    ? window.corporateBannerCredits?.[destination]
    : tourPhotoCredit(pkg);
  element.replaceChildren();
  element.hidden = !credit;
  if (!credit) return;
  const makeLink = (url, label) => {
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = label;
    return link;
  };
  element.append("Photo: ", makeLink(credit.source, credit.title.replaceAll("_", " ")),
    ` · ${credit.author || "Wikimedia contributor"} · `);
  element.append(credit.licenseUrl ? makeLink(credit.licenseUrl, credit.license) : credit.license);
}

function renderTourMedia(pkg) {
  const main = document.getElementById("detMediaMain");
  const thumbs = document.getElementById("detMediaThumbs");
  const photos = [...new Set([pkg.cover, ...(pkg.photos || [])])].filter(Boolean);
  const showPhoto = src => {
    const image = document.createElement("img");
    image.src = src;
    image.alt = pkg.title;
    main.replaceChildren(image);
  };
  const showVideo = () => {
    const video = document.createElement("video");
    video.src = pkg.video;
    video.poster = pkg.cover;
    video.controls = true;
    video.playsInline = true;
    video.preload = "none";
    main.replaceChildren(video);
  };
  thumbs.replaceChildren();
  showPhoto(photos[0]);
  const addThumb = (label, imageSrc, action) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "rt-mthumb";
    button.setAttribute("aria-label", label);
    if (imageSrc) {
      const image = document.createElement("img");
      image.src = lightPhoto(imageSrc);
      image.dataset.original = imageSrc;
      image.alt = "";
      button.append(image);
    } else {
      button.textContent = "▶ Video";
    }
    button.addEventListener("click", () => {
      thumbs.querySelectorAll(".rt-mthumb").forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      action();
    });
    thumbs.append(button);
    return button;
  };
  if (photos.length > 1 || pkg.video) {
    photos.forEach((src, index) => {
      const button = addThumb(`Photo ${index + 1}`, src, () => showPhoto(src));
      if (index === 0) button.classList.add("active");
    });
    if (pkg.video) addThumb("Play tour video", null, showVideo);
  }
}

function renderTourHighlights(pkg) {
  const card = document.getElementById("detHighlightsCard");
  const list = document.getElementById("detHighlightsList");
  card.hidden = !pkg.highlightList?.length;
  list.replaceChildren(...(pkg.highlightList || []).map(highlight => {
    const item = document.createElement("li");
    item.textContent = highlight;
    return item;
  }));
  document.getElementById("detHighlightsNote").textContent = pkg.highlightNote || "";
}

document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  // 1. Scroll-Shrink Glassmorphism Effect
  const updateHeader = () => header.classList.toggle("scrolled", window.scrollY > 40);
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  // 2. Mobile Hamburger Menu Toggle
  menuToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", isOpen);
  });

  // 3. Active Link Highlight & Auto-Close Mobile Menu on Click
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      // Update active state for top-level links
      document.querySelectorAll(".nav-links > li > a").forEach((a) => a.classList.remove("active"));
      if (link.parentElement.parentElement.classList.contains("nav-links")) {
        link.classList.add("active");
      }

      // Close the mobile menu
      navLinks.classList.remove("open");
      menuToggle.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // 4. Highlight the section being viewed
  const sectionLinks = new Map(["home", "destinations", "fleet", "reviews"].map((id) =>
    [document.getElementById(id), document.querySelector(`.nav-links a[href="#${id}"]`)]));
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      document.querySelectorAll(".nav-links > li > a").forEach((a) => a.classList.remove("active"));
      sectionLinks.get(entry.target).classList.add("active");
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sectionLinks.forEach((_, section) => sectionObserver.observe(section));

  // 5. Close Menus When Clicking Outside
  document.addEventListener("click", (e) => {
    if (!header.contains(e.target)) {
      navLinks.classList.remove("open");
      menuToggle.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });

});

document.addEventListener("DOMContentLoaded", () => {
  const slider = document.getElementById("fkSlider");
  const track = document.getElementById("fkTrack");
  const jaipurSlide = track?.querySelector('source[data-src="assets/media/jaipur.mp4"]')?.closest(".fk-slide");
  if (jaipurSlide) track.prepend(jaipurSlide);
  const slides = [...document.querySelectorAll(".fk-slide")];
  const dotsContainer = document.getElementById("fkDots");
  if (!slides.length) return;

  const TRANSITION_MS = 1300; // Keep in step with --slide-time in style.css
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let currentIndex = -1;
  const leaveTimers = new Map();
  const pauseReasons = new Set();

  // 1. Indicators. The active one fills over 15 seconds (see fkProgress in style.css).
  const dots = slides.map((_, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "fk-dot";
    dot.setAttribute("aria-label", `Go to slide ${idx + 1}`);
    dot.addEventListener("click", () => goToSlide(idx));
    dotsContainer.appendChild(dot);
    return dot;
  });

  // 2. Stop each clip at its final second instead of looping
  slides.forEach((slide) => {
    const video = slide.querySelector(".fk-video");
    const clipSeconds = Number(video?.dataset.clipSeconds);
    if (!clipSeconds) return;
    video.addEventListener("timeupdate", () => {
      if (video.currentTime < clipSeconds) return;
      video.pause();
      video.currentTime = clipSeconds;
    });
  });

  function playVideo(slide) {
    const video = slide.querySelector(".fk-video");
    if (!video || prefersReducedMotion) return;
    const source = video.querySelector("source[data-src]");
    if (source && !source.getAttribute("src")) {
      source.setAttribute("src", source.dataset.src);
      video.load();
    }
    if (document.visibilityState === "visible" && !pauseReasons.has("offscreen")) video.play().catch(() => {});
  }

  function unloadVideo(slide) {
    const video = slide.querySelector(".fk-video");
    if (!video) return;
    video.pause();
    const source = video.querySelector("source[src]");
    if (!source) return;
    source.removeAttribute("src");
    video.load();
  }

  // 3. Cross-fade to a slide; only the visible slide keeps its video loaded
  function goToSlide(index, direction = index >= currentIndex ? 1 : -1) {
    const nextIndex = (index + slides.length) % slides.length;
    if (nextIndex === currentIndex) return;
    const previous = slides[currentIndex];
    const next = slides[nextIndex];
    currentIndex = nextIndex;
    slider.style.setProperty("--dir", direction);

    slides.forEach((slide) => slide.classList.remove("leaving"));
    if (previous) {
      previous.classList.replace("active", "leaving");
      leaveTimers.set(previous, setTimeout(() => {
        previous.classList.remove("leaving");
        unloadVideo(previous);
      }, TRANSITION_MS));
    }
    clearTimeout(leaveTimers.get(next));
    next.classList.add("active");
    playVideo(next);
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
      dot.setAttribute("aria-current", String(i === currentIndex));
    });
  }

  // 4. Autoplay: move on when the active indicator is full
  dotsContainer.addEventListener("animationend", (e) => {
    if (e.animationName === "fkProgress") goToSlide(currentIndex + 1, 1);
  });

  // Pause while the visitor is on a slide button or control
  const setPaused = (reason, on) => {
    pauseReasons[on ? "add" : "delete"](reason);
    slider.classList.toggle("is-paused", pauseReasons.size > 0);
  };
  slider.addEventListener("mouseover", (e) => setPaused("hover", Boolean(e.target.closest(".fk-btn, .fk-nav"))));
  slider.addEventListener("mouseleave", () => setPaused("hover", false));
  slider.addEventListener("focusin", (e) => setPaused("focus", e.target.matches(":focus-visible")));
  slider.addEventListener("focusout", () => setPaused("focus", false));
  document.addEventListener("visibilitychange", () => {
    const hidden = document.visibilityState === "hidden";
    setPaused("hidden", hidden);
    if (hidden) slides[currentIndex].querySelector(".fk-video")?.pause();
    else playVideo(slides[currentIndex]);
  });

  // Scrolled past the slider: stop decoding video so the page scrolls freely
  new IntersectionObserver(([entry]) => {
    setPaused("offscreen", !entry.isIntersecting);
    if (entry.isIntersecting) playVideo(slides[currentIndex]);
    else slides[currentIndex].querySelector(".fk-video")?.pause();
  }, { threshold: 0.15 }).observe(slider);

  // 5. Arrows and touch swipe
  document.getElementById("fkPrev").addEventListener("click", () => goToSlide(currentIndex - 1, -1));
  document.getElementById("fkNext").addEventListener("click", () => goToSlide(currentIndex + 1, 1));

  let startX = 0;
  let startY = 0;
  slider.addEventListener("touchstart", (e) => {
    startX = e.changedTouches[0].clientX;
    startY = e.changedTouches[0].clientY;
  }, { passive: true });
  slider.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy)) return;
    goToSlide(currentIndex + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  }, { passive: true });

  goToSlide(0);
});

document.addEventListener("DOMContentLoaded", () => {
  const royyalFleets = visibleVehicles.map((v) => ({ id: v.id, name: v.name, seats: v.seatsLabel, img: v.img }));
  const packagesData = visibleTours;
  const cardsGrid = document.getElementById("rtCardsGrid");
  const bgLayer = document.getElementById("rtBgLayer");
  const hudNumbers = document.getElementById("rtHudNumbers");
  const overlay = document.getElementById("rtDetailOverlay");
  const closeBtn = document.getElementById("rtCloseDetail");

  let filteredPackages = [...packagesData];
  let activePackage = packagesData[0];
  let selectedFleet = royyalFleets[2] || royyalFleets[0];

  let previewed = null;

  // Two stacked layers so the backdrop cross-fades between tours
  const bgPhotos = [0, 1].map(() => bgLayer.appendChild(document.createElement("div")));
  function showBackground(src) {
    const [front, back] = bgPhotos;
    back.style.backgroundImage = `url("${lightPhoto(src)}")`;
    back.classList.add("show");
    front.classList.remove("show");
    bgPhotos.reverse();
  }

  // Update Dynamic Background & Bottom HUD
  function setShowcasePreview(pkg, idx) {
    if (pkg === previewed) return;
    previewed = pkg;
    showBackground(pkg.cover);
    document.getElementById("rtHeroTitle").textContent = pkg.title;
    document.getElementById("rtStageRoute").innerHTML = pkg.route.map(stop => `<span>${esc(stop)}</span>`).join("");
    document.getElementById("hudDuration").textContent = pkg.duration;
    document.getElementById("hudStops").textContent = `${pkg.route.length} Key Stops`;

    document.querySelectorAll(".rt-poster-card").forEach((c, i) => {
      c.classList.toggle("active-card", i === idx);
    });
    document.querySelectorAll(".rt-num-dot").forEach((d, i) => {
      d.classList.toggle("active", i === idx);
    });
  }

  // Render Video-Style Poster Cards
  function renderCards(filter = "all") {
    filteredPackages = filter === "all" ? packagesData : packagesData.filter(p => p.category === filter);

    cardsGrid.innerHTML = filteredPackages.map((pkg, idx) => `
      <article class="rt-poster-card ${idx === 0 ? "active-card" : ""} ${pkg.id === "corporate-tours" ? "corporate-poster" : ""}" data-id="${pkg.id}" data-idx="${idx}">
        <div class="rt-poster-photo">
          ${pkg.id === "corporate-tours" && pkg.photos.length > 1
            ? pkg.photos.map((photo, photoIdx) => photoTag(photo, `Corporate tour photo ${photoIdx + 1}`, `class="rt-corporate-slide" style="--slide-index:${photoIdx}" `)).join("")
            : photoTag(pkg.cover, pkg.title)}
          <span class="rt-poster-days">${esc(pkg.duration)}</span>
        </div>
        <div class="rt-poster-info">
          <div class="rt-poster-circle">${icon(tourIcons[pkg.icon] || "pin")}</div>
          <h3>${esc(pkg.title)}</h3>
          <p class="rt-poster-sub">${esc(pkg.route.join(" • "))}</p>
          <p class="rt-poster-highlights">${esc(pkg.highlights || "Custom route and comfortable travel")}</p>
          <span class="rt-poster-cta">View itinerary & book →</span>
        </div>
      </article>
    `).join("");

    hudNumbers.innerHTML = filteredPackages.map((_, idx) => `
      <button type="button" class="rt-num-dot ${idx === 0 ? "active" : ""}" data-idx="${idx}" aria-label="Show tour ${idx + 1}">${idx + 1}</button>
    `).join("");

    document.querySelectorAll(".rt-poster-card").forEach((card, idx) => {
      card.addEventListener("mouseenter", () => setShowcasePreview(filteredPackages[idx], idx));
      card.addEventListener("focus", () => setShowcasePreview(filteredPackages[idx], idx));
      card.addEventListener("click", () => openDetail(card.dataset.id));
      makeCardAccessible(card, filteredPackages[idx].title);
    });

    document.querySelectorAll(".rt-num-dot").forEach((dot, idx) => {
      dot.addEventListener("click", () => {
        setShowcasePreview(filteredPackages[idx], idx);
        ignoreScrollUntil = Date.now() + 1800;
        const targetCard = cardsGrid.children[idx];
        if (targetCard) cardsGrid.scrollTo({ left: targetCard.offsetLeft - cardsGrid.offsetLeft, behavior: "smooth" });
      });
    });

    cardsGrid.scrollLeft = 0;
    previewed = null;
    if (filteredPackages.length) setShowcasePreview(filteredPackages[0], 0);
    announceRender(cardsGrid);
  }

  // While the rail is scrolled, highlight the tour that matches its position
  let ignoreScrollUntil = 0;
  let settleTimer = 0;
  cardsGrid.addEventListener("scroll", () => {
    clearTimeout(settleTimer);
    settleTimer = setTimeout(() => {
      if (Date.now() < ignoreScrollUntil) return;
      const range = cardsGrid.scrollWidth - cardsGrid.clientWidth;
      if (range <= 0) return;
      const idx = Math.round(Math.min(1, cardsGrid.scrollLeft / range) * (filteredPackages.length - 1));
      setShowcasePreview(filteredPackages[idx], idx);
    }, 140);
  }, { passive: true });

  // Carousel Scroll Arrows
  document.getElementById("rtScrollLeft").addEventListener("click", () => {
    cardsGrid.scrollBy({ left: -310, behavior: "smooth" });
  });
  document.getElementById("rtScrollRight").addEventListener("click", () => {
    cardsGrid.scrollBy({ left: 310, behavior: "smooth" });
  });

  // Open Detail & Customizer Overlay
  function openDetail(pkgId, destination = "North India") {
    const basePackage = packagesData.find(p => p.id === pkgId);
    if (!basePackage) return;
    const destinationCard = document.getElementById("corporateDestinationCard");
    const destinationSelect = document.getElementById("corporateDestination");
    destinationCard.hidden = basePackage.id !== "corporate-tours";
    activePackage = basePackage;
    if (basePackage.id === "corporate-tours") {
      const chosen = corporateDestinations.includes(destination) ? destination : "North India";
      destinationSelect.replaceChildren(...corporateDestinations.map(name => {
        const option = document.createElement("option");
        option.value = name;
        option.textContent = `${name} Tour Packages`;
        return option;
      }));
      destinationSelect.value = chosen;
      destinationSelect.onchange = () => openDetail("corporate-tours", destinationSelect.value);
      const banner = window.corporateBannerCredits[chosen];
      const cover = `assets/corporate-banners/${banner.file}`;
      activePackage = {
        ...basePackage,
        title: `${chosen} Corporate Tour`,
        cover,
        photos: [cover],
        route: [chosen],
        itinerary: [
          `Arrange group pickup and travel to ${chosen}`,
          `Plan sightseeing and corporate activities in ${chosen}`,
          "Arrange the return journey"
        ]
      };
    }

    document.getElementById("detCategory").textContent = `${activePackage.category.toUpperCase()} TOUR • ROYYAL TOURIST`;
    document.getElementById("detTitle").textContent = activePackage.title;
    if (!overlay.classList.contains("open")) startTripForm(activePackage);
    renderHotels(activePackage.route);

    renderMedia(activePackage);
    renderPhotoCredit(activePackage, destinationSelect.value);

    document.getElementById("detRouteFlow").innerHTML = activePackage.route
      .map((s, i) => `<span class="rt-route-pill">${esc(s)}</span>${i < activePackage.route.length - 1 ? '<span class="rt-route-arrow">→</span>' : ""}`)
      .join("");

    renderTourHighlights(activePackage);
    renderItinerary([...activePackage.itinerary]);
    renderFleets();

    if (!overlay.classList.contains("open")) {
      overlay.querySelector(".rt-detail-container").scrollTop = 0;
      overlay.scrollTop = 0;
      dialogFocus.open(overlay, closeBtn);
    }
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  // Trip dates: the end date follows the package length, and changing either
  // date updates "Days / Nights"
  const startInput = document.getElementById("bkDate");
  const endInput = document.getElementById("bkEndDate");
  const durationInput = document.getElementById("bkDuration");
  const DAY_MS = 86400000;
  const addDays = (date, days) => new Date(Date.parse(date) + days * DAY_MS).toISOString().slice(0, 10);

  function startTripForm(pkg) {
    const days = parseInt(pkg.duration, 10);
    startInput.min = localDate();
    startInput.value = localDate(1);
    endInput.min = startInput.value;
    endInput.value = days ? addDays(startInput.value, days - 1) : "";
    durationInput.value = pkg.duration;
  }

  startInput.addEventListener("change", () => {
    if (!startInput.value) return;
    const days = parseInt(durationInput.value, 10);
    endInput.min = startInput.value;
    if (days) endInput.value = addDays(startInput.value, days - 1);
    else if (endInput.value < startInput.value) endInput.value = "";
  });
  endInput.addEventListener("change", () => {
    if (!startInput.value || !endInput.value || endInput.value < startInput.value) return;
    const nights = Math.round((Date.parse(endInput.value) - Date.parse(startInput.value)) / DAY_MS);
    durationInput.value = `${nights + 1} Day${nights ? "s" : ""} / ${nights} Night${nights === 1 ? "" : "s"}`;
  });

  // Hotels for the stops on this route (names live in data/hotels.js)
  const hotelBox = document.getElementById("bkHotels");
  const hotelList = document.getElementById("bkHotelList");
  const hotelNote = document.getElementById("bkHotelNote");
  const stayType = () => document.querySelector('input[name="bkStay"]:checked').value;
  const wantsHotel = () => stayType().startsWith("Luxury Stay");

  function renderHotels(route) {
    const stops = [...new Set(route)].filter((stop) => window.royyalHotels?.[stop]?.length);
    hotelList.innerHTML = stops.map((stop) => `
      <div class="rt-hotel-stop" role="group" aria-label="${esc(stop)}">
        <strong>${esc(stop)}</strong>
        ${window.royyalHotels[stop].map((hotel) => `<button type="button" class="rt-hotel" aria-pressed="false" data-hotel="${esc(hotel)}" data-stop="${esc(stop)}">${esc(hotel)}</button>`).join("")}
      </div>
    `).join("");
    hotelNote.textContent = stops.length
      ? "Tap a hotel you like. Our team will confirm availability and price with you."
      : "Our team will recommend hotels for your trip on WhatsApp.";
    hotelBox.hidden = !wantsHotel();
  }

  // One pick per stop; tapping it again clears it
  hotelList.addEventListener("click", (e) => {
    const picked = e.target.closest(".rt-hotel");
    if (!picked) return;
    const turnOn = picked.getAttribute("aria-pressed") !== "true";
    picked.parentElement.querySelectorAll(".rt-hotel").forEach((b) => b.setAttribute("aria-pressed", String(turnOn && b === picked)));
  });
  document.querySelectorAll('input[name="bkStay"]').forEach((radio) =>
    radio.addEventListener("change", () => { hotelBox.hidden = !wantsHotel(); }));

  const pickedHotels = () => [...hotelList.querySelectorAll('[aria-pressed="true"]')]
    .map((b) => `${b.dataset.stop}: ${b.dataset.hotel}`).join("; ");

  function renderMedia(pkg) {
    renderTourMedia(pkg);
  }

  function renderItinerary(days) {
    const container = document.getElementById("detItineraryList");
    container.innerHTML = days.map((text, idx) => `
      <div class="rt-day-item">
        <span class="rt-day-badge">Day ${idx + 1}</span>
        <textarea class="rt-day-input" rows="1" aria-label="Day ${idx + 1}">${esc(text)}</textarea>
        <button type="button" class="rt-day-del" title="Remove" aria-label="Remove">✕</button>
      </div>
    `).join("");

    container.querySelectorAll(".rt-day-del").forEach(btn => {
      btn.addEventListener("click", () => { btn.parentElement.remove(); renumberDays(); });
    });
  }

  function renumberDays() {
    document.querySelectorAll("#detItineraryList .rt-day-badge").forEach((b, i) => { b.textContent = `Day ${i + 1}`; });
  }

  document.getElementById("addCustomStopBtn").addEventListener("click", () => {
    const container = document.getElementById("detItineraryList");
    const div = document.createElement("div");
    div.className = "rt-day-item";
    div.innerHTML = `
      <span class="rt-day-badge">Day ${container.children.length + 1}</span>
      <textarea class="rt-day-input" rows="1" placeholder="Enter custom stop or stay..."></textarea>
      <button type="button" class="rt-day-del" title="Remove" aria-label="Remove">✕</button>
    `;
    div.querySelector(".rt-day-del").addEventListener("click", () => { div.remove(); renumberDays(); });
    container.appendChild(div);
    div.querySelector("textarea").focus();
  });

  function renderFleets() {
    const grid = document.getElementById("detFleetGrid");
    grid.innerHTML = royyalFleets.map(f => `
      <button type="button" class="rt-fleet-card ${f.id === selectedFleet.id ? "selected" : ""}" data-fid="${f.id}">
        ${photoTag(f.img, "")}
        <span class="rt-fleet-copy"><span class="rt-fleet-name">${esc(f.name)}</span>
        <span class="rt-fleet-seats">${esc(f.seats)}</span></span>
      </button>
    `).join("");

    document.getElementById("sumVehicle").textContent = `${selectedFleet.name} (${selectedFleet.seats})`;

    grid.querySelectorAll(".rt-fleet-card").forEach(card => {
      card.addEventListener("click", () => {
        selectedFleet = royyalFleets.find(f => f.id === card.dataset.fid);
        renderFleets();
      });
    });
  }

  document.getElementById("rtBookingForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const customDays = Array.from(document.querySelectorAll("#detItineraryList .rt-day-input"))
      .map((inp, i) => `Day ${i + 1}: ${inp.value.trim()}`).filter(Boolean).join("\n");

    const msg =
      `*NEW TOUR BOOKING REQUEST*\n` +
      `*Royyal Tourist | Travel Desk*\n\n` +
      `Hello, I would like to enquire about booking this tour. Please confirm availability and share the final quotation.\n\n` +
      `*TOUR DETAILS*\n` +
      `• Package: ${activePackage.title}\n` +
      `• Duration: ${document.getElementById("bkDuration").value}\n` +
      `• Start date: ${niceDate(startInput.value)}\n` +
      `• End date: ${niceDate(endInput.value)}\n` +
      `• Pickup time: ${niceTime(document.getElementById("bkTime").value)}\n` +
      `• Travellers: ${document.getElementById("bkPersons").value}\n` +
      `• Vehicle: ${selectedFleet.name} (${selectedFleet.seats})\n` +
      `• Stay preference: ${stayType()}\n` +
      (wantsHotel() ? `• Hotel preference: ${pickedHotels() || "Please recommend"}\n` : "") +
      `• Pickup location: ${document.getElementById("bkPickup").value}\n\n` +
      `*CUSTOMER DETAILS*\n` +
      `• Name: ${document.getElementById("bkName").value}\n` +
      `• Contact number: ${document.getElementById("bkPhone").value}\n` +
      `• Additional requests: ${document.getElementById("bkNotes").value.trim() || "None"}\n\n` +
      `*PREFERRED ITINERARY*\n${customDays || "No day-wise plan provided"}\n\n` +
      `Thank you. Please contact me to discuss the booking.`;

    window.open(`https://wa.me/919999063307?text=${encodeURIComponent(msg)}`, "_blank");
  });

  function closeDetail() {
    if (!overlay.classList.contains("open")) return;
    dialogFocus.close();
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    const vid = document.querySelector("#detMediaMain video");
    if (vid) vid.pause();
  }

  closeBtn.addEventListener("click", closeDetail);
  overlay.addEventListener("click", (e) => { if (e.target === overlay) closeDetail(); });

  document.querySelectorAll("#rtFilterBar .rt-filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#rtFilterBar .rt-filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderCards(btn.dataset.cat);
    });
  });

  renderCards();
});

document.addEventListener("DOMContentLoaded", () => {
  const fleetData = visibleVehicles;

  const grid = document.getElementById("rfGrid");
  const overlay = document.getElementById("rfModalOverlay");
  const closeBtn = document.getElementById("rfModalClose");

  let activeVehicle = null;
  let selectedVariant = "";
  let selectedColor = "";

  // 1. Render Vehicle Cards
  function renderFleet(cat = "all") {
    const list = cat === "all" ? fleetData : fleetData.filter(v => v.category === cat);

    grid.innerHTML = list.map(v => `
      <article class="rf-card" data-id="${v.id}">
        <div class="rf-card-top">
          <span class="rf-cat-pill">${esc(v.catLabel)}</span>
          <h3>${esc(v.name)}</h3>
        </div>
        <div class="rf-card-visual">
          ${photoTag(v.img, v.name)}
          <span class="rf-seat-pill">${esc(v.seatsLabel)}</span>
        </div>
        <div class="rf-card-body">
          <p class="rf-card-desc">${esc(v.tagline)}</p>
          <div class="rf-mini-tags">
            <span class="rf-mini-tag">${icon("snow")} ${esc(v.ac)}</span>
            <span class="rf-mini-tag">${icon("bag")} ${esc(v.luggage)}</span>
            ${v.colors ? `<span class="rf-mini-tag">Colors: ${esc(v.colors.join(" / "))}</span>` : ""}
          </div>
          <div class="rf-card-footer">
            <span class="rf-rate-badge">✓ Economy Rates</span>
            <button type="button" class="rf-inspect-btn">View Details →</button>
          </div>
        </div>
      </article>
    `).join("");

    // Click to Open Modal
    document.querySelectorAll(".rf-card").forEach(card => {
      card.addEventListener("click", () => openVehicleModal(card.dataset.id));
      makeCardAccessible(card, card.querySelector("h3").textContent);
      card.querySelector(".rf-inspect-btn").tabIndex = -1;
    });
    announceRender(grid);
  }

  // 2. Open Vehicle Inspector Modal
  function openVehicleModal(id) {
    activeVehicle = fleetData.find(v => v.id === id);
    if (!activeVehicle) return;

    selectedVariant = activeVehicle.variants[0];
    selectedColor = activeVehicle.colors?.[0] || "";

    document.getElementById("vmCategory").textContent = `${activeVehicle.catLabel} • ROYYAL TOURIST`;
    document.getElementById("vmImage").src = activeVehicle.img;
    document.getElementById("vmImage").alt = activeVehicle.name;
    const gallery = activeVehicle.gallery || [activeVehicle.img];
    const thumbs = document.getElementById("vmGalleryThumbs");
    thumbs.innerHTML = gallery.map((src, index) => `
      <button type="button" class="rf-gallery-thumb ${index === 0 ? "selected" : ""}" data-src="${esc(src)}" aria-label="Show photo ${index + 1} of ${esc(activeVehicle.name)}">
        ${photoTag(src, "")}
      </button>
    `).join("");
    thumbs.querySelectorAll(".rf-gallery-thumb").forEach(button => {
      button.addEventListener("click", () => {
        document.getElementById("vmImage").src = button.dataset.src;
        thumbs.querySelectorAll(".rf-gallery-thumb").forEach(thumb => thumb.classList.toggle("selected", thumb === button));
      });
    });
    document.getElementById("vmAc").textContent = activeVehicle.ac;
    document.getElementById("vmLuggage").textContent = activeVehicle.luggage;
    document.getElementById("vmName").textContent = activeVehicle.name;
    document.getElementById("vmTagline").textContent = activeVehicle.tagline;

    // Render Clickable Seater Variants
    const varBox = document.getElementById("vmVariants");
    varBox.innerHTML = activeVehicle.variants.map((v, i) => `
      <button type="button" class="rf-variant-btn ${i === 0 ? "selected" : ""}" data-val="${esc(v)}">${esc(v)}</button>
    `).join("");

    varBox.querySelectorAll(".rf-variant-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        varBox.querySelectorAll(".rf-variant-btn").forEach(b => b.classList.remove("selected"));
        btn.classList.add("selected");
        selectedVariant = btn.dataset.val;
      });
    });

    const colorBlock = document.getElementById("vmColorBlock");
    const colorBox = document.getElementById("vmColors");
    colorBlock.hidden = !activeVehicle.colors;
    colorBox.innerHTML = (activeVehicle.colors || []).map(color => `
      <button type="button" class="rf-variant-btn ${color === selectedColor ? "selected" : ""}" aria-pressed="${color === selectedColor}" data-color="${esc(color)}">${esc(color)}</button>
    `).join("");
    colorBox.querySelectorAll("button").forEach(button => {
      button.addEventListener("click", () => {
        selectedColor = button.dataset.color;
        colorBox.querySelectorAll("button").forEach(option => {
          const selected = option === button;
          option.classList.toggle("selected", selected);
          option.setAttribute("aria-pressed", String(selected));
        });
      });
    });

    // Render Features
    document.getElementById("vmFeatures").innerHTML = activeVehicle.features
      .map(f => `<li>${esc(f)}</li>`).join("");

    // Render Ideal For Tags
    document.getElementById("vmIdeal").innerHTML = activeVehicle.idealFor
      .map(t => `<span class="rf-ideal-tag">${esc(t)}</span>`).join("");

    overlay.querySelector(".rf-modal").scrollTop = 0;
    dialogFocus.open(overlay, closeBtn);
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  // 3. Submit Vehicle Booking to WhatsApp
  document.getElementById("rfQuickBookForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const msg =
      `*NEW VEHICLE BOOKING REQUEST*\n` +
      `*Royyal Tourist | Travel Desk*\n\n` +
      `Hello, I would like to enquire about booking a vehicle. Please confirm availability and share the final fare.\n\n` +
      `*TRIP DETAILS*\n` +
      `• Vehicle: ${activeVehicle.name}\n` +
      `• Seating option: ${selectedVariant}\n` +
      (selectedColor ? `• Preferred colour: ${selectedColor}\n` : "") +
      `• Route / destination: ${document.getElementById("vbRoute").value}\n` +
      `• Travel date: ${document.getElementById("vbDate").value}\n\n` +
      `*CUSTOMER DETAILS*\n` +
      `• Name: ${document.getElementById("vbName").value}\n` +
      `• Contact number: ${document.getElementById("vbPhone").value}\n\n` +
      `Thank you. Please contact me to discuss the booking.`;

    window.open(`https://wa.me/919999063307?text=${encodeURIComponent(msg)}`, "_blank");
  });

  // Close Modal
  function closeModal() {
    if (!overlay.classList.contains("open")) return;
    dialogFocus.close();
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  closeBtn.addEventListener("click", closeModal);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeModal();
  });

  const imageLightbox = document.getElementById("vmImageLightbox");
  const imageFull = document.getElementById("vmImageFull");
  function closeImageLightbox() {
    imageLightbox.classList.remove("open");
    imageLightbox.setAttribute("aria-hidden", "true");
  }
  document.getElementById("vmImageOpen").addEventListener("click", () => {
    imageFull.src = document.getElementById("vmImage").src;
    imageFull.alt = document.getElementById("vmImage").alt;
    imageLightbox.classList.add("open");
    imageLightbox.setAttribute("aria-hidden", "false");
  });
  document.getElementById("vmImageLightboxClose").addEventListener("click", closeImageLightbox);
  imageLightbox.addEventListener("click", event => {
    if (event.target === imageLightbox) closeImageLightbox();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && imageLightbox.classList.contains("open")) {
      closeImageLightbox();
      event.stopImmediatePropagation();
    }
  });

  // Category Tabs
  document.querySelectorAll("#rfTabs .rf-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll("#rfTabs .rf-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      renderFleet(tab.dataset.cat);
    });
  });

  // Default Date = Tomorrow
  document.getElementById("vbDate").value = localDate(1);

  renderFleet();
});

document.addEventListener("DOMContentLoaded", () => {
  const track = document.getElementById("rxReviewTrack");
  const starBtns = document.querySelectorAll("#rxStarBtns .rx-star");
  const fbForm = document.getElementById("rxFeedbackForm");
  const fbToast = document.getElementById("rxFbToast");

  let selectedRating = 5;

  // Repeat the cards once so the marquee can loop without a gap
  const motionOk = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function buildMarquee() {
    track.querySelectorAll("[data-clone]").forEach((clone) => clone.remove());
    if (!motionOk) return;
    const cards = [...track.children];
    for (let copy = 0; copy < 3; copy++) {
      cards.forEach((card) => {
        const clone = card.cloneNode(true);
        clone.dataset.clone = "";
        clone.setAttribute("aria-hidden", "true");
        track.append(clone);
      });
    }
    track.style.setProperty("--marquee-time", `${cards.length * 11}s`);
    track.classList.add("is-looping");
  }
  if (track) buildMarquee();

  // 1. Interactive Star Rating Picker
  starBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedRating = parseInt(btn.dataset.val, 10);
      starBtns.forEach((s) => {
        s.classList.toggle("active", parseInt(s.dataset.val, 10) <= selectedRating);
      });
    });
  });

  // 3. Feedback Form Submit -> Live Add to Reviews Marquee
  if (fbForm) {
    fbForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("fbName").value.trim();
      const city = document.getElementById("fbCity").value.trim();
      const trip = document.getElementById("fbTrip").value;
      const msg = document.getElementById("fbMessage").value.trim();

      const initials = name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);

      const safe = (value) => value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
      const starsHtml = "★".repeat(selectedRating) + "☆".repeat(5 - selectedRating);

      const newCard = document.createElement("article");
      newCard.className = "rx-review-card";
      newCard.innerHTML = `
        <div class="rx-rev-top">
          <div class="rx-stars">${starsHtml}</div>
          <span class="rx-trip-tag">${safe(trip)}</span>
        </div>
        <p class="rx-rev-text">"${safe(msg)}"</p>
        <div class="rx-rev-author">
          <div class="rx-avatar">${safe(initials || "RT")}</div>
          <div>
            <strong>${safe(name)}</strong>
            <small>${safe(city)} • Just Now</small>
          </div>
        </div>
      `;

      // Add the new review to the live marquee
      if (track) {
        track.prepend(newCard);
        buildMarquee();
      }

      fbForm.reset();
      fbToast.classList.add("show");
      setTimeout(() => fbToast.classList.remove("show"), 4500);
    });
  }
});

// Make browser Back behave like page navigation for this single-page site.
document.addEventListener("DOMContentLoaded", () => {
  const backGuardKey = "__royyalBackGuard";
  const modalStateKey = "__royyalModal";
  let modalHistoryOpen = false;
  let ignoreNextPopstate = false;
  let backGuardConsumed = false;

  const cameFromThisSite = (() => {
    if (!document.referrer) return false;
    try {
      return new URL(document.referrer).origin === window.location.origin;
    } catch {
      return false;
    }
  })();

  if (!cameFromThisSite && !history.state?.[backGuardKey]) {
    history.pushState({ ...(history.state || {}), [backGuardKey]: true }, "", location.href);
  }

  const goToHome = () => {
    const homeUrl = `${location.pathname}${location.search}#home`;
    history.replaceState(history.state, "", homeUrl);
    document.getElementById("home")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const closeOpenModal = () => {
    const closeButton = document.querySelector("#rtDetailOverlay.open #rtCloseDetail, #rfModalOverlay.open #rfModalClose");
    if (closeButton) closeButton.click();
  };

  const closeModalAndRemoveHistory = () => {
    if (!modalHistoryOpen) return;
    modalHistoryOpen = false;
    ignoreNextPopstate = true;
    history.back();
  };

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const closeControl = target.closest("#rtCloseDetail, #rfModalClose");
    const clickedBackdrop = target.id === "rtDetailOverlay" || target.id === "rfModalOverlay";
    if (modalHistoryOpen && (closeControl || clickedBackdrop)) {
      closeModalAndRemoveHistory();
      return;
    }

    if (target.closest(".rt-poster-card, .rt-card, .rf-card")) {
      history.pushState({ ...(history.state || {}), [modalStateKey]: true }, "", location.href);
      modalHistoryOpen = true;
    }
  }, true);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modalHistoryOpen) closeOpenModal();
  });

  window.addEventListener("popstate", (event) => {
    if (ignoreNextPopstate) {
      ignoreNextPopstate = false;
      return;
    }

    if (modalHistoryOpen) {
      modalHistoryOpen = false;
      closeOpenModal();
      return;
    }

    if (event.state?.[backGuardKey]) {
      goToHome();
      if (!backGuardConsumed) {
        backGuardConsumed = true;
        history.back();
      }
      return;
    }

    if (!event.state && !backGuardConsumed && (!location.hash || location.hash === "#home")) {
      backGuardConsumed = true;
      goToHome();
    }
  });
});
