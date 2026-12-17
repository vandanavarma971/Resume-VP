const PLACEHOLDER_NOTE = "No entries added yet. Edit assets/data/profile.json and include only verified information.";
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const list = (value) => Array.isArray(value) ? value : [];
const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[character]));
const display = (value, fallback = "") => {
  const clean = typeof value === "string" ? value.trim() : "";
  return clean && !/^\[[^\]]+\]$/.test(clean) ? clean : fallback || clean;
};
const safeUrl = (value) => {
  if (typeof value !== "string" || !value.trim() || /^\[.*\]$/.test(value.trim())) return "";
  try {
    const url = new URL(value, window.location.href);
    if (["https:", "http:", "mailto:"].includes(url.protocol)) return url.href;
  } catch {
    return "";
  }
  return "";
};
const emptyMessage = (message = PLACEHOLDER_NOTE) => `<p class="empty-note">${escapeHTML(message)}</p>`;

function setText(selector, value, fallback) {
  const node = $(selector);
  if (node) node.textContent = display(value, fallback);
}

function renderProfile(profile) {
  const person = profile.personal || {};
  const name = display(person.fullName, "[YOUR FULL NAME]");
  const isPlaceholderName = /^\[[^\]]+\]$/.test(name);
  const parts = isPlaceholderName ? [] : name.split(/\s+/).filter((part) => !/^\[/.test(part));
  const initials = parts.slice(0, 2).map((part) => part.charAt(0)).join("").toUpperCase() || "CE";
  document.title = `${name} — ${display(person.designation, "Civil Engineering Academic")}`;
  $('meta[name="description"]')?.setAttribute("content", `${name}, ${display(person.designation, "Civil Engineering academic")}, ${display(person.department, "Department of Civil Engineering")}. Academic profile template.`);
  setText("#brand-name", name, "[YOUR FULL NAME]");
  setText("#brand-monogram", initials, "CE");
  setText("#hero-title", name, "[YOUR FULL NAME]");
  setText("#hero-department", person.department, "Department of Civil Engineering");
  setText("#hero-scholar", `${display(person.designation, "[YOUR DESIGNATION]")} · ${display(person.institution, "[YOUR INSTITUTION]")}`);
  setText("#hero-intro", person.introduction, "[Write a concise professional introduction: your role, academic focus, and the contribution you hope to make.]");
  setText("#hero-institution", person.institution, "[YOUR INSTITUTION]");
  setText("#hero-location", person.location, "[CITY, COUNTRY]");
  setText("#hero-email", person.email, "[YOUR EMAIL]");
  setText("#about-biography", person.biography, "[Add your biography: academic background, professional journey, teaching philosophy, research interests, areas of expertise, and academic objectives.]");
  setText("#contact-intro", person.contactIntroduction, "[Invite students, researchers, institutions, and collaborators to connect.]");
  setText("#contact-address", person.institutionAddress, "[YOUR INSTITUTION], [DEPARTMENT], [ADDRESS]");
  setText("#footer-name", name, "[YOUR FULL NAME]");

  const photo = $("#profile-photo");
  const photoPath = safeUrl(person.photo);
  if (photoPath && photo) {
    photo.src = photoPath;
    photo.alt = person.photoAlt || "Professional profile photograph";
  }

  const email = display(person.email);
  const emailAddress = email && !email.includes("[") && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : "";
  const heroEmail = $("#hero-email");
  if (emailAddress && heroEmail) {
    heroEmail.replaceChildren(Object.assign(document.createElement("a"), { href: `mailto:${emailAddress}`, textContent: emailAddress }));
  }
  const contactEmail = $("#contact-email");
  const contactButton = $("#contact-email-button");
  if (emailAddress && contactEmail && contactButton) {
    contactEmail.textContent = emailAddress;
    contactButton.href = `mailto:${emailAddress}`;
    contactButton.hidden = false;
  }

  renderTags("#expertise-list", list(person.expertise), "Add only areas you can substantiate in assets/data/profile.json.");
  renderEducation(list(profile.education));
  renderExperience(list(profile.experience));
  renderTeaching(profile.teaching || {});
  renderResearch(profile.research || {});
  renderPublications(profile);
  renderConferences(list(profile.conferences));
  renderWorkshops(list(profile.workshops));
  renderSkills(list(profile.skills));
  renderCertifications(list(profile.certifications));
  renderAchievements(list(profile.achievements));
  renderProjects(list(profile.projects));
  renderMemberships(list(profile.memberships));
  renderGallery(list(profile.gallery));
  renderSocial(person.social || {});
}

