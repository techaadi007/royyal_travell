(() => {
  const $ = (id) => document.getElementById(id);
  const dialog = $("editorDialog");
  const notice = $("globalNotice");
  const MAX_UPLOAD = 3_800_000; // Characters of photo data in one save
  const MAX_NEW_PHOTOS = 10;

  // Editor fields. kind "list" is one item per line.
  const FIELDS = {
    tour: [
      { key: "title", label: "Name", required: true, max: 120, wide: true },
      { key: "category", label: "Category", options: { spiritual: "Spiritual", hills: "Hills & Nature", heritage: "Heritage", corporate: "Corporate Tours" } },
      { key: "duration", label: "Duration", required: true, max: 60, hint: "e.g. 5 Days / 4 Nights" },
      { key: "highlights", label: "Short highlights (on the card)", max: 300, wide: true },
      { key: "route", label: "Route", kind: "list", required: true, hint: "One stop per line" },
      { key: "itinerary", label: "Day-wise itinerary", kind: "list", required: true, hint: "One day per line" },
      { key: "highlightList", label: "Sightseeing highlights", kind: "list", hint: "One per line, optional" },
      { key: "highlightNote", label: "Note under highlights", kind: "text", max: 400, hint: "Optional" }
    ],
    vehicle: [
      { key: "name", label: "Name", required: true, max: 120, wide: true },
      { key: "category", label: "Category", options: { cars: "Cars & SUVs", traveller: "Urbania & Traveller", bus: "Buses & Coaches" } },
      { key: "catLabel", label: "Label on the card", required: true, max: 40, hint: "e.g. SEDAN CAR" },
      { key: "seatsLabel", label: "Seating", required: true, max: 80, hint: "e.g. 4+1 Seater" },
      { key: "ac", label: "AC", required: true, max: 60, hint: "e.g. Chilled AC" },
      { key: "luggage", label: "Luggage", required: true, max: 60, hint: "e.g. 3 Large Bags" },
      { key: "tagline", label: "Short description", max: 300, wide: true },
      { key: "variants", label: "Seating options", kind: "list", required: true, hint: "One per line" },
      { key: "colors", label: "Colours", kind: "list", hint: "One per line, optional" },
      { key: "features", label: "Features", kind: "list", hint: "One per line" },
      { key: "idealFor", label: "Ideal for", kind: "list", hint: "One per line" }
    ]
  };

  let catalogue = null;
  let editing = null; // { type, id, photos: [{ path } | { data, url }] }
  let busy = false;
  let liveCheck = 0;

  const rowsOf = (type) => (type === "tour" ? catalogue.tours : catalogue.vehicles);
  const nameOf = (item) => item.title || item.name;
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const lines = (value) => value.split(/\r?\n/).map((v) => v.trim()).filter(Boolean);
  const thumb = (path) => /^assets\/(?!media|optimized|uploads)/.test(path)
    ? path.replace(/^assets\//, "assets/optimized/").replace(/\.\w+$/, ".webp") : path;

  // A new photo is on GitHub before it is live, and some old photos have no light copy
  document.addEventListener("error", (event) => {
    const image = event.target;
    if (!image.dataset?.original) return;
    const original = image.dataset.original;
    delete image.dataset.original;
    image.src = original;
  }, true);

  function showNotice(message, kind = "") {
    notice.textContent = message;
    notice.className = `notice ${kind}`;
    notice.hidden = false;
  }

  async function api(body) {
    let response;
    try {
      response = await fetch("/api/admin", body && {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
    } catch {
      throw new Error("No connection. Check your internet and try again.");
    }
    const result = await response.json().catch(() => ({}));
    if (response.ok) return result;
    const error = new Error(result.error || "The server did not respond properly. Please try again.");
    error.status = response.status;
    throw error;
  }

  // Sign in ----------------------------------------------------------------
  function showLogin(message = "") {
    clearTimeout(liveCheck);
    if (dialog.open) dialog.close();
    $("adminApp").hidden = true;
    $("loginView").hidden = false;
    $("loginError").textContent = message;
  }

  async function enter() {
    catalogue = (await api()).catalogue;
    $("loginView").hidden = true;
    $("adminApp").hidden = false;
    render();
  }

  $("loginForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const button = event.target.querySelector("button");
    button.disabled = true;
    $("loginError").textContent = "";
    try {
      await api({ action: "login", password: $("loginPassword").value });
      $("loginPassword").value = "";
      await enter();
    } catch (error) {
      $("loginError").textContent = error.message;
    } finally {
      button.disabled = false;
    }
  });

  $("logoutButton").addEventListener("click", async () => {
    try {
      await api({ action: "logout" });
      showLogin();
    } catch (error) {
      showNotice(error.message, "error");
    }
  });

  // Lists ------------------------------------------------------------------
  function render() {
    for (const type of ["tour", "vehicle"]) {
      const rows = rowsOf(type);
      $(`${type}Count`).textContent = rows.length;
      $(`${type}Table`).innerHTML = `<table class="data-table"><thead><tr><th>Photo</th><th>Name</th><th>${type === "tour" ? "Duration" : "Seating"}</th><th>Website</th><th>Actions</th></tr></thead><tbody>${rows.map((item) => {
        const photo = item.cover || item.img;
        const attributes = `data-type="${type}" data-id="${esc(item.id)}"`;
        return `<tr>
          <td><img class="listing-thumb" src="${esc(thumb(photo))}" data-original="${esc(photo)}" alt="" loading="lazy" /></td>
          <td class="primary-cell">${esc(nameOf(item))}<span class="secondary-cell">${esc(FIELDS[type].find((f) => f.key === "category").options[item.category])}</span></td>
          <td>${esc(item.duration || item.seatsLabel)}</td>
          <td><span class="pill ${item.hidden ? "pill-paused" : "pill-active"}">${item.hidden ? "Hidden" : "Shown"}</span></td>
          <td><div class="row-actions"><button class="small-button" data-do="edit" ${attributes}>Edit</button><button class="small-button" data-do="visibility" ${attributes}>${item.hidden ? "Show" : "Hide"}</button><button class="small-button danger" data-do="delete" ${attributes}>Delete</button></div></td>
        </tr>`;
      }).join("")}</tbody></table>`;
    }
  }

  document.querySelectorAll(".nav-item").forEach((button) => button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((b) => b.classList.toggle("active", b === button));
    document.querySelectorAll(".view").forEach((v) => v.classList.toggle("active", v.id === `view-${button.dataset.view}`));
    $("pageTitle").textContent = button.dataset.view === "tour" ? "Tours" : "Vehicles";
    document.querySelector(".sidebar").classList.remove("open");
  }));
  $("mobileNavToggle").addEventListener("click", () => document.querySelector(".sidebar").classList.toggle("open"));

  document.addEventListener("click", (event) => {
    const add = event.target.closest("[data-new]");
    if (add) return openEditor(add.dataset.new);
    const button = event.target.closest("[data-do]");
    if (!button) return;
    const { type, id } = button.dataset;
    const item = rowsOf(type).find((row) => row.id === id);
    if (button.dataset.do === "edit") openEditor(type, item);
    if (button.dataset.do === "visibility") publish({ action: "visibility", type, id, hidden: !item.hidden });
    if (button.dataset.do === "delete" && confirm(`Delete "${nameOf(item)}" from the website?`)) publish({ action: "delete", type, id });
  });

  // Editor -----------------------------------------------------------------
  function openEditor(type, item) {
    editing = { type, id: item?.id, photos: (item?.photos || item?.gallery || []).map((path) => ({ path })) };
    $("editorTitle").textContent = `${item ? "Edit" : "Add"} ${type}`;
    $("editorFields").innerHTML = FIELDS[type].map((field) => {
      const value = item?.[field.key];
      const common = `data-key="${field.key}" ${field.required ? "required" : ""} ${field.max ? `maxlength="${field.max}"` : ""}`;
      const control = field.options
        ? `<select ${common}>${Object.entries(field.options).map(([k, label]) => `<option value="${k}" ${k === value ? "selected" : ""}>${esc(label)}</option>`).join("")}</select>`
        : field.kind
          ? `<textarea rows="5" ${common}>${esc(field.kind === "list" ? (value || []).join("\n") : value)}</textarea>`
          : `<input ${common} value="${esc(value)}" />`;
      return `<label class="${field.wide ? "wide" : ""}">${esc(field.label)}${control}${field.hint ? `<span class="field-hint">${esc(field.hint)}</span>` : ""}</label>`;
    }).join("");
    $("listingVisible").checked = !item?.hidden;
    $("photoInput").value = "";
    $("editorError").textContent = "";
    renderPhotos();
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  function renderPhotos() {
    $("photoList").innerHTML = editing.photos.map((photo, i) => `<li>
      <img src="${esc(photo.url || thumb(photo.path))}" ${photo.path ? `data-original="${esc(photo.path)}"` : ""} alt="Photo ${i + 1}" />
      <div>${i ? `<button type="button" class="small-button" data-cover="${i}">Make cover</button>` : "<span>Cover</span>"}<button type="button" class="small-button danger" data-remove="${i}" aria-label="Remove photo ${i + 1}">✕</button></div>
    </li>`).join("");
  }

  $("photoList").addEventListener("click", (event) => {
    const { cover, remove } = event.target.dataset;
    if (cover) editing.photos.unshift(...editing.photos.splice(Number(cover), 1));
    if (remove) editing.photos.splice(Number(remove), 1);
    renderPhotos();
  });

  // Phone photos are large, so make them web-sized before sending
  async function shrink(file) {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const context = canvas.getContext("2d");
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    // Safari cannot write WebP and would return a PNG, so use JPEG everywhere
    const url = canvas.toDataURL("image/jpeg", 0.82);
    return { url, data: url.slice(url.indexOf(",") + 1) };
  }

  $("photoInput").addEventListener("change", async (event) => {
    const target = editing;
    const files = [...event.target.files];
    event.target.value = "";
    $("editorError").textContent = "";
    for (const file of files) {
      try {
        const photo = await shrink(file);
        const added = target.photos.filter((p) => p.data);
        if (added.length >= MAX_NEW_PHOTOS || added.reduce((sum, p) => sum + p.data.length, photo.data.length) > MAX_UPLOAD) {
          $("editorError").textContent = "That is too many new photos for one save. Save these first, then add the rest.";
          break;
        }
        target.photos.push(photo);
      } catch {
        $("editorError").textContent = `"${file.name}" could not be opened. Use a JPG, PNG or WebP photo.`;
      }
    }
    if (target === editing) renderPhotos();
  });

  const closeEditor = () => { if (!busy) dialog.close(); };
  $("closeEditor").addEventListener("click", closeEditor);
  $("cancelEditor").addEventListener("click", closeEditor);
  dialog.addEventListener("cancel", (event) => { if (busy) event.preventDefault(); });

  $("listingForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    $("editorError").textContent = "";
    if (!editing.photos.length) {
      $("editorError").textContent = "Add at least one photo.";
      return;
    }
    const item = { id: editing.id, hidden: !$("listingVisible").checked };
    for (const field of FIELDS[editing.type]) {
      const { value } = $("editorFields").querySelector(`[data-key="${field.key}"]`);
      item[field.key] = field.kind === "list" ? lines(value) : value.trim();
    }
    const uploads = [];
    item.photos = editing.photos.map((photo) => photo.path || `new:${uploads.push(photo.data) - 1}`);
    await publish({ action: "save", type: editing.type, item, uploads });
  });

  // Publishing ---------------------------------------------------------------
  async function publish(body) {
    if (busy) return;
    busy = true;
    const buttons = document.querySelectorAll("#adminApp button, #listingForm button");
    buttons.forEach((button) => { button.disabled = true; });
    $("saveButton").textContent = "Saving…";
    showNotice("Saving to GitHub…");
    try {
      ({ catalogue } = await api(body));
      if (dialog.open) dialog.close();
      showNotice("Saved on GitHub. Vercel is updating the website, usually about a minute…");
      waitUntilLive(catalogue.updatedAt, Date.now());
    } catch (error) {
      if (error.status === 401 && !dialog.open) showLogin(error.message);
      else if (dialog.open) {
        notice.hidden = true;
        $("editorError").textContent = error.status === 401
          ? "Your session has ended. Sign in from another tab, then press Save again here." : error.message;
      } else showNotice(error.message, "error");
    } finally {
      busy = false;
      buttons.forEach((button) => { button.disabled = false; });
      $("saveButton").textContent = "Save and publish";
      if (catalogue) render();
    }
  }

  // The website is live with this change once its own catalogue is as new as ours
  function waitUntilLive(savedAt, started) {
    clearTimeout(liveCheck);
    liveCheck = setTimeout(async () => {
      const live = await fetch(`data/catalogue.js?t=${Date.now()}`, { cache: "no-store" })
        .then((response) => response.text()).catch(() => "");
      const liveAt = /"updatedAt": "([^"]+)"/.exec(live)?.[1] || "";
      if (liveAt >= savedAt) {
        showNotice("Done. Your change is live on the website.", "success");
        render(); // New photos can load now
      } else if (Date.now() - started > 5 * 60_000) showNotice("The change is saved on GitHub, but the website has not updated yet. Check the latest deployment in Vercel.", "error");
      else waitUntilLive(savedAt, started);
    }, 5000);
  }

  enter().catch((error) => showLogin(error.status === 401 ? "" : error.message));
})();
