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

const additionalTourPackages = [
  {
    id: "corporate-tours", icon: "💼", category: "corporate",
    title: "Corporate Tours", duration: "Customizable Tour",
    cover: "assets/tour-banners/corporate-udaipur.webp",
    photos: [
      "assets/tour-banners/corporate-udaipur.webp",
      "assets/tour-banners/corporate-himalaya.webp",
      "assets/tour-banners/corporate-agra.webp",
      "assets/tour-banners/corporate-jaipur.webp",
    ],
    highlights: "Choose from North India destinations for your corporate group",
    route: ["North India"],
    itinerary: ["Choose destinations and confirm group travel requirements", "Arrange sightseeing, transport and stay for the group", "Plan the return journey"]
  },
  {
    id: "honeymoon-shimla-manali", icon: "💞", category: "hills",
    title: "Honeymoon Special Shimla Manali Tour",
    duration: "6 Days / 5 Nights",
    cover: "assets/tour-banners/shimla-honeymoon.webp",
    photos: ["assets/tour-banners/shimla-honeymoon.webp"],
    highlights: "Romantic hill stays • Shimla • Kullu • Manali • Solang Valley",
    highlightList: ["Chandigarh Rock Garden", "Mall Road Stroll", "Shimla Church", "Scandal Point", "The Ridge, Shimla", "Pandoh Dam", "Scenic Kullu Valley", "Kullu Shawl Factory", "Manali Hill Station", "Rohtang Road Snow Point", "Hidimba Mandir", "Tibetan Buddhist Monastery", "Shopping in Manali", "Bonfire & Folk Dance", "Atal Tunnel Drive", "Solang Valley", "Ropeway Ride"],
    highlightNote: "Sightseeing depends on weather, local permissions and availability. Snow points and activities are seasonal.",
    route: ["Delhi", "Chandigarh", "Shimla", "Kullu", "Manali", "Delhi"],
    itinerary: [
      "Delhi to Shimla via Chandigarh and Rock Garden",
      "Shimla sightseeing — Ridge, Church, Scandal Point and Mall Road",
      "Shimla to Manali via Pandoh Dam and Kullu Valley",
      "Manali local — Hidimba Temple, monastery and shopping",
      "Solang Valley and Atal Tunnel, subject to local conditions",
      "Return from Manali to Delhi"
    ]
  },
  {
    id: "delhi-chandigarh-amritsar-kashmir", icon: "🏔️", category: "hills",
    title: "Delhi, Chandigarh, Amritsar & Kashmir Tour",
    duration: "Customizable Tour",
    cover: "assets/destinations/kashmir-tour.jpg",
    video: "assets/media/kashmir.mp4",
    photos: ["assets/destinations/kashmir-tour.jpg", "assets/destinations/kashmir-view.jpg"],
    highlights: "Chandigarh • Golden Temple • Srinagar • Gulmarg • Pahalgam",
    highlightList: ["Chandigarh Rock Garden", "Sukhna Lake", "Golden Temple, Amritsar", "Srinagar Dal Lake", "Shikara Ride", "Gulmarg", "Pahalgam", "Mughal Gardens"],
    highlightNote: "Suggested stops depend on weather, road access and local availability.",
    route: ["Delhi", "Chandigarh", "Amritsar", "Srinagar", "Gulmarg", "Pahalgam", "Delhi"],
    itinerary: [
      "Delhi to Chandigarh — Rock Garden and Sukhna Lake",
      "Chandigarh to Amritsar — Golden Temple visit",
      "Travel from Amritsar to Srinagar",
      "Srinagar sightseeing — Dal Lake and Mughal Gardens",
      "Gulmarg day trip, subject to conditions",
      "Pahalgam sightseeing",
      "Return to Delhi with travel stops arranged as needed"
    ]
  }
];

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
  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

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
  const revealTargets = [
    ".rt-top-bar", ".rt-poster-card", ".rt-bottom-hud", ".rf-header", ".rf-card",
    ".rx-head", ".rx-review-card", ".rx-feedback-box", ".rx-fcol", ".rx-footer-bottom"
  ].join(",");

  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(revealTargets).forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });

  const observeRevealElements = (root) => {
    const elements = [];
    if (root instanceof Element && root.matches(revealTargets)) elements.push(root);
    if (root.querySelectorAll) elements.push(...root.querySelectorAll(revealTargets));

    elements.forEach((element, index) => {
      if (element.classList.contains("scroll-reveal")) return;
      element.classList.add("scroll-reveal");
      element.style.setProperty("--reveal-delay", `${Math.min(index % 5, 4) * 70}ms`);
      observer.observe(element);
    });
  };

  observeRevealElements(document);

  const dynamicContentObserver = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) observeRevealElements(node);
      });
    });
  });
  dynamicContentObserver.observe(document.body, { childList: true, subtree: true });

});
document.addEventListener("DOMContentLoaded", () => {
  const slider = document.getElementById("fkSlider");
  const track = document.getElementById("fkTrack");
  const jaipurSlide = track?.querySelector('source[data-src="assets/media/jaipur.mp4"]')?.closest(".fk-slide");
  if (jaipurSlide) track.prepend(jaipurSlide);
  const slides = document.querySelectorAll(".fk-slide");
  const prevBtn = document.getElementById("fkPrev");
  const nextBtn = document.getElementById("fkNext");
  const dotsContainer = document.getElementById("fkDots");

  if (!slides.length) return;

  let currentIndex = 0;
  const AUTO_PLAY_MS = 15000; // Give each slide a 15-second window
  let autoPlayInterval = null;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const useHeroVideo = !prefersReducedMotion;

  // 1. Create Pagination Dots Automatically
  slides.forEach((_, idx) => {
    const dot = document.createElement("button");
    dot.className = "fk-dot" + (idx === 0 ? " active" : "");
    dot.setAttribute("aria-label", `Go to slide ${idx + 1}`);
    dot.addEventListener("click", () => {
      goToSlide(idx);
      resetTimer();
    });
    dotsContainer.appendChild(dot);
  });

  const dots = document.querySelectorAll(".fk-dot");

  slides.forEach((slide) => {
    const video = slide.querySelector(".fk-video");
    if (!video) return;
    const clipSeconds = Number(video.dataset.clipSeconds);
    if (!clipSeconds) return;

    video.addEventListener("timeupdate", () => {
      if (video.currentTime < clipSeconds) return;
      video.pause();
      video.currentTime = clipSeconds;
    });
  });

  // 2. Slide Horizontal Track & Play Only Active Video
  function goToSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    slides.forEach((slide, i) => {
      const video = slide.querySelector(".fk-video");
      const isActive = i === currentIndex;
      slide.classList.toggle("active", isActive);

      if (video) {
        if (isActive && useHeroVideo) {
          const source = video.querySelector("source[data-src]");
          if (source && !source.getAttribute("src")) {
            source.setAttribute("src", source.dataset.src);
            video.load();
          }
          if (document.visibilityState === "visible") {
            video.play().catch(() => {});
          }
        } else {
          video.pause();
          const source = video.querySelector("source[src]");
          if (source) {
            source.removeAttribute("src");
            video.load();
          }
        }
      }
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
    });
  }

  // 3. Auto-Play Controls (Pauses on Hover like Flipkart)
  function startTimer() {
    clearInterval(autoPlayInterval);
    if (prefersReducedMotion || document.visibilityState !== "visible") return;
    autoPlayInterval = setInterval(() => {
      goToSlide(currentIndex + 1);
    }, AUTO_PLAY_MS);
  }

  function resetTimer() {
    clearInterval(autoPlayInterval);
    startTimer();
  }

  slider.addEventListener("mouseenter", () => clearInterval(autoPlayInterval));
  slider.addEventListener("mouseleave", () => resetTimer());

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      clearInterval(autoPlayInterval);
      slides.forEach((slide) => slide.querySelector(".fk-video")?.pause());
      return;
    }
    const activeVideo = slides[currentIndex]?.querySelector(".fk-video");
    if (useHeroVideo) activeVideo?.play().catch(() => {});
    startTimer();
  });

  // 4. Arrow Button Clicks
  prevBtn.addEventListener("click", () => {
    goToSlide(currentIndex - 1);
    resetTimer();
  });

  nextBtn.addEventListener("click", () => {
    goToSlide(currentIndex + 1);
    resetTimer();
  });

  // 5. Mobile Touch Swipe Support
  let startX = 0;
  slider.addEventListener("touchstart", (e) => {
    startX = e.changedTouches[0].screenX;
    clearInterval(autoPlayInterval);
  }, { passive: true });

  slider.addEventListener("touchend", (e) => {
    const diff = e.changedTouches[0].screenX - startX;
    if (Math.abs(diff) > 45) {
      goToSlide(diff < 0 ? currentIndex + 1 : currentIndex - 1);
    }
    resetTimer();
  }, { passive: true });

  // Initialize
  goToSlide(0);
  startTimer();
});