function renderTags(selector, values, note) {
  const target = $(selector);
  if (!target) return;
  target.innerHTML = values.length
    ? values.map((value) => `<span class="tag">${escapeHTML(typeof value === "string" ? value : value.name || "")}</span>`).join("")
    : emptyMessage(note);
}

function renderEducation(items) {
  const target = $("#education-list");
  if (!target) return;
  target.innerHTML = items.length ? items.map((item) => `
    <article class="timeline-item">
      <div class="timeline-date">${escapeHTML(item.year || "[YEAR]")}${item.grade ? ` · ${escapeHTML(item.grade)}` : ""}</div>
      <div class="timeline-body">
        <h3>${escapeHTML(item.degree || "[DEGREE]")}</h3>
        <p class="timeline-meta">${escapeHTML(item.specialization || "[SPECIALIZATION]")} · ${escapeHTML(item.institution || "[UNIVERSITY / INSTITUTION]")}</p>
        ${item.thesis ? `<p class="timeline-detail"><strong>Thesis:</strong> ${escapeHTML(item.thesis)}</p>` : ""}
      </div>
    </article>`).join("") : emptyMessage();
}

function renderExperience(items) {
  const target = $("#experience-list");
  if (!target) return;
  target.innerHTML = items.length ? items.map((item, index) => {
    const responsibilities = [item.responsibilities, item.teaching, item.research, item.administration]
      .filter(Boolean).map((text) => `<li>${escapeHTML(text)}</li>`).join("");
    return `<details class="experience-item"${index === 0 ? " open" : ""}>
      <summary class="experience-summary">
        <span class="experience-period">${escapeHTML(item.period || "[PERIOD]")}</span>
        <span class="experience-main"><h3>${escapeHTML(item.designation || "[DESIGNATION]")}</h3><span class="role-org">${escapeHTML(item.institution || "[INSTITUTION]")} · ${escapeHTML(item.department || "[DEPARTMENT]")}</span></span>
        <span class="expand-icon" aria-hidden="true">+</span>
      </summary>
      ${responsibilities ? `<div class="experience-detail"><ul>${responsibilities}</ul></div>` : `<div class="experience-detail">${emptyMessage("Add verified responsibilities, teaching, research, or service contributions.")}</div>`}
    </details>`;
  }).join("") : emptyMessage();
}

function renderTeaching(categories) {
  const target = $("#teaching-list");
  if (!target) return;
  const entries = Object.entries(categories);
  target.innerHTML = entries.length ? entries.map(([category, subjects]) => `
    <article class="teaching-card">
      <h3>${escapeHTML(category)}</h3>
      ${list(subjects).length
        ? `<ul>${list(subjects).map((subject) => {
          const item = typeof subject === "string" ? { name: subject } : subject;
          const courseMeta = [item.level, item.academicYear, item.semester].filter(Boolean).join(" · ");
          const resources = list(item.resources).map((resource) => {
            const entry = typeof resource === "string" ? { url: resource, label: "Resource ↗" } : resource;
            return renderLink(entry.url, entry.label || "Resource ↗");
          }).filter(Boolean).join(" ");
          return `<li><strong>${escapeHTML(item.name || "[SUBJECT]")}</strong>${courseMeta ? ` <span>(${escapeHTML(courseMeta)})</span>` : ""}${item.description ? `<br>${escapeHTML(item.description)}` : ""}${resources ? `<br>${resources}` : ""}</li>`;
        }).join("")}</ul>`
        : `<p class="empty-note">Add courses actually taught.</p>`}
    </article>`).join("") : emptyMessage();
}

