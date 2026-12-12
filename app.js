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
  function renderHome(query) {
    const q = (query || "").toLowerCase().trim();
    const list = COURSES.filter((c) =>
      !q || [c.title, c.description, c.category].join(" ").toLowerCase().includes(q)
    );
    document.title = SITE.name;

    const cards = list.map((c) => {
      const total = (c.lessons || []).length;
      const done = doneSet(c.id).size;
      const pct = total ? Math.round((done / total) * 100) : 0;
      const img = thumb(c.lessons?.[0]?.video);
      return `
        <a class="card" href="?course=${encodeURIComponent(c.id)}">
          ${img ? `<img src="${img}" alt="" loading="lazy">` : ""}
          <div class="card-body">
            ${c.category ? `<span class="tag">${esc(c.category)}</span>` : ""}
            <h2>${esc(c.title)}</h2>
            <p>${esc(c.description)}</p>
            <div class="meta">${total} lesson${total === 1 ? "" : "s"}${done ? ` · ${done} done` : ""}</div>
            ${done ? `<div class="progress" aria-label="${pct}% complete"><span style="width:${pct}%"></span></div>` : ""}
          </div>
        </a>`;
    }).join("");

    app.innerHTML = `
      <section class="hero">
        <h1>${esc(SITE.name)}</h1>
        <p>${esc(SITE.tagline)}</p>
      </section>
      ${list.length ? `<div class="grid">${cards}</div>`
        : `<p class="empty">${q ? `No courses match “${esc(query)}”.` : "No courses yet. Check back soon!"}</p>`}`;
  }

  function renderCourse(course, idx) {
    const lessons = course.lessons || [];
    if (!lessons.length) {
      app.innerHTML = `<a class="back" href="./">← All courses</a><p class="empty">This course has no lessons yet.</p>`;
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
      <a class="back" href="./">← All courses</a>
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

  function route() {
    const params = new URLSearchParams(location.search);
    const cid = params.get("course");
    search.parentElement.querySelector(".search").style.display = cid ? "none" : "";
    if (cid) {
      const course = COURSES.find((c) => c.id === cid);
      if (!course) {
        app.innerHTML = `<a class="back" href="./">← All courses</a><p class="empty">Course not found.</p>`;
        return;
      }
      renderCourse(course, (parseInt(params.get("lesson"), 10) || 1) - 1);
    } else {
      renderHome(search.value);
    }
  }

  // ---------- start ----------
  document.getElementById("brand").textContent = SITE.name;
  search.addEventListener("input", () => renderHome(search.value));
  route();
})();