document.addEventListener("DOMContentLoaded", () => {
  // Royyal Tourist Complete Fleet (From Your Posters)
  const royyalFleets = [
    { id: "dzire", name: "Maruti Swift Dzire", seats: "4+1 Seater", img: "assets/vehicles/gallery/dzire-tour-s/dzire-front-blue-banner.jpg" },
    { id: "etios", name: "Toyota Etios", seats: "4+1 Seater", img: "assets/vehicles/gallery/toyota-etios/front-hills.webp" },
    { id: "aura", name: "Hyundai Aura", seats: "4+1 Seater", img: "assets/vehicles/gallery/hyundai-aura/front-hills.webp" },
    { id: "ertiga", name: "Maruti Ertiga", seats: "6+1 Seater", img: "assets/vehicles/gallery/ertiga-6plus1-new/front.webp" },
    { id: "crysta", name: "Toyota Innova Crysta", seats: "6+1 & 7+1 Seater", img: "assets/vehicles/gallery/innova-crysta-webp/front-hills.webp" },
    { id: "hycross", name: "Toyota Innova Hycross", seats: "6+1 Seater", img: "assets/vehicles/gallery/innova-hycross/front.webp" },
    { id: "urbania", name: "Force Urbania", seats: "10+1 / 12+1 / 16+1 Seater", img: "assets/vehicles/gallery/force-urbania/front-hills.webp" },
    { id: "traveller", name: "Tempo Traveller", seats: "10 / 12 / 15 / 16 / 17 / 20 Seater", img: "assets/vehicles/gallery/tempo-traveller/front-hills.webp" },
    { id: "minibus", name: "Mini Luxury Bus", seats: "18 / 21 / 27 Seater", img: "assets/vehicles/gallery/mini-luxury-bus/front-hills.webp" },
    { id: "coach", name: "Large Luxury Coach", seats: "41 / 45 / 49 Seater", img: "assets/vehicles/gallery/large-luxury-coach/front-hills.webp" },
    { id: "volvo", name: "Volvo Luxury Coach", seats: "41 / 45 Seater", img: "assets/vehicles/gallery/volvo-luxury-coach/front-hills.webp" }
  ];

  // Royyal Tourist Packages Data (Extracted from Your 10 Posters)
  const packagesData = [
    ...additionalTourPackages,
    {
      id: "mathura-agra",
      title: "Mathura - Vrindavan - Gokul - Barsana & Agra",
      category: "spiritual",
      duration: "3 Days / 2 Nights",
      cover: "assets/tour-banners/mathura-tour.jpg",
      video: "https://assets.mixkit.co/videos/preview/mixkit-taj-mahal-in-india-43020-large.mp4",
      photos: [
        "assets/tour-banners/mathura-tour.jpg"
      ],
      route: ["New Delhi", "Mathura", "Vrindavan", "Gokul", "Barsana", "Agra", "New Delhi"],
      itinerary: [
        "Delhi to Mathura (Shri Krishna Janmabhoomi) & Gokul Darshan",
        "Vrindavan (Banke Bihari, Prem Mandir) & Barsana (Radha Rani Temple)",
        "Agra (Taj Mahal, Agra Fort) & Evening Return to Delhi"
      ]
    },
    {
      id: "golden-triangle",
      title: "Golden Triangle: Delhi - Agra - Jaipur",
      category: "heritage",
      duration: "5 Days / 4 Nights",
      cover: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=80",
      video: "https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-palace-in-india-43018-large.mp4",
      photos: [
        "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=80"
      ],
      route: ["Delhi", "Mathura-Vrindavan", "Agra", "Jaipur", "Delhi"],
      itinerary: [
        "Delhi Sightseeing: India Gate, Qutub Minar, Lotus Temple, Red Fort",
        "Delhi to Agra via Mathura-Vrindavan Darshan",
        "Agra: Taj Mahal Sunrise, Agra Fort & Mehtab Bagh -> Drive to Jaipur",
        "Jaipur: Amber Fort, Hawa Mahal, City Palace & Jantar Mantar",
        "Jaipur Local Market & Return Drop to New Delhi"
      ]
    },
    {
      id: "amritsar-vaishnodevi",
      title: "Amritsar, Vaishno Devi & Shivkhodi Trip",
      category: "spiritual",
      duration: "5 Days / 4 Nights",
      cover: "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=900&q=80",
      video: "https://assets.mixkit.co/videos/preview/mixkit-snowy-mountains-under-a-blue-sky-42882-large.mp4",
      photos: [
        "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1588096344356-9b497caeeb64?auto=format&fit=crop&w=900&q=80"
      ],
      route: ["New Delhi", "Amritsar", "Katra (Vaishno Devi)", "Shivkhodi", "New Delhi"],
      itinerary: [
        "Delhi to Amritsar — Golden Temple & Wagah Border Evening",
        "Amritsar to Katra Base Camp Stay",
        "Maa Vaishno Devi Bhawan Darshan & Overnight Katra",
        "Shivkhodi Holy Cave Darshan & Local Sightseeing",
        "Katra to New Delhi Comfortable Return"
      ]
    },
    {
      id: "shimla-manali",
      title: "Shimla - Kufri - Kullu - Manali Tour",
      category: "hills",
      duration: "6 Days / 5 Nights",
      cover: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80",
      video: "https://assets.mixkit.co/videos/preview/mixkit-snowy-mountains-under-a-blue-sky-42882-large.mp4",
      photos: [
        "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=900&q=80"
      ],
      route: ["Delhi", "Chandigarh", "Shimla", "Kufri", "Kullu", "Manali", "Delhi"],
      itinerary: [
        "Delhi to Shimla via Chandigarh — Mall Road & Ridge",
        "Shimla & Kufri Snow Point Sightseeing",
        "Shimla to Manali via Kullu Valley & Shawl Factory",
        "Manali Local: Hadimba Temple, Vashisht & Mall Road",
        "Solang Valley / Atal Tunnel Snow Adventure",
        "Manali to New Delhi Return Drop"
      ]
    },
    {
      id: "uttarakhand-nainital",
      title: "Jim Corbett, Nainital & Kainchi Dham",
      category: "hills",
      duration: "4 Days / 3 Nights",
      cover: "https://images.unsplash.com/photo-1610715936287-6c2ad208cdbf?auto=format&fit=crop&w=900&q=80",
      video: "https://assets.mixkit.co/videos/preview/mixkit-waterfall-in-forest-2213-large.mp4",
      photos: [
        "https://images.unsplash.com/photo-1610715936287-6c2ad208cdbf?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=900&q=80"
      ],
      route: ["Delhi", "Jim Corbett", "Nainital", "Bhimtal", "Bhowali", "Kainchi Dham", "Delhi"],
      itinerary: [
        "Delhi to Jim Corbett — Jungle Safari & Resort Stay",
        "Jim Corbett to Nainital — Naini Lake Boating & Mall Road",
        "Bhimtal, Bhowali & Neem Karoli Baba (Kainchi Dham) Darshan",
        "Nainital Morning View & Return to New Delhi"
      ]
    },
    {
      id: "char-dham",
      title: "Sacred Char Dham Yatra",
      category: "spiritual",
      duration: "12 Days / 11 Nights",
      cover: "https://images.unsplash.com/photo-1612438214708-f428a707dd4e?auto=format&fit=crop&w=900&q=80",
      video: "https://assets.mixkit.co/videos/preview/mixkit-snowy-mountains-under-a-blue-sky-42882-large.mp4",
      photos: [
        "https://images.unsplash.com/photo-1612438214708-f428a707dd4e?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80"
      ],
      route: ["New Delhi", "Haridwar", "Yamunotri", "Gangotri", "Kedarnath", "Badrinath", "New Delhi"],
      itinerary: [
        "Day 1-3: Delhi -> Haridwar -> Barkot -> Yamunotri Dham Darshan",
        "Day 4-5: Uttarkashi -> Gangotri Dham Darshan",
        "Day 6-8: Guptkashi -> Kedarnath Dham Trek / Helicopter",
        "Day 9-10: Pipalkoti -> Badrinath Dham & Mana Village",
        "Day 11-12: Rudraprayag -> Rishikesh -> New Delhi Drop"
      ]
    },
    {
      id: "mussoorie-rishikesh",
      title: "Himalayan Adventure: Mussoorie - Kanatal - Rishikesh",
      category: "hills",
      duration: "8 Days / 7 Nights",
      cover: "https://images.unsplash.com/photo-1596021688656-35fdc9ed0274?auto=format&fit=crop&w=900&q=80",
      video: "https://assets.mixkit.co/videos/preview/mixkit-waterfall-in-forest-2213-large.mp4",
      photos: [
        "https://images.unsplash.com/photo-1596021688656-35fdc9ed0274?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=900&q=80"
      ],
      route: ["Delhi", "Sahastradhara", "Mussoorie", "Dhanaulti", "Kanatal", "Rishikesh", "Haridwar", "Delhi"],
      itinerary: [
        "Delhi to Mussoorie (via Sahastradhara Waterfalls & Caves)",
        "Mussoorie Local: Mall Road, Kempty Falls & Gun Hill",
        "Mussoorie to Kanatal via Dhanaulti Eco Park",
        "Kanatal Stay — Himalayan Views & Campfire",
        "Kanatal to Rishikesh — Evening Ganga Aarti",
        "Rishikesh Local: River Rafting, Laxman Jhula & Yoga",
        "Rishikesh to Haridwar (Har Ki Pauri Aarti, Mansa Devi)",
        "Haridwar to New Delhi Drop"
      ]
    }
  ];

  const cardsGrid = document.getElementById("rtCardsGrid");
  const overlay = document.getElementById("rtDetailOverlay");
  const closeBtn = document.getElementById("rtCloseDetail");
  let activePackage = null;
  let selectedFleet = royyalFleets[2]; // Default: Innova Crysta

  // 1. Render Destination Cards
  function renderCards(filter = "all") {
    const list = filter === "all" ? packagesData : packagesData.filter(p => p.category === filter);
    cardsGrid.innerHTML = list.map(pkg => `
      <article class="rt-card" data-id="${pkg.id}">
        <div class="rt-card-img">
          <img src="${pkg.cover}" alt="${pkg.title}" loading="lazy" />
          <span class="rt-card-cat">${pkg.category.toUpperCase()}</span>
          <span class="rt-card-days">${pkg.duration}</span>
        </div>
        <div class="rt-card-body">
          <h3>${pkg.title}</h3>
          <p class="rt-card-route">📍 ${pkg.route.join(" → ")}</p>
          <div class="rt-card-fleets">🚘 9 vehicle options • Cars, vans & buses</div>
          <div class="rt-card-footer">
            <span class="rt-tap-hint">Tap to view video & edit trip</span>
            <button type="button" class="rt-open-btn">Customize →</button>
          </div>
        </div>
      </article>
    `).join("");

    document.querySelectorAll(".rt-card").forEach(card => {
      card.addEventListener("click", () => openDetail(card.dataset.id));
    });
  }

  // 2. Open Expandable Detail & Customizer Section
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
        photos: [cover, ...basePackage.photos.filter((photo) => photo !== cover)],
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
    document.getElementById("bkDuration").value = activePackage.duration;

    // Render Media Viewer (Video + Photos)
    renderMedia(activePackage);

    const creditElement = document.getElementById("corporateBannerCredit");
    creditElement.replaceChildren();
    creditElement.hidden = basePackage.id !== "corporate-tours";
    if (!creditElement.hidden) {
      const credit = window.corporateBannerCredits[destinationSelect.value];
      const source = document.createElement("a");
      source.href = credit.source;
      source.target = "_blank";
      source.rel = "noopener noreferrer";
      source.textContent = credit.title.replaceAll("_", " ");
      creditElement.append("Photo: ", source, ` · ${credit.author || "Wikimedia contributor"} · `);
      if (credit.licenseUrl) {
        const license = document.createElement("a");
        license.href = credit.licenseUrl;
        license.target = "_blank";
        license.rel = "noopener noreferrer";
        license.textContent = credit.license;
        creditElement.append(license);
      } else {
        creditElement.append(credit.license);
      }
    }

    // Render Route Pills
    document.getElementById("detRouteFlow").innerHTML = activePackage.route
      .map((stop, i) => `<span class="rt-route-pill">${stop}</span>${i < activePackage.route.length - 1 ? '<span class="rt-route-arrow">→</span>' : ''}`)
      .join("");

    // Render Editable Day-by-Day Itinerary
    renderTourHighlights(activePackage);
    renderItinerary([...activePackage.itinerary]);

    // Render Fleet Selector
    renderFleets();

    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function renderMedia(pkg) {
    const main = document.getElementById("detMediaMain");
    const thumbs = document.getElementById("detMediaThumbs");

    const showVideo = () => {
      main.innerHTML = `<video src="${pkg.video}" muted loop controls playsinline preload="none" poster="${pkg.cover}"></video>`;
    };
    const showPhoto = (src) => {
      main.innerHTML = `<img src="${src}" alt="${pkg.title}" />`;
    };

    if (!pkg.video) {
      showPhoto(pkg.cover);
      thumbs.innerHTML = "";
      return;
    }
    showVideo();

    thumbs.innerHTML = `
      <div class="rt-mthumb active" data-type="video">
        <img src="${pkg.cover}" alt="Video preview" />
        <span class="play-tag">▶ Video</span>
      </div>
      ${pkg.photos.map((src, i) => `
        <div class="rt-mthumb" data-type="photo" data-src="${src}">
          <img src="${src}" alt="Photo ${i + 1}" />
        </div>
      `).join("")}
    `;

    thumbs.querySelectorAll(".rt-mthumb").forEach(t => {
      t.addEventListener("click", () => {
        thumbs.querySelectorAll(".rt-mthumb").forEach(x => x.classList.remove("active"));
        t.classList.add("active");
        if (t.dataset.type === "video") showVideo();
        else showPhoto(t.dataset.src);
      });
    });
  }

  // 3. Editable Day-by-Day Itinerary
  function renderItinerary(days) {
    const container = document.getElementById("detItineraryList");
    container.innerHTML = days.map((text, idx) => `
      <div class="rt-day-item">
        <span class="rt-day-badge">Day ${idx + 1}</span>
        <input type="text" class="rt-day-input" value="${text}" />
        <button type="button" class="rt-day-del" title="Remove Day">✕</button>
      </div>
    `).join("");

    container.querySelectorAll(".rt-day-del").forEach(btn => {
      btn.addEventListener("click", () => {
        btn.parentElement.remove();
        renumberDays();
      });
    });
  }

  function renumberDays() {
    document.querySelectorAll("#detItineraryList .rt-day-badge").forEach((b, i) => {
      b.textContent = `Day ${i + 1}`;
    });
  }

  document.getElementById("addCustomStopBtn").addEventListener("click", () => {
    const container = document.getElementById("detItineraryList");
    const count = container.children.length + 1;
    const div = document.createElement("div");
    div.className = "rt-day-item";
    div.innerHTML = `
      <span class="rt-day-badge">Day ${count}</span>
      <input type="text" class="rt-day-input" placeholder="Enter custom stop or stay..." />
      <button type="button" class="rt-day-del" title="Remove Day">✕</button>
    `;
    div.querySelector(".rt-day-del").addEventListener("click", () => {
      div.remove();
      renumberDays();
    });
    container.appendChild(div);
    div.querySelector("input").focus();
  });

  // 4. Fleet Selection
  function renderFleets() {
    const grid = document.getElementById("detFleetGrid");
    grid.innerHTML = royyalFleets.map(f => `
      <button type="button" class="rt-fleet-card ${f.id === selectedFleet.id ? "selected" : ""}" data-fid="${f.id}">
        <img src="${f.img}" alt="" loading="lazy" />
        <span class="rt-fleet-copy"><span class="rt-fleet-name">${f.name}</span>
        <span class="rt-fleet-seats">${f.seats}</span></span>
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

  // 5. Submit Customized Booking Directly to Royyal Tourist WhatsApp
  document.getElementById("rtBookingForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const customDays = Array.from(document.querySelectorAll("#detItineraryList .rt-day-input"))
      .map((inp, i) => `Day ${i + 1}: ${inp.value.trim()}`)
      .filter(Boolean)
      .join("\n");

    const msg =
      `*NEW TOUR BOOKING REQUEST*\n` +
      `*Royyal Tourist | Travel Desk*\n\n` +
      `Hello, I would like to enquire about booking this tour. Please confirm availability and share the final quotation.\n\n` +
      `*TOUR DETAILS*\n` +
      `• Package: ${activePackage.title}\n` +
      `• Duration: ${document.getElementById("bkDuration").value}\n` +
      `• Travel date: ${document.getElementById("bkDate").value}\n` +
      `• Travellers: ${document.getElementById("bkPersons").value}\n` +
      `• Vehicle: ${selectedFleet.name} (${selectedFleet.seats})\n` +
      `• Stay preference: ${document.getElementById("bkStayType").value}\n` +
      `• Pickup location: ${document.getElementById("bkPickup").value}\n\n` +
      `*CUSTOMER DETAILS*\n` +
      `• Name: ${document.getElementById("bkName").value}\n` +
      `• Contact number: ${document.getElementById("bkPhone").value}\n` +
      `• Additional requests: ${document.getElementById("bkNotes").value.trim() || "None"}\n\n` +
      `*PREFERRED ITINERARY*\n${customDays || "No day-wise plan provided"}\n\n` +
      `Thank you. Please contact me to discuss the booking.`;

    // Opens WhatsApp directly to Royyal Tourist (9999063307)
    window.open(`https://wa.me/919999063307?text=${encodeURIComponent(msg)}`, "_blank");
  });

  // Close Detail Overlay
  function closeDetail() {
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    const vid = document.querySelector("#detMediaMain video");
    if (vid) vid.pause();
  }

  closeBtn.addEventListener("click", closeDetail);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeDetail();
  });

  // Category Filters
  document.querySelectorAll("#rtFilterBar .rt-filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#rtFilterBar .rt-filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderCards(btn.dataset.cat);
    });
  });

  // Default Date = Tomorrow
  document.getElementById("bkDate").value = new Date(Date.now() + 86400000).toISOString().split("T")[0];

  renderCards();
});

