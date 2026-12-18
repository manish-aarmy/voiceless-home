/*! Oravow meeting-booking widget — zero dependencies, ~9 KB.
 * Drop-in usage (bundle locally on each site, load with defer):
 *   <script src="/booking-widget.js" defer
 *           data-booking-product="steadyqa"      // steadyqa|hushclass|hookdecode|voiceless|oravow
 *           data-booking-theme="dark"><\/script>  // dark | light | voiceless (or set CSS vars --obw-*)
 * Any element with data-book-meeting opens the modal, e.g.
 *   <button type="button" data-book-meeting>Book a Meeting</button>
 *   <a href="#contact" data-book-meeting data-booking-product="voiceless">Book a Partner Call</a>
 * Programmatic: window.OravowBooking.open({ product: "steadyqa" })
 */
(function () {
  "use strict";
  if (window.OravowBooking) return;
  var script = document.currentScript || document.querySelector("script[data-booking-product]");
  var API = (script && script.getAttribute("data-booking-api")) || "https://intake.assistarmy.in";
  var DEFAULT_PRODUCT = (script && script.getAttribute("data-booking-product")) || "oravow";
  var DEFAULT_THEME = (script && script.getAttribute("data-booking-theme")) || "dark";
  var NAMES = { steadyqa: "SteadyQA", hushclass: "HushClass", hookdecode: "HookDecode", voiceless: "Voiceless", oravow: "Oravow" };
  var IST = "Asia/Kolkata";
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var CSS = "" +
    ".obw-overlay{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(3,6,12,.62);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;transition:opacity .18s ease}" +
    ".obw-overlay.obw-in{opacity:1}" +
    ".obw-overlay[hidden]{display:none}" +
    ".obw{--obw-bg:#0D1117;--obw-surface:#121822;--obw-surface-2:#18202c;--obw-border:rgba(148,163,184,.18);--obw-border-hi:rgba(148,163,184,.36);--obw-text:#F8FAFC;--obw-muted:#94A3B8;--obw-accent:#10B981;--obw-accent-text:#03150E;--obw-danger:#F87171;--obw-radius:18px;--obw-font:inherit;" +
    "position:relative;width:100%;max-width:560px;max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);overflow:auto;background:var(--obw-bg);color:var(--obw-text);border:1px solid var(--obw-border-hi);border-radius:var(--obw-radius);box-shadow:0 30px 80px -20px rgba(0,0,0,.6),0 0 0 1px rgba(255,255,255,.03) inset;font-family:var(--obw-font);font-size:15px;line-height:1.5;transform:translateY(8px) scale(.985);transition:transform .2s cubic-bezier(.2,.8,.2,1);text-align:left}" +
    ".obw-in .obw{transform:none}" +
    ".obw[data-theme=light]{--obw-bg:#FFFFFF;--obw-surface:#F6F7F9;--obw-surface-2:#EEF1F5;--obw-border:rgba(15,23,42,.10);--obw-border-hi:rgba(15,23,42,.2);--obw-text:#0F172A;--obw-muted:#475569;--obw-accent:#4F46E5;--obw-accent-text:#FFFFFF;--obw-danger:#DC2626;box-shadow:0 30px 80px -20px rgba(15,23,42,.35)}" +
    ".obw[data-theme=voiceless]{--obw-bg:#FBF8F1;--obw-surface:#FFFFFF;--obw-surface-2:#F4EFE4;--obw-border:#E2DACB;--obw-border-hi:#CEC3AF;--obw-text:#1B1E23;--obw-muted:#555A62;--obw-accent:#162646;--obw-accent-text:#FFFFFF;--obw-danger:#B8431F;box-shadow:0 30px 80px -20px rgba(22,38,70,.35)}" +
    ".obw *{box-sizing:border-box}" +
    ".obw-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:22px 22px 6px}" +
    ".obw-eyebrow{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--obw-accent)}" +
    ".obw[data-theme=voiceless] .obw-eyebrow{color:#B8431F}" +
    ".obw h2{margin:4px 0 0;font-size:21px;line-height:1.25;font-weight:700;letter-spacing:-.01em;color:var(--obw-text)}" +
    ".obw-sub{margin:6px 0 0;color:var(--obw-muted);font-size:13.5px}" +
    ".obw-x{flex:none;width:40px;height:40px;border-radius:10px;border:1px solid var(--obw-border);background:var(--obw-surface);color:var(--obw-text);font-size:20px;line-height:1;cursor:pointer}" +
    ".obw-x:hover{border-color:var(--obw-border-hi)}" +
    ".obw-body{padding:12px 22px 22px}" +
    ".obw-label{display:block;margin:14px 0 8px;font-size:12.5px;font-weight:600;color:var(--obw-muted)}" +
    ".obw-days{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 8px;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch}" +
    ".obw-day{flex:none;scroll-snap-align:start;min-width:62px;min-height:64px;padding:8px 10px;border-radius:12px;border:1px solid var(--obw-border);background:var(--obw-surface);color:var(--obw-text);cursor:pointer;text-align:center;font:inherit;transition:border-color .15s,background .15s}" +
    ".obw-day small{display:block;font-size:11px;color:var(--obw-muted);text-transform:uppercase;letter-spacing:.05em}" +
    ".obw-day b{display:block;font-size:18px;line-height:1.2}" +
    ".obw-day span{display:block;font-size:11px;color:var(--obw-muted)}" +
    ".obw-day:hover{border-color:var(--obw-border-hi)}" +
    ".obw-day[aria-pressed=true]{border-color:var(--obw-accent);background:var(--obw-surface-2);box-shadow:0 0 0 1px var(--obw-accent) inset}" +
    ".obw-slots{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px;min-height:48px}" +
    ".obw-slot{min-height:44px;padding:6px 8px;border-radius:10px;border:1px solid var(--obw-border);background:var(--obw-surface);color:var(--obw-text);font:600 14px/1.2 inherit;cursor:pointer;transition:border-color .15s,background .15s}" +
    ".obw-slot:hover{border-color:var(--obw-accent)}" +
    ".obw-slot[aria-pressed=true]{background:var(--obw-accent);border-color:var(--obw-accent);color:var(--obw-accent-text)}" +
    ".obw-note{color:var(--obw-muted);font-size:12.5px;margin:8px 0 0}" +
    ".obw-skel{height:44px;border-radius:10px;background:linear-gradient(90deg,var(--obw-surface),var(--obw-surface-2),var(--obw-surface));background-size:200% 100%;animation:obw-sh 1.2s linear infinite}" +
    "@keyframes obw-sh{to{background-position:-200% 0}}" +
    ".obw-grid2{display:grid;grid-template-columns:1fr 1fr;gap:12px}" +
    ".obw-f label{display:block;font-size:12.5px;font-weight:600;color:var(--obw-muted);margin-bottom:6px}" +
    ".obw-f input,.obw-f textarea{width:100%;min-height:44px;padding:10px 12px;border-radius:10px;border:1px solid var(--obw-border-hi);background:var(--obw-surface);color:var(--obw-text);font:inherit;font-size:15px}" +
    ".obw-f textarea{min-height:72px;resize:vertical}" +
    ".obw-f{margin-top:12px}" +
    ".obw :focus-visible{outline:2px solid var(--obw-accent);outline-offset:2px}" +
    ".obw-actions{display:flex;gap:10px;margin-top:18px;flex-wrap:wrap}" +
    ".obw-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 18px;border-radius:11px;border:1px solid var(--obw-border-hi);background:var(--obw-surface);color:var(--obw-text);font:600 14.5px/1 inherit;cursor:pointer;text-decoration:none}" +
    ".obw-btn-primary{flex:1;background:var(--obw-accent);border-color:var(--obw-accent);color:var(--obw-accent-text)}" +
    ".obw-btn[disabled]{opacity:.55;cursor:not-allowed}" +
    ".obw-err{margin:12px 0 0;color:var(--obw-danger);font-size:13.5px;min-height:0}" +
    ".obw-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}" +
    ".obw-ok{text-align:center;padding:10px 0 4px}" +
    ".obw-check{width:56px;height:56px;margin:4px auto 12px;border-radius:50%;display:grid;place-items:center;background:var(--obw-accent);color:var(--obw-accent-text);font-size:28px}" +
    ".obw-id{display:inline-block;margin-top:8px;padding:4px 10px;border-radius:8px;border:1px dashed var(--obw-border-hi);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px;color:var(--obw-muted)}" +
    ".obw-ok .obw-actions{justify-content:center}" +
    "@media (max-width:520px){.obw-overlay{padding:0;align-items:flex-end}.obw{max-width:none;border-radius:18px 18px 0 0;max-height:94dvh}.obw-grid2{grid-template-columns:1fr}.obw-head{padding:18px 16px 4px}.obw-body{padding:10px 16px 18px}}" +
    "@media (prefers-reduced-motion:reduce){.obw-overlay,.obw{transition:none}.obw-skel{animation:none}}";

  var overlay, dlg, state, lastFocus;

  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) { if (k === "class") e.className = attrs[k]; else e.setAttribute(k, attrs[k]); }
    if (html != null) e.innerHTML = html;
    return e;
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  // Next N business days by IST calendar.
  function istToday() {
    var p = new Intl.DateTimeFormat("en-CA", { timeZone: IST, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
    var a = p.split("-");
    return new Date(Date.UTC(+a[0], +a[1] - 1, +a[2]));
  }
  function businessDays(n) {
    var out = [], d = istToday();
    while (out.length < n) {
      var wd = d.getUTCDay();
      if (wd >= 1 && wd <= 5) out.push(d.getUTCFullYear() + "-" + pad(d.getUTCMonth() + 1) + "-" + pad(d.getUTCDate()));
      d = new Date(d.getTime() + 86400000);
    }
    return out;
  }
  function dayParts(ymd) {
    var a = ymd.split("-"), d = new Date(Date.UTC(+a[0], +a[1] - 1, +a[2], 6));
    var f = function (o) { return new Intl.DateTimeFormat(undefined, Object.assign({ timeZone: "UTC" }, o)).format(d); };
    return { wd: f({ weekday: "short" }), dd: f({ day: "numeric" }), mo: f({ month: "short" }) };
  }
  function localTime(iso) { return new Intl.DateTimeFormat(undefined, { hour: "2-digit", minute: "2-digit" }).format(new Date(iso)); }
  function istTime(iso) { return new Intl.DateTimeFormat("en-GB", { timeZone: IST, hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(iso)); }
  function fullWhen(iso) {
    return new Intl.DateTimeFormat(undefined, { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }).format(new Date(iso));
  }
  function istDate(iso) { return new Intl.DateTimeFormat(undefined, { timeZone: IST, weekday: "short", day: "numeric", month: "short" }).format(new Date(iso)); }
  function istSuffix(iso) {
    var local = new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(iso));
    var ist = new Intl.DateTimeFormat("en-CA", { timeZone: IST, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(iso));
    return istTime(iso) + " IST" + (local !== ist ? ", " + istDate(iso) : "");
  }
  function tzName() { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) { return ""; } }
  function isIST() { var t = tzName(); return t === IST || t === "Asia/Calcutta"; }

  function ensureDom() {
    if (overlay) return;
    var st = el("style"); st.textContent = CSS; document.head.appendChild(st);
    overlay = el("div", { "class": "obw-overlay", hidden: "" });
    dlg = el("div", { "class": "obw", role: "dialog", "aria-modal": "true", "aria-labelledby": "obw-title" });
    overlay.appendChild(dlg);
    document.body.appendChild(overlay);
    overlay.addEventListener("mousedown", function (e) { if (e.target === overlay) close(); });
    document.addEventListener("keydown", function (e) {
      if (!overlay || overlay.hidden) return;
      if (e.key === "Escape") { e.preventDefault(); close(); }
      if (e.key === "Tab") trap(e);
    });
  }
  function trap(e) {
    var f = dlg.querySelectorAll('button:not([disabled]),a[href],input:not([type=hidden]),textarea,select,[tabindex]:not([tabindex="-1"])');
    f = Array.prototype.filter.call(f, function (x) { return x.offsetParent !== null && !x.closest(".obw-hp"); });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function open(opts) {
    opts = opts || {};
    ensureDom();
    var product = String(opts.product || DEFAULT_PRODUCT).toLowerCase();
    if (!NAMES[product]) product = "oravow";
    state = { product: product, days: businessDays(10), date: null, slot: null, cache: {} };
    dlg.setAttribute("data-theme", opts.theme || DEFAULT_THEME);
    lastFocus = document.activeElement;
    renderPick();
    overlay.hidden = false;
    document.documentElement.style.overflow = "hidden";
    requestAnimationFrame(function () { overlay.classList.add("obw-in"); });
    var x = dlg.querySelector(".obw-x"); if (x) x.focus();
  }
  function close() {
    if (!overlay || overlay.hidden) return;
    overlay.classList.remove("obw-in");
    var done = function () { overlay.hidden = true; document.documentElement.style.overflow = ""; if (lastFocus && lastFocus.focus) lastFocus.focus(); };
    if (reduceMotion) done(); else setTimeout(done, 160);
  }

  function header(title, sub) {
    return '<div class="obw-head"><div><div class="obw-eyebrow">' + esc(NAMES[state.product]) + ' · 30-min intro call</div>' +
      '<h2 id="obw-title">' + esc(title) + '</h2>' + (sub ? '<p class="obw-sub">' + sub + '</p>' : '') + '</div>' +
      '<button type="button" class="obw-x" aria-label="Close booking">&times;</button></div>';
  }

  function renderPick() {
    var daysHtml = state.days.map(function (d) {
      var p = dayParts(d);
      return '<button type="button" class="obw-day" data-date="' + d + '" aria-pressed="false"><small>' + esc(p.wd) + '</small><b>' + esc(p.dd) + '</b><span>' + esc(p.mo) + '</span></button>';
    }).join("");
    var tz = tzName();
    dlg.innerHTML = header("Book a meeting", "Pick a day and time. Monday–Friday, 10:00–19:00 IST.") +
      '<div class="obw-body">' +
      '<span class="obw-label" id="obw-days-l">Choose a day</span><div class="obw-days" role="group" aria-labelledby="obw-days-l">' + daysHtml + '</div>' +
      '<span class="obw-label" id="obw-slots-l">Available times' + (tz && !isIST() ? ' <span style="font-weight:400">(your time · ' + esc(tz) + ')</span>' : ' <span style="font-weight:400">(IST)</span>') + '</span>' +
      '<div class="obw-slots" role="group" aria-labelledby="obw-slots-l" aria-live="polite"></div>' +
      '<p class="obw-note obw-slotinfo"></p>' +
      '<form class="obw-form" novalidate>' +
      '<div class="obw-grid2"><div class="obw-f"><label for="obw-name">Your name *</label><input id="obw-name" name="name" autocomplete="name" required maxlength="100"></div>' +
      '<div class="obw-f"><label for="obw-email">Work email *</label><input id="obw-email" name="email" type="email" autocomplete="email" required maxlength="160"></div></div>' +
      '<div class="obw-f"><label for="obw-company">Company / organization (optional)</label><input id="obw-company" name="company" autocomplete="organization" maxlength="140"></div>' +
      '<div class="obw-f"><label for="obw-notes">What would you like to discuss? (optional)</label><textarea id="obw-notes" name="notes" maxlength="1500" rows="2"></textarea></div>' +
      '<div class="obw-hp" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div>' +
      '<p class="obw-err" role="alert"></p>' +
      '<div class="obw-actions"><button type="submit" class="obw-btn obw-btn-primary" disabled>Confirm booking</button></div>' +
      '</form></div>';
    dlg.querySelector(".obw-x").addEventListener("click", close);
    dlg.querySelectorAll(".obw-day").forEach(function (b) {
      b.addEventListener("click", function () { selectDay(b.getAttribute("data-date")); });
    });
    dlg.querySelector(".obw-form").addEventListener("submit", submit);
    // Preload the 10 business days in one request, then open on the first day that still has slots.
    var box0 = dlg.querySelector(".obw-slots");
    box0.innerHTML = '<div class="obw-skel"></div><div class="obw-skel"></div><div class="obw-skel"></div><div class="obw-skel"></div>';
    var myState = state;
    fetch(API + "/api/booking/slots?days=10", { credentials: "omit" })
      .then(function (r) { if (!r.ok) throw new Error("slots " + r.status); return r.json(); })
      .then(function (j) {
        if (state !== myState) return;
        (j.days || []).forEach(function (d) { state.cache[d.date] = d.slots || []; });
        var pick = state.days[0];
        for (var i = 0; i < state.days.length; i++) { if ((state.cache[state.days[i]] || []).length) { pick = state.days[i]; break; } }
        selectDay(pick);
        var db = dlg.querySelector('.obw-day[data-date="' + pick + '"]');
        if (db && db.scrollIntoView) db.scrollIntoView({ block: "nearest", inline: "center" });
      })
      .catch(function () { if (state === myState) selectDay(state.days[0]); });
  }

  function selectDay(d) {
    state.date = d; state.slot = null;
    dlg.querySelectorAll(".obw-day").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-date") === d)); });
    updateConfirm();
    var box = dlg.querySelector(".obw-slots");
    if (state.cache[d]) { renderSlots(state.cache[d]); return; }
    box.innerHTML = '<div class="obw-skel"></div><div class="obw-skel"></div><div class="obw-skel"></div><div class="obw-skel"></div>';
    fetch(API + "/api/booking/slots?date=" + encodeURIComponent(d), { credentials: "omit" })
      .then(function (r) { if (!r.ok) throw new Error("slots " + r.status); return r.json(); })
      .then(function (j) { state.cache[d] = j.slots || []; if (state.date === d) renderSlots(state.cache[d]); })
      .catch(function () { if (state.date === d) box.innerHTML = '<p class="obw-note">Could not load available times. Please check your connection and try again.</p>'; });
  }

  function renderSlots(slots) {
    var box = dlg.querySelector(".obw-slots");
    if (!slots.length) { box.innerHTML = '<p class="obw-note">No open times on this day. Please choose another day.</p>'; return; }
    box.innerHTML = slots.map(function (s) {
      var lt = localTime(s.slot_iso), it = istTime(s.slot_iso);
      var label = isIST() ? it : lt;
      return '<button type="button" class="obw-slot" data-slot="' + esc(s.slot_iso) + '" aria-pressed="false" aria-label="' + esc(label + (isIST() ? " IST" : " your time, " + it + " IST")) + '">' + esc(label) + '</button>';
    }).join("");
    box.querySelectorAll(".obw-slot").forEach(function (b) {
      b.addEventListener("click", function () {
        state.slot = b.getAttribute("data-slot");
        box.querySelectorAll(".obw-slot").forEach(function (o) { o.setAttribute("aria-pressed", String(o === b)); });
        var info = dlg.querySelector(".obw-slotinfo");
        info.textContent = "Selected: " + fullWhen(state.slot) + (isIST() ? " IST" : " your time (" + istSuffix(state.slot) + ")") + " · 30 minutes";
        updateConfirm();
      });
    });
  }

  function updateConfirm() {
    var btn = dlg.querySelector(".obw-form .obw-btn-primary");
    if (btn) btn.disabled = !state.slot;
  }

  function submit(e) {
    e.preventDefault();
    var f = e.target, err = dlg.querySelector(".obw-err");
    err.textContent = "";
    var name = f.name.value.trim(), email = f.email.value.trim();
    if (!state.slot) { err.textContent = "Please choose a time."; return; }
    if (!name) { err.textContent = "Please enter your name."; f.name.focus(); return; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { err.textContent = "Please enter a valid email address."; f.email.focus(); return; }
    var btn = f.querySelector(".obw-btn-primary");
    btn.disabled = true; btn.textContent = "Booking…";
    fetch(API + "/api/booking/book", {
      method: "POST", credentials: "omit", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name, email: email, product: state.product, slot_iso: state.slot, company: f.company.value.trim(), notes: f.notes.value.trim(), timezone: tzName(), website: f.website.value })
    }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, status: r.status, j: j }; }); })
      .then(function (res) {
        if (!res.ok || !res.j.ok) {
          btn.disabled = false; btn.textContent = "Confirm booking";
          err.textContent = (typeof res.j.detail === "string" && res.j.detail) || "Could not save your booking. Please try again.";
          if (res.status === 409) { delete state.cache[state.date]; selectDay(state.date); }
          return;
        }
        renderDone(res.j);
      })
      .catch(function () { btn.disabled = false; btn.textContent = "Confirm booking"; err.textContent = "Network error. Please try again."; });
  }

  function renderDone(j) {
    var b = j.booking || {};
    dlg.innerHTML = header("You're booked", "") +
      '<div class="obw-body obw-ok"><div class="obw-check" aria-hidden="true">✓</div>' +
      '<p style="margin:0;font-size:16px"><b>' + esc(fullWhen(b.slot_iso)) + '</b>' + (isIST() ? " IST" : " your time<br><span style=\"color:var(--obw-muted);font-size:13.5px\">" + esc(istSuffix(b.slot_iso))) + '</span></p>' +
      '<p class="obw-note">30-minute intro call with the ' + esc(NAMES[state.product]) + ' team. A confirmation for ' + esc(b.email) + ' is on record.</p>' +
      '<div class="obw-id">Booking ID: ' + esc(j.id) + '</div>' +
      '<div class="obw-actions"><a class="obw-btn obw-btn-primary" href="' + esc(j.ics_url) + '" download>Download .ics</a>' +
      '<a class="obw-btn" href="' + esc(j.gcal_url) + '" target="_blank" rel="noopener noreferrer">Add to Google Calendar</a></div>' +
      '<div class="obw-actions"><button type="button" class="obw-btn obw-close2" style="flex:1">Done</button></div></div>';
    dlg.querySelector(".obw-x").addEventListener("click", close);
    dlg.querySelector(".obw-close2").addEventListener("click", close);
    dlg.querySelector(".obw-close2").focus();
  }

  document.addEventListener("click", function (e) {
    var t = e.target && e.target.closest ? e.target.closest("[data-book-meeting]") : null;
    if (!t) return;
    e.preventDefault();
    open({ product: t.getAttribute("data-booking-product") || DEFAULT_PRODUCT, theme: t.getAttribute("data-booking-theme") || DEFAULT_THEME });
  });

  window.OravowBooking = { open: open, close: close };
})();
