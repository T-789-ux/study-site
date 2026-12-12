// StudyHub app. You don't need to edit this file — add courses in courses.js.
(function () {
  "use strict";

  const app = document.getElementById("app");
  const search = document.getElementById("search");

  // ---------- helpers ----------
  function esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, (c) => (
      { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
    ));
  }

  // Get the 11-character video id from any common YouTube link.
  function videoId(link) {
    const s = String(link || "").trim();
    if (/^[\w-]{11}$/.test(s)) return s;
    const m = s.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/|\/v\/)([\w-]{11})/);
    return m ? m[1] : null;
  }

  // Optional start time from links like ?t=90 or ?t=1m30s
  function startSeconds(link) {
    const m = String(link || "").match(/[?&](?:t|start)=([\dhms]+)/);
    if (!m) return 0;
    const v = m[1];
    if (/^\d+$/.test(v)) return +v;
    const p = v.match(/(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?/);
    return (+(p[1] || 0)) * 3600 + (+(p[2] || 0)) * 60 + (+(p[3] || 0));
  }

  function thumb(link) {
    const id = videoId(link);
    return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : "";
  }

  // ---------- progress (saved on this device only) ----------
  const KEY = "studyhub-progress";
  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
  }
  function saveProgress(p) {
    try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* private mode */ }
  }
  function doneSet(courseId) {
    return new Set(loadProgress()[courseId] || []);
  }
  function toggleDone(courseId, idx) {
    const p = loadProgress();
    const s = new Set(p[courseId] || []);
    s.has(idx) ? s.delete(idx) : s.add(idx);
    p[courseId] = [...s];
    saveProgress(p);
  }

  // ---------- views ----------
  const OTHER = "Other";
  const subjectOf = (c) => (c.category || "").trim() || OTHER;
  const subjectLink = (name) => `?subject=${encodeURIComponent(name)}`;

  // Subjects in the order they first appear in courses.js
  function subjects() {
    const map = new Map();
    COURSES.forEach((c) => {
      const s = subjectOf(c);
      if (!map.has(s)) map.set(s, []);
      map.get(s).push(c);
    });
    return map;
  }

  function courseCard(c) {
    const total = (c.lessons || []).length;
    const done = doneSet(c.id).size;
    const pct = total ? Math.round((done / total) * 100) : 0;
    const img = thumb(c.lessons?.[0]?.video);
    return `
      <a class="card" href="?course=${encodeURIComponent(c.id)}">
        ${img ? `<img src="${img}" alt="" loading="lazy">` : ""}
        <div class="card-body">
          <span class="tag">${esc(subjectOf(c))}</span>
          <h2>${esc(c.title)}</h2>
          <p>${esc(c.description)}</p>
          <div class="meta">${total} lesson${total === 1 ? "" : "s"}${done ? ` · ${done} done` : ""}</div>
          ${done ? `<div class="progress" aria-label="${pct}% complete"><span style="width:${pct}%"></span></div>` : ""}
        </div>
      </a>`;
  }

  function subjectCard(name, courses) {
    const lessons = courses.reduce((n, c) => n + (c.lessons || []).length, 0);
    const titles = courses.slice(0, 3).map((c) => esc(c.title)).join(" · ");
    return `
      <a class="card subject" href="${subjectLink(name)}">
        <div class="card-body">
          <div class="subject-initial" aria-hidden="true">${esc(name.charAt(0).toUpperCase())}</div>
          <h2>${esc(name)}</h2>
          <p>${titles}${courses.length > 3 ? " …" : ""}</p>
          <div class="meta">${courses.length} course${courses.length === 1 ? "" : "s"} · ${lessons} lesson${lessons === 1 ? "" : "s"}</div>
        </div>
      </a>`;
  }

  function hero(title, sub) {
    return `<section class="hero"><h1>${esc(title)}</h1>${sub ? `<p>${esc(sub)}</p>` : ""}</section>`;
  }

  function renderHome(query) {
    const q = (query || "").toLowerCase().trim();
    document.title = SITE.name;

    // While searching, show matching courses from every subject
    if (q) {
      const list = COURSES.filter((c) =>
        [c.title, c.description, subjectOf(c)].join(" ").toLowerCase().includes(q));
      app.innerHTML = hero(SITE.name, SITE.tagline) + (list.length
        ? `<h2 class="section-title">Results</h2><div class="grid">${list.map(courseCard).join("")}</div>`
        : `<p class="empty">No courses match “${esc(query)}”.</p>`);
      return;
    }

    const subs = subjects();
    app.innerHTML = hero(SITE.name, SITE.tagline) + (subs.size
      ? `<h2 class="section-title">Subjects</h2><div class="grid">${[...subs].map(([n, cs]) => subjectCard(n, cs)).join("")}</div>`
      : `<p class="empty">No courses yet. Check back soon!</p>`);
  }

  function renderSubject(name) {
    const courses = subjects().get(name);
    document.title = `${name} · ${SITE.name}`;
    if (!courses) {
      app.innerHTML = `<a class="back" href="./">← All subjects</a><p class="empty">Subject not found.</p>`;
      return;
    }
    app.innerHTML = `
      <a class="back" href="./">← All subjects</a>
      ${hero(name, `${courses.length} course${courses.length === 1 ? "" : "s"}`)}
      <div class="grid">${courses.map(courseCard).join("")}</div>`;
  }

  function renderCourse(course, idx) {
    const lessons = course.lessons || [];
    if (!lessons.length) {
      app.innerHTML = `<a class="back" href="${subjectLink(subjectOf(course))}">← ${esc(subjectOf(course))}</a><p class="empty">This course has no lessons yet.</p>`;
      return;
    }
    idx = Math.min(Math.max(idx, 0), lessons.length - 1);
    const lesson = lessons[idx];
    const id = videoId(lesson.video);
    const start = startSeconds(lesson.video);
    const done = doneSet(course.id);
    const link = (i) => `?course=${encodeURIComponent(course.id)}&lesson=${i + 1}`;
    document.title = `${lesson.title} · ${course.title} · ${SITE.name}`;

    const player = id
      ? `<iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1${start ? `&start=${start}` : ""}"
           title="${esc(lesson.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
           referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`
      : `<p class="empty" style="color:#fff">This lesson's YouTube link isn't valid. Check it in courses.js.</p>`;

    const items = lessons.map((l, i) => `
      <li><a href="${link(i)}" class="${i === idx ? "active" : ""} ${done.has(i) ? "completed" : ""}" ${i === idx ? 'aria-current="true"' : ""}>
        <span class="num">${done.has(i) ? "✓" : String(i + 1).padStart(2, "0")}</span><span>${esc(l.title)}</span>
      </a></li>`).join("");

    app.innerHTML = `
      <a class="back" href="${subjectLink(subjectOf(course))}">← ${esc(subjectOf(course))}</a>
      <div class="course-layout">
        <section>
          <div class="player">${player}</div>
          <h2 class="lesson-title">${esc(lesson.title)}</h2>
          <div class="meta">${esc(course.title)} · Lesson ${idx + 1} of ${lessons.length}</div>
          ${lesson.notes ? `<p>${esc(lesson.notes)}</p>` : ""}
          <div class="controls">
            <a class="btn" href="${link(idx - 1)}" aria-disabled="${idx === 0}">← Previous</a>
            <button class="btn ${done.has(idx) ? "done" : ""}" id="mark">${done.has(idx) ? "✓ Completed" : "Mark as done"}</button>
            <a class="btn primary" href="${link(idx + 1)}" aria-disabled="${idx === lessons.length - 1}">Next lesson →</a>
          </div>
        </section>
        <aside class="lessons">
          <h3>${esc(course.title)}</h3>
          <ol>${items}</ol>
        </aside>
      </div>`;

    document.getElementById("mark").addEventListener("click", () => {
      toggleDone(course.id, idx);
      renderCourse(course, idx);
    });
    app.querySelector(".lessons a.active")?.scrollIntoView({ block: "nearest" });
  }

  // Subject menu at the top of every page
  function renderNav(current) {
    const nav = document.getElementById("subject-nav");
    const items = [["All", "./", !current]].concat(
      [...subjects().keys()].map((n) => [n, subjectLink(n), n === current]));
    nav.innerHTML = items.map(([label, href, active]) =>
      `<a href="${href}" class="${active ? "active" : ""}" ${active ? 'aria-current="page"' : ""}>${esc(label)}</a>`
    ).join("");
    nav.querySelector(".active")?.scrollIntoView({ block: "nearest", inline: "center" });
  }

  function route() {
    const params = new URLSearchParams(location.search);
    const cid = params.get("course");
    const subject = params.get("subject");
    const course = cid && COURSES.find((c) => c.id === cid);
    renderNav(course ? subjectOf(course) : subject);
    search.style.display = cid || subject ? "none" : "";
    if (cid) {
      if (!course) {
        app.innerHTML = `<a class="back" href="./">← All subjects</a><p class="empty">Course not found.</p>`;
        return;
      }
      renderCourse(course, (parseInt(params.get("lesson"), 10) || 1) - 1);
    } else if (subject) {
      renderSubject(subject);
    } else {
      renderHome(search.value);
    }
  }

  // ---------- start ----------
  document.getElementById("brand").textContent = SITE.name;
  search.addEventListener("input", () => renderHome(search.value));
  route();
})();