document.addEventListener("DOMContentLoaded", () => {
  const royyalFleets = [
    { id: "dzire", name: "Maruti Swift Dzire", seats: "4+1 Seater", img: "assets/vehicles/gallery/dzire-tour-s/dzire-front-blue-banner.jpg" },
    { id: "etios", name: "Toyota Etios", seats: "4+1 Seater", img: "assets/vehicles/gallery/toyota-etios/front-hills.webp" },
    { id: "aura", name: "Hyundai Aura", seats: "4+1 Seater", img: "assets/vehicles/gallery/hyundai-aura/front-hills.webp" },
    { id: "ertiga", name: "Maruti Ertiga", seats: "6+1 Seater", img: "assets/vehicles/gallery/ertiga-6plus1-new/front.webp" },
    { id: "crysta", name: "Toyota Innova Crysta", seats: "6+1 & 7+1 Seater", img: "assets/vehicles/gallery/innova-crysta-webp/front-hills.webp" },
    { id: "hycross", name: "Toyota Innova Hycross", seats: "6+1 Seater", img: "assets/vehicles/gallery/innova-hycross/front.webp" },
    { id: "urbania", name: "Force Urbania", seats: "10+1 / 12+1 / 16+1 Seater", img: "assets/vehicles/gallery/force-urbania/front-hills.webp" },
    { id: "traveller", name: "Tempo Traveller", seats: "10 / 12 / 15 / 16 / 17 / 20 Seater", img: "assets/vehicles/gallery/tempo-traveller/front-hills.webp" },
    { id: "minibus", name: "Mini Luxury Bus", seats: "18 / 21 / 27 Seater", img: "assets/vehicles/gallery/mini-luxury-bus/front-hills.webp" },
    { id: "coach", name: "Large Luxury Coach", seats: "41 / 45 / 49 Seater", img: "assets/vehicles/gallery/large-luxury-coach/front-hills.webp" },
    { id: "volvo", name: "Volvo Luxury Coach", seats: "41 / 45 Seater", img: "assets/vehicles/gallery/volvo-luxury-coach/front-hills.webp" }
  ];

  const packagesData = [
    ...additionalTourPackages,
    {
      id: "mathura-agra", icon: "🛕", category: "spiritual",
      title: "Mathura, Vrindavan & Agra",
      duration: "3 Days / 2 Nights",
      cover: "assets/tour-banners/mathura-tour.jpg",
      video: "https://assets.mixkit.co/videos/preview/mixkit-taj-mahal-in-india-43020-large.mp4",
      photos: [
        "assets/tour-banners/mathura-tour.jpg",
        "assets/tour-banners/mathura-tour.jpg"
      ],
      highlights: "Krishna Janmabhoomi • Gokul • Barsana • Taj Mahal",
      route: ["Delhi", "Mathura", "Vrindavan", "Gokul", "Barsana", "Agra", "Delhi"],
      itinerary: [
        "Delhi to Mathura (Krishna Janmabhoomi) & Gokul Darshan",
        "Vrindavan (Banke Bihari, Prem Mandir) & Barsana (Radha Rani)",
        "Agra (Taj Mahal, Agra Fort) & Return to New Delhi"
      ]
    },
    {
      id: "golden-triangle", icon: "🏰", category: "heritage",
      title: "Golden Triangle: Delhi, Agra & Jaipur",
      duration: "5 Days / 4 Nights",
      cover: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1400&q=80",
      video: "https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-palace-in-india-43018-large.mp4",
      photos: [
        "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=80"
      ],
      highlights: "Three iconic cities • Braj darshan • Forts and royal heritage",
      route: ["Delhi", "Mathura", "Vrindavan", "Agra", "Jaipur", "Delhi"],
      itinerary: [
        "Delhi Sightseeing: India Gate, Qutub Minar, Lotus Temple, Red Fort",
        "Delhi to Agra via Mathura-Vrindavan Darshan",
        "Agra: Taj Mahal, Agra Fort, Mehtab Bagh -> Drive to Jaipur",
        "Jaipur: Amber Fort, Hawa Mahal, City Palace & Jantar Mantar",
        "Jaipur Shopping & Return to New Delhi"
      ]
    },
    {
      id: "amritsar-vaishnodevi", icon: "🙏", category: "spiritual",
      title: "Amritsar & Vaishno Devi",
      duration: "5 Days / 4 Nights",
      cover: "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=1400&q=80",
      video: "https://assets.mixkit.co/videos/preview/mixkit-snowy-mountains-under-a-blue-sky-42882-large.mp4",
      photos: [
        "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=900&q=80"
      ],
      highlights: "Golden Temple • Vaishno Devi • Shivkhodi",
      route: ["Delhi", "Amritsar", "Katra", "Vaishno Devi", "Shivkhodi", "Delhi"],
      itinerary: [
        "Delhi to Amritsar — Golden Temple & Wagah Border",
        "Amritsar to Katra Base Camp Stay",
        "Maa Vaishno Devi Bhawan Darshan",
        "Shivkhodi Holy Cave Darshan",
        "Katra to New Delhi Comfortable Return"
      ]
    },
    {
      id: "shimla-manali", icon: "❄️", category: "hills",
      title: "Shimla Kullu Manali",
      duration: "6 Days / 5 Nights",
      cover: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1400&q=80",
      video: "https://assets.mixkit.co/videos/preview/mixkit-snowy-mountains-under-a-blue-sky-42882-large.mp4",
      photos: [
        "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80"
      ],
      highlights: "Scenic Himalayan drive • Kufri • Solang Valley • Atal Tunnel",
      route: ["Delhi", "Chandigarh", "Shimla", "Kufri", "Kullu", "Manali", "Delhi"],
      itinerary: [
        "Delhi to Shimla via Chandigarh — Mall Road",
        "Shimla & Kufri Snow Point",
        "Shimla to Manali via Kullu Valley",
        "Manali Local: Hadimba Temple & Mall Road",
        "Solang Valley / Atal Tunnel Adventure",
        "Manali to New Delhi Return"
      ]
    },
    {
      id: "uttarakhand-nainital", icon: "🐅", category: "hills",
      title: "Corbett, Nainital & Kainchi Dham",
      duration: "4 Days / 3 Nights",
      cover: "https://images.unsplash.com/photo-1610715936287-6c2ad208cdbf?auto=format&fit=crop&w=1400&q=80",
      video: "https://assets.mixkit.co/videos/preview/mixkit-waterfall-in-forest-2213-large.mp4",
      photos: [
        "https://images.unsplash.com/photo-1610715936287-6c2ad208cdbf?auto=format&fit=crop&w=900&q=80"
      ],
      highlights: "Jim Corbett • Nainital Lake • Bhimtal • Kainchi Dham",
      route: ["Delhi", "Jim Corbett", "Nainital", "Bhimtal", "Bhowali", "Kainchi Dham", "Delhi"],
      itinerary: [
        "Delhi to Jim Corbett Jungle Safari & Resort Stay",
        "Jim Corbett to Nainital — Naini Lake & Mall Road",
        "Bhimtal, Bhowali & Neem Karoli Baba (Kainchi Dham)",
        "Nainital to New Delhi Return"
      ]
    },
    {
      id: "char-dham", icon: "🏔️", category: "spiritual",
      title: "Char Dham Yatra",
      duration: "12 Days / 11 Nights",
      cover: "https://images.unsplash.com/photo-1612438214708-f428a707dd4e?auto=format&fit=crop&w=1400&q=80",
      video: "https://assets.mixkit.co/videos/preview/mixkit-snowy-mountains-under-a-blue-sky-42882-large.mp4",
      photos: ["https://images.unsplash.com/photo-1612438214708-f428a707dd4e?auto=format&fit=crop&w=900&q=80"],
      highlights: "Yamunotri • Gangotri • Kedarnath • Badrinath",
      route: ["New Delhi", "Haridwar", "Yamunotri", "Gangotri", "Kedarnath", "Badrinath", "New Delhi"],
      itinerary: [
        "Day 1: Delhi to Haridwar; evening Ganga Aarti",
        "Day 2: Haridwar to Barkot via Mussoorie",
        "Day 3: Yamunotri darshan; return to Barkot",
        "Day 4: Barkot to Uttarkashi",
        "Day 5: Gangotri darshan; return to Uttarkashi",
        "Day 6: Uttarkashi to Guptkashi",
        "Day 7: Kedarnath trek and darshan",
        "Day 8: Kedarnath to Guptkashi",
        "Day 9: Guptkashi to Badrinath via Chopta and Joshimath",
        "Day 10: Badrinath darshan; drive toward Rishikesh",
        "Days 11-12: Return to Delhi"
      ]
    },
    {
      id: "himalayan-5n6d", icon: "🌊", category: "hills",
      title: "Himalayan Adventure",
      duration: "6 Days / 5 Nights",
      cover: "https://images.unsplash.com/photo-1596021688656-35fdc9ed0274?auto=format&fit=crop&w=1400&q=80",
      video: "https://assets.mixkit.co/videos/preview/mixkit-waterfall-in-forest-2213-large.mp4",
      photos: ["https://images.unsplash.com/photo-1596021688656-35fdc9ed0274?auto=format&fit=crop&w=900&q=80"],
      highlights: "Sahastradhara • Mussoorie • Kanatal • Rishikesh Ganga Aarti",
      route: ["Delhi", "Sahastradhara", "Mussoorie", "Kanatal", "Dhanaulti", "Rishikesh", "Haridwar", "Delhi"],
      itinerary: [
        "Day 1: Delhi to Sahastradhara, then Mussoorie",
        "Day 2: Mussoorie sightseeing — Mall Road, Kempty Falls and Gun Hill",
        "Day 3: Mussoorie to Dhanaulti and Kanatal",
        "Day 4: Kanatal stay with Himalayan views",
        "Day 5: Kanatal to Rishikesh; Ganga Aarti",
        "Day 6: Rishikesh sightseeing and return toward Delhi"
      ]
    },
    {
      id: "mussoorie-8d7n", icon: "🏕️", category: "hills",
      title: "Mussoorie Kanatal Grand",
      duration: "8 Days / 7 Nights",
      cover: "https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=1400&q=80",
      video: "https://assets.mixkit.co/videos/preview/mixkit-waterfall-in-forest-2213-large.mp4",
      photos: [
        "https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=900&q=80"
      ],
      highlights: "Mussoorie • Dhanaulti • Kanatal • Rishikesh • Haridwar",
      route: ["Delhi", "Mussoorie", "Dhanaulti", "Kanatal", "Rishikesh", "Haridwar", "Delhi"],
      itinerary: [
        "Day 1: Delhi - Mussoorie",
        "Day 2: Mussoorie Local",
        "Day 3: Mussoorie to Kanatal via Dhanaulti",
        "Day 4: Kanatal Stay",
        "Day 5: Kanatal to Rishikesh",
        "Day 6: Rishikesh Local",
        "Day 7: Rishikesh to Haridwar",
        "Day 8: Haridwar to Delhi Drop"
      ]
    },
    {
      id: "rajasthan-grand-tour", icon: "🏰", category: "heritage",
      title: "Rajasthan Heritage Tour",
      duration: "Customizable Tour",
      cover: "assets/tour-banners/rajasthan-heritage.jpg",
      video: "https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-palace-in-india-43018-large.mp4",
      photos: ["assets/tour-banners/rajasthan-heritage.jpg"],
      highlights: "Best season: Oct–Mar • Royal forts • Desert safaris • Local culture",
      route: ["Delhi", "Jaipur", "Jodhpur", "Jaisalmer", "Bikaner", "Udaipur", "Pushkar", "Mount Abu", "Delhi"],
      itinerary: [
        "Explore Jaipur — Amber Fort, Hawa Mahal and City Palace",
        "Discover Jodhpur, the Blue City and Mehrangarh Fort",
        "Visit Jaisalmer's golden fort and desert dunes",
        "See Bikaner and its historic desert architecture",
        "Enjoy Udaipur's lakes and royal palaces",
        "Visit Pushkar's sacred lake and Brahma Temple",
        "Add Mount Abu, Rajasthan's hill station, to your route",
        "Brochure recommends October to March as the best travel season",
        "The route and number of days can be customized"
      ]
    },
    {
      id: "khatu-salasar-jeen-mata", icon: "🙏", category: "spiritual",
      title: "Khatu Shyam, Salasar & Jeen Mata",
      duration: "Customizable Tour",
      cover: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1400&q=80",
      video: "https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-palace-in-india-43018-large.mp4",
      photos: ["https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=900&q=80"],
      highlights: "Khatu Shyam Ji • Salasar Balaji • Jeen Mata Mandir",
      route: ["Delhi", "Khatu Shyam Ji", "Salasar Balaji", "Jeen Mata Mandir", "Delhi"],
      itinerary: [
        "Depart Delhi for Khatu Shyam Ji darshan",
        "Continue to Salasar Balaji for darshan",
        "Visit Jeen Mata Mandir",
        "Return to Delhi; trip duration can be customized"
      ]
    },
    {
      id: "hemkund-sahib-yatra", icon: "🕊️", category: "spiritual",
      title: "Hemkund Sahib Yatra",
      duration: "Customizable Tour",
      cover: "assets/tour-banners/hemkund-sahib.jpg",
      video: "https://assets.mixkit.co/videos/preview/mixkit-snowy-mountains-under-a-blue-sky-42882-large.mp4",
      photos: ["assets/tour-banners/hemkund-sahib.jpg"],
      highlights: "Haridwar • Rishikesh • Govindghat • Ghangaria • Hemkund Sahib",
      route: ["Delhi", "Haridwar", "Rishikesh", "Govindghat", "Ghangaria", "Hemkund Sahib", "Delhi"],
      itinerary: [
        "Travel from Delhi to Haridwar and Rishikesh",
        "Continue through the Himalayan route to Govindghat",
        "Proceed to Ghangaria, the base for the Hemkund Sahib trek",
        "Visit Hemkund Sahib and return via Ghangaria and Govindghat",
        "Route and rest days can be customized for your group"
      ]
    },
    {
      id: "ayodhya-kashi-pilgrimage", icon: "🛕", category: "spiritual",
      title: "Ayodhya, Kashi & Gaya Pilgrimage",
      duration: "Customizable Tour",
      cover: "assets/tour-banners/ayodhya-tour.jpg",
      video: "https://assets.mixkit.co/videos/preview/mixkit-taj-mahal-in-india-43020-large.mp4",
      photos: ["assets/tour-banners/ayodhya-tour.jpg"],
      highlights: "Ayodhya • Naimisharanya • Prayagraj • Kashi • Gaya • Bodhgaya",
      route: ["Delhi", "Ayodhya", "Naimisharanya", "Prayagraj", "Kashi", "Gaya", "Bodhgaya", "Delhi"],
      itinerary: [
        "Begin the pilgrimage from Delhi to Ayodhya",
        "Visit Naimisharanya and continue to Prayagraj",
        "Explore Kashi and its sacred ghats and temples",
        "Continue to Gaya and Bodhgaya",
        "Return to Delhi; stops and duration can be customized"
      ]
    }
  ];

  const cardsGrid = document.getElementById("rtCardsGrid");
  const bgLayer = document.getElementById("rtBgLayer");
  const hudNumbers = document.getElementById("rtHudNumbers");
  const overlay = document.getElementById("rtDetailOverlay");
  const closeBtn = document.getElementById("rtCloseDetail");

  let filteredPackages = [...packagesData];
  let activePackage = packagesData[0];
  let selectedFleet = royyalFleets[2];

  // Update Dynamic Background & Bottom HUD
  function setShowcasePreview(pkg, idx) {
    bgLayer.style.backgroundImage = `url('${pkg.cover}')`;
    document.getElementById("rtHeroTitle").textContent = pkg.title;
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
        ${pkg.id === "corporate-tours" && pkg.photos.length > 1
          ? pkg.photos.map((photo, photoIdx) => `<img class="rt-corporate-slide" src="${photo}" alt="Corporate tour photo ${photoIdx + 1}" loading="lazy" style="--slide-index:${photoIdx}" />`).join("")
          : `<img src="${pkg.cover}" alt="${pkg.title}" loading="lazy" />`}
        <div class="rt-poster-shade"></div>
        <div class="rt-poster-circle">${pkg.icon}</div>
        <span class="rt-poster-days">${pkg.duration}</span>
        <div class="rt-poster-info">
          <h3>${pkg.title}</h3>
          <p class="rt-poster-sub">${pkg.route.join(" • ")}</p>
          <p class="rt-poster-highlights">${pkg.highlights || "Custom route and comfortable travel"}</p>
          <span class="rt-poster-cta">View itinerary & book →</span>
        </div>
      </article>
    `).join("");

    hudNumbers.innerHTML = filteredPackages.map((_, idx) => `
      <button type="button" class="rt-num-dot ${idx === 0 ? "active" : ""}" data-idx="${idx}">${idx + 1}</button>
    `).join("");

    document.querySelectorAll(".rt-poster-card").forEach((card, idx) => {
      card.addEventListener("mouseenter", () => setShowcasePreview(filteredPackages[idx], idx));
      card.addEventListener("click", () => openDetail(card.dataset.id));
    });

    document.querySelectorAll(".rt-num-dot").forEach((dot, idx) => {
      dot.addEventListener("click", () => {
        setShowcasePreview(filteredPackages[idx], idx);
        const targetCard = cardsGrid.children[idx];
        if (targetCard) targetCard.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      });
    });

    if (filteredPackages.length) setShowcasePreview(filteredPackages[0], 0);
  }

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
        photos: [cover, ...basePackage.photos.filter((photo) => photo !== cover)],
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
    document.getElementById("bkDuration").value = activePackage.duration;

    renderMedia(activePackage);
    const creditElement = document.getElementById("corporateBannerCredit");
    creditElement.replaceChildren();
    creditElement.hidden = basePackage.id !== "corporate-tours";
    if (!creditElement.hidden) {
      const credit = window.corporateBannerCredits[destinationSelect.value];
      const source = document.createElement("a");
      source.href = credit.source;
      source.target = "_blank";
      source.rel = "noopener noreferrer";
      source.textContent = credit.title.replaceAll("_", " ");
      creditElement.append("Photo: ", source, ` · ${credit.author || "Wikimedia contributor"} · `);
      if (credit.licenseUrl) {
        const license = document.createElement("a");
        license.href = credit.licenseUrl;
        license.target = "_blank";
        license.rel = "noopener noreferrer";
        license.textContent = credit.license;
        creditElement.append(license);
      } else {
        creditElement.append(credit.license);
      }
    }

    document.getElementById("detRouteFlow").innerHTML = activePackage.route
      .map((s, i) => `<span class="rt-route-pill">${s}</span>${i < activePackage.route.length - 1 ? '<span class="rt-route-arrow">→</span>' : ''}`)
      .join("");

    renderTourHighlights(activePackage);
    renderItinerary([...activePackage.itinerary]);
    renderFleets();

    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function renderMedia(pkg) {
    const main = document.getElementById("detMediaMain");
    const thumbs = document.getElementById("detMediaThumbs");
    const showVideo = () => { main.innerHTML = `<video src="${pkg.video}" muted loop controls playsinline preload="none" poster="${pkg.cover}"></video>`; };
    const showPhoto = (src) => { main.innerHTML = `<img src="${src}" alt="${pkg.title}" />`; };

    if (!pkg.video) {
      showPhoto(pkg.cover);
      thumbs.innerHTML = "";
      return;
    }
    showVideo();

    thumbs.innerHTML = `
      <div class="rt-mthumb active" data-type="video">
        <img src="${pkg.cover}" alt="Video" /><span class="play-tag">▶ Video</span>
      </div>
      ${pkg.photos.map((src, i) => `
        <div class="rt-mthumb" data-type="photo" data-src="${src}">
          <img src="${src}" alt="Photo ${i + 1}" />
        </div>
      `).join("")}
    `;

    thumbs.querySelectorAll(".rt-mthumb").forEach(t => {
      t.addEventListener("click", () => {
        thumbs.querySelectorAll(".rt-mthumb").forEach(x => x.classList.remove("active"));
        t.classList.add("active");
        t.dataset.type === "video" ? showVideo() : showPhoto(t.dataset.src);
      });
    });
  }

  function renderItinerary(days) {
    const container = document.getElementById("detItineraryList");
    container.innerHTML = days.map((text, idx) => `
      <div class="rt-day-item">
        <span class="rt-day-badge">Day ${idx + 1}</span>
        <input type="text" class="rt-day-input" value="${text}" />
        <button type="button" class="rt-day-del" title="Remove">✕</button>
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
      <input type="text" class="rt-day-input" placeholder="Enter custom stop or stay..." />
      <button type="button" class="rt-day-del">✕</button>
    `;
    div.querySelector(".rt-day-del").addEventListener("click", () => { div.remove(); renumberDays(); });
    container.appendChild(div);
    div.querySelector("input").focus();
  });

  function renderFleets() {
    const grid = document.getElementById("detFleetGrid");
    grid.innerHTML = royyalFleets.map(f => `
      <button type="button" class="rt-fleet-card ${f.id === selectedFleet.id ? "selected" : ""}" data-fid="${f.id}">
        <img src="${f.img}" alt="" loading="lazy" />
        <span class="rt-fleet-copy"><span class="rt-fleet-name">${f.name}</span>
        <span class="rt-fleet-seats">${f.seats}</span></span>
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
      `• Travel date: ${document.getElementById("bkDate").value}\n` +
      `• Travellers: ${document.getElementById("bkPersons").value}\n` +
      `• Vehicle: ${selectedFleet.name} (${selectedFleet.seats})\n` +
      `• Stay preference: ${document.getElementById("bkStayType").value}\n` +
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

  document.getElementById("bkDate").value = new Date(Date.now() + 86400000).toISOString().split("T")[0];
  renderCards();
});

document.addEventListener("DOMContentLoaded", () => {
  // Complete Royyal Tourist Fleet (From Your Posters)
  const fleetData = [
    {
      id: "dzire",
      name: "Maruti Swift Dzire",
      category: "cars",
      catLabel: "SEDAN CAR",
      seatsLabel: "4+1 Seater",
      variants: ["4+1 Seater AC Sedan"],
      ac: "Chilled AC",
      luggage: "2-3 Medium Bags",
      gallery: [
        "assets/vehicles/gallery/dzire-tour-s/dzire-front-blue-banner.jpg",
        "assets/vehicles/gallery/dzire-tour-s/dzire-side.jpg",
        "assets/vehicles/gallery/dzire-tour-s/dzire-rear.jpg",
        "assets/vehicles/gallery/dzire-tour-s/dzire-dashboard.jpg",
        "assets/vehicles/gallery/dzire-tour-s/dzire-rear-seats.jpg"
      ],
      img: "assets/vehicles/gallery/dzire-tour-s/dzire-front-blue-banner.jpg",
      tagline: "Most economical & comfortable sedan for couples and small families.",
      features: ["Well-Maintained AC", "Experienced Chauffeur", "Music System & Charging", "Clean Seat Covers"],
      idealFor: ["Delhi Local", "Agra Same Day", "Mathura-Vrindavan", "Airport Transfer"]
    },
    {
      id: "etios",
      name: "Toyota Etios",
      category: "cars",
      catLabel: "COMFORT SEDAN",
      seatsLabel: "4+1 Seater",
      variants: ["4+1 Seater AC Sedan"],
      ac: "Super Cool AC",
      luggage: "3 Large Bags",
      gallery: ["front-hills", "side", "rear-hills", "dashboard", "rear-seats"].map(name => `assets/vehicles/gallery/toyota-etios/${name}.webp`),
      img: "assets/vehicles/gallery/toyota-etios/front-hills.webp",
      tagline: "Spacious legroom and extra-large boot space for long highway trips.",
      features: ["Extra Legroom", "Large Boot Space", "Smooth Highway Ride", "24x7 Support"],
      idealFor: ["Golden Triangle", "Jaipur Trip", "Outstation Duty", "Corporate Travel"]
    },
    {
      id: "aura",
      name: "Hyundai Aura",
      category: "cars",
      catLabel: "COMPACT SEDAN",
      seatsLabel: "4+1 Seater",
      variants: ["4+1 Seater AC Sedan"],
      ac: "Chilled AC",
      luggage: "2-3 Medium Bags",
      gallery: ["front-hills", "side", "rear-hills", "dashboard", "rear-seats"].map(name => `assets/vehicles/gallery/hyundai-aura/${name}.webp`),
      img: "assets/vehicles/gallery/hyundai-aura/front-hills.webp",
      tagline: "Comfortable compact sedan for local rides and outstation travel.",
      features: ["Air Conditioning", "Comfortable Seating", "Experienced Chauffeur", "Clean Interiors"],
      idealFor: ["Delhi Local", "Airport Transfer", "Agra Same Day", "Small Families"]
    },
    {
      id: "ertiga",
      name: "Maruti Ertiga",
      category: "cars",
      catLabel: "ECONOMY MUV",
      seatsLabel: "6+1 Seater",
      variants: ["6+1 Seater AC MUV"],
      ac: "Dual Row AC",
      luggage: "3-4 Bags + Carrier",
      gallery: [
        "assets/vehicles/gallery/ertiga-6plus1-new/front.webp",
        "assets/vehicles/gallery/ertiga-6plus1-new/rear.webp",
        "assets/vehicles/gallery/ertiga-6plus1-new/dashboard.jpg",
        "assets/vehicles/gallery/ertiga-6plus1-new/rear-seats.jpg"
      ],
      img: "assets/vehicles/gallery/ertiga-6plus1-new/front.webp",
      tagline: "Budget-friendly 7-seater family MUV with roof luggage carrier.",
      features: ["Roof Luggage Carrier", "Dual AC Vents", "Comfortable 3 Rows", "Economy Rates"],
      idealFor: ["Family Trips", "Nainital & Corbett", "Haridwar-Rishikesh", "Weekend Getaways"]
    },
    {
      id: "crysta",
      name: "Toyota Innova Crysta",
      category: "cars",
      catLabel: "PREMIUM MUV",
      seatsLabel: "6+1 & 7+1 Seater",
      variants: ["6+1 Captain Seats", "7+1 Bench Seat"],
      ac: "Automatic Climate AC",
      luggage: "4-5 Large Bags",
      gallery: ["front-hills", "side-hotel", "interior-captain", "interior-bench"].map(name => `assets/vehicles/gallery/innova-crysta-webp/${name}.webp`),
      img: "assets/vehicles/gallery/innova-crysta-webp/front-hills.webp",
      tagline: "India's #1 highway & mountain cruiser with unmatched ride comfort.",
      features: ["Captain Seat Option", "Hill-Ready Power", "Plush Leather Interiors", "Charging Points"],
      idealFor: ["Char Dham Yatra", "Shimla-Manali", "VIP & Corporate", "Long Family Tours"]
    },
    {
      id: "hycross",
      name: "Toyota Innova Hycross",
      category: "cars",
      catLabel: "LUXURY HYBRID",
      seatsLabel: "6+1 Seater",
      variants: ["6+1 Luxury Ottoman Seats"],
      ac: "Multi-Zone AC",
      luggage: "4-5 Large Bags",
      gallery: [
        "assets/vehicles/gallery/innova-hycross/front.webp",
        "assets/vehicles/gallery/innova-hycross/side.webp",
        "assets/vehicles/gallery/innova-hycross/rear.webp",
        "assets/vehicles/gallery/innova-hycross/dashboard.webp",
        "assets/vehicles/gallery/innova-hycross/seats.webp"
      ],
      img: "assets/vehicles/gallery/innova-hycross/front.webp",
      tagline: "Ultra-silent luxury hybrid cabin with ottoman reclining seats.",
      features: ["Ottoman Recliner Seats", "Panoramic Sunroof", "Whisper-Quiet Cabin", "Premium Sound"],
      idealFor: ["Luxury Golden Triangle", "VIP Guests", "Executive Travel", "Honeymoon Tours"]
    },
    {
      id: "urbania",
      name: "Force Urbania",
      category: "traveller",
      catLabel: "LUXURY VAN",
      seatsLabel: "10+1 / 12+1 / 16+1 Seater",
      variants: ["10+1 Seater", "12+1 Seater", "16+1 Seater"],
      colors: ["White", "Black"],
      ac: "Individual AC Vents",
      luggage: "12+ Large Bags",
      gallery: [
        "assets/vehicles/gallery/force-urbania/front-hills.webp",
        "assets/vehicles/gallery/force-urbania/front-hotel.webp",
        "assets/vehicles/gallery/force-urbania/side.webp",
        "assets/vehicles/gallery/force-urbania/interior.webp"
      ],
      img: "assets/vehicles/gallery/force-urbania/front-hills.webp",
      tagline: "Next-generation European-style luxury van with zero cabin noise.",
      features: ["Reclining Sofa Seats", "Individual Reading Lights", "USB Ports Every Seat", "Panoramic Windows"],
      idealFor: ["Char Dham Groups", "Destination Weddings", "Corporate Offsites", "Himachal Tours"]
    },
    {
      id: "traveller",
      name: "Tempo Traveller",
      category: "traveller",
      catLabel: "GROUP TRAVELLER",
      seatsLabel: "10 / 12 / 15 / 16 / 17 / 20 Seater",
      variants: ["10 Seater", "12 Seater", "15 Seater", "16 Seater", "17 Seater", "20 Seater"],
      ac: "Heavy-Duty AC",
      luggage: "Huge Roof + Rear Space",
      gallery: [
        "assets/vehicles/gallery/tempo-traveller/front-hills.webp",
        "assets/vehicles/gallery/tempo-traveller/front-hotel.webp",
        "assets/vehicles/gallery/tempo-traveller/front-alt.webp",
        "assets/vehicles/gallery/tempo-traveller/interior-blue.webp",
        "assets/vehicles/gallery/tempo-traveller/interior-brown.webp",
        "assets/vehicles/gallery/tempo-traveller/interior-beige.webp"
      ],
      img: "assets/vehicles/gallery/tempo-traveller/front-hills.webp",
      tagline: "Most popular group vehicle for joint families, friends & yatras.",
      features: ["Pushback Seats", "LED TV & Music System", "Ample Luggage Space", "Ice Box & First Aid"],
      idealFor: ["Vaishno Devi & Amritsar", "Char Dham Yatra", "Friends Road Trips", "Pilgrimage Tours"]
    },
    {
      id: "minibus",
      name: "Mini Luxury Bus",
      category: "bus",
      catLabel: "MINI COACH",
      seatsLabel: "18 / 21 / 27 Seater",
      variants: ["18 Seater", "21 Seater", "27 Seater"],
      ac: "Roof-Mounted AC",
      luggage: "20+ Large Bags",
      gallery: ["front-hills", "front-hotel", "front-road", "interior-brown", "interior-blue", "interior-quilted"].map(name => `assets/vehicles/gallery/mini-luxury-bus/${name}.webp`),
      img: "assets/vehicles/gallery/mini-luxury-bus/front-hills.webp",
      tagline: "Agile hill-ready AC mini buses designed for medium-sized groups.",
      features: ["2x2 Pushback Seats", "Wide Aisle & Headroom", "Mic & Entertainment", "Hill-Expert Driver"],
      idealFor: ["Char Dham Yatra", "Wedding Baraat", "College Trips", "Joint Family Tours"]
    },
    {
      id: "coach",
      name: "Large Luxury Coach",
      category: "bus",
      catLabel: "LUXURY COACH",
      seatsLabel: "41 / 45 / 49 Seater",
      variants: ["41 Seater", "45 Seater", "49 Seater"],
      ac: "High-Capacity AC",
      luggage: "Under-Floor Boot",
      gallery: ["front-hills", "front-hotel", "front-sunset", "interior-tan", "interior-blue", "interior-brown"].map(name => `assets/vehicles/gallery/large-luxury-coach/${name}.webp`),
      img: "assets/vehicles/gallery/large-luxury-coach/front-hills.webp",
      tagline: "Full-size air-suspension luxury coaches for large groups & events.",
      features: ["Air Suspension Ride", "Under-Floor Luggage Bay", "Reclining Luxury Seats", "PA Mic & LED Screens"],
      idealFor: ["Large Group Tours", "Corporate Events", "Wedding Guests", "All-India Yatras"]
    },
    {
      id: "volvo",
      name: "Volvo Luxury Coach",
      category: "bus",
      catLabel: "VOLVO COACH",
      seatsLabel: "41 / 45 Seater",
      variants: ["41 Seater", "45 Seater"],
      ac: "High-Capacity AC",
      luggage: "Under-Floor Boot",
      gallery: ["front-hills", "front-hotel", "interior-blue", "interior-tan"].map(name => `assets/vehicles/gallery/volvo-luxury-coach/${name}.webp`),
      img: "assets/vehicles/gallery/volvo-luxury-coach/front-hills.webp",
      tagline: "Luxury coaches for comfortable long-distance group travel.",
      features: ["Reclining Seats", "Overhead Storage", "Air Conditioning", "Wide Aisle"],
      idealFor: ["Large Group Tours", "Corporate Events", "Wedding Guests", "All-India Yatras"]
    }
  ];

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
        <div class="rf-card-visual">
          <img src="${v.img}" alt="${v.name}" loading="lazy" />
          <span class="rf-cat-pill">${v.catLabel}</span>
          <span class="rf-seat-pill">${v.seatsLabel}</span>
        </div>
        <div class="rf-card-body">
          <h3>${v.name}</h3>
          <p class="rf-card-desc">${v.tagline}</p>
          <div class="rf-mini-tags">
            <span class="rf-mini-tag">❄️ ${v.ac}</span>
            <span class="rf-mini-tag">🧳 ${v.luggage}</span>
            ${v.colors ? `<span class="rf-mini-tag">Colors: ${v.colors.join(" / ")}</span>` : ""}
          </div>
          <div class="rf-card-footer">
            <span class="rf-rate-badge">✓ Economy Rates</span>
            <button type="button" class="rf-inspect-btn">View Details →</button>
          </div>
        </div>
      </article>
    `).join("");

    // Cursor-follow Spotlight Glow + Click to Open Modal
    document.querySelectorAll(".rf-card").forEach(card => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });

      card.addEventListener("click", () => openVehicleModal(card.dataset.id));
    });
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
      <button type="button" class="rf-gallery-thumb ${index === 0 ? "selected" : ""}" data-src="${src}" aria-label="Show photo ${index + 1} of ${activeVehicle.name}">
        <img src="${src}" alt="" loading="lazy" />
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
      <button type="button" class="rf-variant-btn ${i === 0 ? "selected" : ""}" data-val="${v}">${v}</button>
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
      <button type="button" class="rf-variant-btn ${color === selectedColor ? "selected" : ""}" aria-pressed="${color === selectedColor}" data-color="${color}">${color}</button>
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
      .map(f => `<li>${f}</li>`).join("");

    // Render Ideal For Tags
    document.getElementById("vmIdeal").innerHTML = activeVehicle.idealFor
      .map(t => `<span class="rf-ideal-tag">${t}</span>`).join("");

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
    if (event.key === "Escape") closeImageLightbox();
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
  document.getElementById("vbDate").value = new Date(Date.now() + 86400000).toISOString().split("T")[0];

  renderFleet();
});

document.addEventListener("DOMContentLoaded", () => {
  const track = document.getElementById("rxReviewTrack");
  const starBtns = document.querySelectorAll("#rxStarBtns .rx-star");
  const fbForm = document.getElementById("rxFeedbackForm");
  const fbToast = document.getElementById("rxFbToast");

  let selectedRating = 5;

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

      const starsHtml = "★".repeat(selectedRating) + "☆".repeat(5 - selectedRating);

      const newCard = document.createElement("article");
      newCard.className = "rx-review-card";
      newCard.innerHTML = `
        <div class="rx-rev-top">
          <div class="rx-stars">${starsHtml}</div>
          <span class="rx-trip-tag">${trip}</span>
        </div>
        <p class="rx-rev-text">"${msg}"</p>
        <div class="rx-rev-author">
          <div class="rx-avatar">${initials || "RT"}</div>
          <div>
            <strong>${name}</strong>
            <small>${city} • Just Now</small>
          </div>
        </div>
      `;

      // Add the new review to the live marquee
      if (track) {
        track.prepend(newCard);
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
    if (event.key === "Escape" && modalHistoryOpen) closeModalAndRemoveHistory();
  }, true);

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