function renderResearch(research) {
  const target = $("#research-list");
  if (!target) return;
  const interests = list(research.interests);
  target.innerHTML = interests.length ? interests.map((item, index) => `
    <article class="research-card">
      <span class="research-index">${String(index + 1).padStart(2, "0")}</span>
      <h3>${escapeHTML(item.title || "[YOUR RESEARCH AREA]")}</h3>
      <p>${escapeHTML(item.description || "Replace this prompt with a genuine research interest.")}</p>
    </article>`).join("") : emptyMessage();
  setText("#research-statement", research.statement, "[Add a short statement describing your research direction, methods, and intended impact.]");
}

function renderPublications(profile) {
  const categorySelect = $("#publication-category");
  const yearSelect = $("#publication-year");
  const categoryOptions = list(profile.publicationCategories);
  const publications = list(profile.publications);
  categorySelect.innerHTML = `<option value="">All categories</option>${categoryOptions.map((category) => `<option value="${escapeHTML(category)}">${escapeHTML(category)}</option>`).join("")}`;
  const years = [...new Set(publications.map((item) => String(item.year || "")).filter(Boolean))].sort((a, b) => b.localeCompare(a));
  yearSelect.innerHTML = `<option value="">All years</option>${years.map((year) => `<option value="${escapeHTML(year)}">${escapeHTML(year)}</option>`).join("")}`;
  const update = () => {
    const category = categorySelect.value;
    const year = yearSelect.value;
    const filtered = publications.filter((item) => (!category || item.category === category) && (!year || String(item.year) === year));
    $("#publication-count").textContent = `${filtered.length} ${filtered.length === 1 ? "publication" : "publications"}`;
    $("#publication-list").innerHTML = filtered.length ? filtered.map((item) => {
      const citation = [item.authors, item.venue, item.volume ? `Vol. ${item.volume}` : "", item.issue ? `Issue ${item.issue}` : "", item.pages ? `pp. ${item.pages}` : "", item.publisher].filter(Boolean).join(" · ");
      const url = safeUrl(item.url);
      const doiValue = item.doi ? String(item.doi) : "";
      const doi = doiValue ? safeUrl(/^https?:\/\//i.test(doiValue) ? doiValue : `https://doi.org/${doiValue}`) : "";
      return `<article class="publication-entry">
        <div class="publication-year">${escapeHTML(item.year || "[YEAR]")}</div>
        <div><h3>${escapeHTML(item.title || "[PUBLICATION TITLE]")}</h3>
          <p class="publication-meta">${escapeHTML(item.category || "[CATEGORY]")}${citation ? ` · ${escapeHTML(citation)}` : ""}</p>
          <div class="publication-links">${url ? `<a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">Publication ↗</a>` : ""}${doi ? `<a href="${escapeHTML(doi)}" target="_blank" rel="noopener noreferrer">DOI ↗</a>` : ""}</div>
        </div>
      </article>`;
    }).join("") : emptyMessage(publications.length ? "No publications match these filters." : "No publications added yet. Add verified citations to assets/data/profile.json.");
  };
  categorySelect.addEventListener("change", update);
  yearSelect.addEventListener("change", update);
  update();
}

function renderConferences(items) {
  const format = $("#conference-type");
  const role = $("#conference-role");
  const target = $("#conference-list");
  const update = () => {
    const filtered = items.filter((item) => (!format.value || item.type === format.value) && (!role.value || item.participation === role.value));
    $("#conference-count").textContent = `${filtered.length} ${filtered.length === 1 ? "event" : "events"}`;
    target.innerHTML = filtered.length ? filtered.map((item) => `
      <article class="info-card">
        <div class="card-meta"><span>${escapeHTML(item.type || "[NATIONAL / INTERNATIONAL]")}</span><span>${escapeHTML(item.date || "[DATE / YEAR]")}</span></div>
        ${safeUrl(item.image) ? `<img class="card-photo" src="${escapeHTML(safeUrl(item.image))}" alt="${escapeHTML(item.imageAlt || "Conference or seminar image")}" loading="lazy">` : ""}
        <h3>${escapeHTML(item.title || "[CONFERENCE / SEMINAR TITLE]")}</h3>
        <p>${escapeHTML(item.organizer || "[ORGANIZING INSTITUTION]")}${item.venue ? ` · ${escapeHTML(item.venue)}` : ""}</p>
        <p>${escapeHTML(item.participation || "[PARTICIPATION TYPE]")}${item.paperTitle ? ` · ${escapeHTML(item.paperTitle)}` : ""}</p>
        ${item.certificate ? renderLink(item.certificate, "Certificate ↗") : ""}
      </article>`).join("") : emptyMessage(items.length ? "No events match these filters." : "No conference or seminar entries added yet.");
  };
  format.addEventListener("change", update);
  role.addEventListener("change", update);
  update();
}

function renderLink(value, label) {
  const href = safeUrl(value);
  return href ? `<a href="${escapeHTML(href)}" target="_blank" rel="noopener noreferrer">${escapeHTML(label)}</a>` : "";
}

function renderWorkshops(items) {
  const target = $("#workshop-list");
  if (!target) return;
  target.innerHTML = items.length ? items.map((item) => `
    <article class="info-card">
      <div class="card-meta"><span>${escapeHTML(item.type || "[FDP / STTP / WORKSHOP]")}</span><span>${escapeHTML(item.year || "[YEAR]")}</span></div>
      <h3>${escapeHTML(item.title || "[PROGRAMME TITLE]")}</h3>
      <p>${escapeHTML(item.organizer || "[ORGANIZER]")}${item.duration ? ` · ${escapeHTML(item.duration)}` : ""}</p>
      ${renderLink(item.certificate, "Certificate ↗")}
    </article>`).join("") : emptyMessage();
}

function renderSkills(items) {
  const target = $("#skills-list");
  if (!target) return;
  target.innerHTML = items.length ? items.map((item) => {
    const skill = typeof item === "string" ? { name: item } : item;
    return `<span class="skill-chip">${escapeHTML(skill.name || "[SKILL]")}${skill.level ? `<span>${escapeHTML(skill.level)}</span>` : ""}</span>`;
  }).join("") : emptyMessage();
}

function renderCertifications(items) {
  const target = $("#certification-list");
  if (!target) return;
  target.innerHTML = items.length ? items.map((item) => `
    <div class="simple-item"><div><strong>${escapeHTML(item.name || "[CERTIFICATION]")}</strong><span>${escapeHTML(item.issuer || "[ISSUING ORGANIZATION]")}${item.year ? ` · ${escapeHTML(item.year)}` : ""}</span></div>${renderLink(item.url, "Certificate ↗")}</div>`).join("") : emptyMessage();
}

function renderAchievements(items) {
  const target = $("#achievement-list");
  if (!target) return;
  target.innerHTML = items.length ? items.map((item) => `
    <article class="info-card">
      <div class="card-meta"><span>${escapeHTML(item.type || "[AWARD / RECOGNITION]")}</span><span>${escapeHTML(item.year || "[YEAR]")}</span></div>
      <h3>${escapeHTML(item.title || "[ACHIEVEMENT TITLE]")}</h3>
      <p>${escapeHTML(item.organization || "[AWARDING ORGANIZATION]")}${item.description ? ` · ${escapeHTML(item.description)}` : ""}</p>
      ${renderLink(item.url, "Details ↗")}
    </article>`).join("") : emptyMessage();
}

function renderProjects(items) {
  const target = $("#project-list");
  if (!target) return;
  target.innerHTML = items.length ? items.map((item) => `
    <article class="project-entry">
      <div>${safeUrl(item.image) ? `<img class="project-photo" src="${escapeHTML(safeUrl(item.image))}" alt="${escapeHTML(item.imageAlt || "Research project image")}" loading="lazy">` : ""}<h3>${escapeHTML(item.title || "[PROJECT TITLE]")}</h3><p>${escapeHTML(item.fundingAgency || "[FUNDING AGENCY]")}</p></div>
      <div class="project-detail"><p>${escapeHTML(item.objectives || "[Research objectives and outcomes]")}</p>
        <div class="project-facts"><span>Role: ${escapeHTML(item.role || "[ROLE]")}</span><span>Duration: ${escapeHTML(item.duration || "[DURATION]")}</span>${item.outcomes ? `<span>Outcomes: ${escapeHTML(item.outcomes)}</span>` : ""}</div>
      </div>
    </article>`).join("") : emptyMessage();
}

function renderMemberships(items) {
  const target = $("#membership-list");
  if (!target) return;
  target.innerHTML = items.length ? items.map((item) => `
    <div class="membership-item"><div><strong>${escapeHTML(item.organization || "[PROFESSIONAL ASSOCIATION]")}</strong><span>${escapeHTML(item.grade || "[MEMBERSHIP GRADE]")}${item.number ? ` · ${escapeHTML(item.number)}` : ""}</span></div>${item.year ? `<span>${escapeHTML(item.year)}</span>` : ""}</div>`).join("") : emptyMessage();
}

function renderGallery(items) {
  const target = $("#gallery-list");
  if (!target) return;
  let lastGalleryButton;
  target.innerHTML = items.length ? items.map((item) => {
    const src = safeUrl(item.image);
    if (!src) return "";
    return `<figure class="gallery-item">
      <button class="gallery-button" type="button" data-image="${escapeHTML(src)}" data-caption="${escapeHTML(item.caption || item.title || "Academic portfolio image")}">
        <img src="${escapeHTML(src)}" alt="${escapeHTML(item.alt || item.title || "Academic portfolio image")}" loading="lazy">
      </button>
      <figcaption><strong>${escapeHTML(item.title || "[IMAGE TITLE]")}</strong>${escapeHTML(item.caption || "")}</figcaption>
    </figure>`;
  }).join("") || emptyMessage("Add image paths and captions to the gallery array in assets/data/profile.json.") : emptyMessage("No gallery images added yet. Add images you have permission to publish.");
  target.addEventListener("click", (event) => {
    const button = event.target.closest("[data-image]");
    if (!button) return;
    lastGalleryButton = button;
    const dialog = $("#gallery-lightbox");
    $("#lightbox-image").src = button.dataset.image;
    $("#lightbox-image").alt = button.querySelector("img")?.alt || "";
    $("#lightbox-caption").textContent = button.dataset.caption || "";
    dialog.showModal();
  });
}

function renderSocial(profiles) {
  const target = $("#social-links");
  if (!target) return;
  const links = Object.entries(profiles).filter(([, url]) => safeUrl(url));
  target.innerHTML = links.length
    ? links.map(([name, url]) => `<a href="${escapeHTML(safeUrl(url))}" target="_blank" rel="noopener noreferrer">${escapeHTML(name)} ↗</a>`).join("")
    : `<span class="empty-note">Add optional public profile links in the profile data.</span>`;
}

function initializeControls() {
  const menuButton = $(".menu-toggle");
  const navigation = $("#primary-navigation");
  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!open));
    navigation.classList.toggle("is-open", !open);
  });
  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuButton.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      menuButton.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
      menuButton.focus();
    }
  });

  $(".print-button").addEventListener("click", () => window.print());
  const backToTop = $(".back-to-top");
  const updateBackToTop = () => backToTop.classList.toggle("is-visible", window.scrollY > 420);
  window.addEventListener("scroll", updateBackToTop, { passive: true });
  updateBackToTop();
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  const dialog = $("#gallery-lightbox");
  $(".lightbox-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    $("#lightbox-image").src = "";
    lastGalleryButton?.focus();
  });

  const sections = $$(".section-anchor[id]");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        $$(".primary-nav a").forEach((link) => {
          if (link.hash === `#${entry.target.id}`) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    sections.forEach((section) => observer.observe(section));
  }
  $("#current-year").textContent = String(new Date().getFullYear());
}

initializeControls();
fetch("assets/data/profile.json")
  .then((response) => {
    if (!response.ok) throw new Error(`Profile data request failed with ${response.status}`);
    return response.json();
  })
  .then(renderProfile)
  .catch((error) => {
    console.error("Could not load academic portfolio profile data.", error);
    $("#load-error").hidden = false;
  });
