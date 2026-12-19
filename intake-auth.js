/* Voiceless · Civi — Persistent Auth & Pilot/NGO Intake (backed by the persistent intake service) */
(function () {
  "use strict";
  const API_BASE = "https://intake.assistarmy.in/api/v1/voiceless";
  const TOK_KEY = "voiceless_auth_token";
  const esc = (s) =>
    String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const getTok = () => { try { return localStorage.getItem(TOK_KEY) || ""; } catch { return ""; } };
  const setTok = (t) => { try { if (t) localStorage.setItem(TOK_KEY, t); else localStorage.removeItem(TOK_KEY); } catch {} };

  // Inject minimal scoped styles matching Voiceless civic aesthetic
  const style = document.createElement("style");
  style.textContent = `
    .vl-auth-btn{background:#162646;color:#fff;border:1px solid rgba(22,38,70,.25);padding:7px 13px;border-radius:999px;font:600 13px/1 'Instrument Sans',system-ui,sans-serif;cursor:pointer;white-space:nowrap}
    .vl-auth-btn:hover{background:#1f3561}
    .vl-user-pill{display:inline-flex;align-items:center;gap:8px;padding:6px 11px;border-radius:999px;background:#eef3fb;border:1px solid #c5d4ee;color:#162646;font:600 12.5px/1 'Instrument Sans',system-ui,sans-serif}
    .vl-user-pill button{background:none;border:none;color:#475569;text-decoration:underline;cursor:pointer;font-size:12px}
    .vl-intake-band{max-width:1040px;margin:28px auto 8px;padding:24px;border-radius:18px;background:linear-gradient(180deg,#ffffff,#f7f9fc);border:1px solid #d7e1ef;box-shadow:0 12px 32px rgba(22,38,70,.08)}
    .vl-intake-grid{display:grid;grid-template-columns:1fr 1.15fr;gap:24px;align-items:start}
    .vl-intake-band h2{font-family:'Fraunces',Georgia,serif;color:#162646;margin:4px 0 8px;font-size:24px;line-height:1.2}
    .vl-intake-band p.vl-sub{color:#475569;font-size:14.5px;line-height:1.55;margin:0 0 10px}
    .vl-eyebrow{font-family:'IBM Plex Mono',monospace;font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#14532d}
    .vl-row2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
    .vl-f{display:flex;flex-direction:column;gap:5px;margin-bottom:12px}
    .vl-f label{font-size:12.5px;font-weight:600;color:#1e293b}
    .vl-f input,.vl-f select,.vl-f textarea{width:100%;box-sizing:border-box;font:inherit;font-size:14.5px;padding:10px 12px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;color:#0f172a}
    .vl-f input:focus,.vl-f select:focus,.vl-f textarea:focus{outline:2px solid rgba(20,83,45,.25);border-color:#14532d}
    .vl-submit{width:100%;padding:12px 16px;border:none;border-radius:10px;background:#14532d;color:#fff;font:700 15px/1.2 'Instrument Sans',system-ui,sans-serif;cursor:pointer}
    .vl-submit:hover{background:#166534}
    .vl-msg{margin-top:10px;font-size:14px;line-height:1.45;min-height:20px}
    .vl-msg.ok{color:#14532d;font-weight:600}
    .vl-msg.err{color:#b91c1c;font-weight:600}
    .vl-modal-bg{position:fixed;inset:0;background:rgba(15,23,42,.62);backdrop-filter:blur(6px);display:none;align-items:center;justify-content:center;z-index:120;padding:16px}
    .vl-modal-bg.open{display:flex}
    .vl-modal{width:100%;max-width:420px;background:#fff;border:1px solid #d7e1ef;border-radius:16px;padding:24px;box-shadow:0 24px 60px rgba(15,23,42,.3);position:relative;color:#0f172a}
    .vl-modal-x{position:absolute;top:12px;right:12px;background:none;border:none;font-size:22px;color:#64748b;cursor:pointer;padding:4px 8px}
    .vl-tabs{display:flex;gap:8px;margin:10px 0 16px;border-bottom:1px solid #e2e8f0;padding-bottom:10px}
    .vl-tab{background:none;border:none;padding:6px 12px;border-radius:7px;font-weight:600;font-size:14px;color:#64748b;cursor:pointer}
    .vl-tab.active{background:#e7f3ec;color:#14532d}
    @media(max-width:780px){.vl-intake-grid,.vl-row2{grid-template-columns:1fr}}
  `;
  document.head.appendChild(style);

  // Build Auth Modal once
  const modalWrap = document.createElement("div");
  modalWrap.className = "vl-modal-bg";
  modalWrap.id = "vlAuthModal";
  modalWrap.setAttribute("role", "dialog");
  modalWrap.setAttribute("aria-modal", "true");
  modalWrap.setAttribute("aria-label", "Voiceless Account Sign In or Create Account");
  modalWrap.innerHTML = `
    <div class="vl-modal">
      <button type="button" class="vl-modal-x" id="vlAuthClose" aria-label="Close">&times;</button>
      <div class="vl-eyebrow">VOICELESS · CIVI ACCOUNT</div>
      <div class="vl-tabs">
        <button type="button" class="vl-tab active" data-vltab="login">Sign In</button>
        <button type="button" class="vl-tab" data-vltab="signup">Create Account</button>
      </div>
      <form id="vlAuthForm" novalidate>
        <div class="vl-f" id="vlNameWrap" style="display:none"><label for="vla-name">Full name</label><input id="vla-name" name="name" type="text" placeholder="Priya Nair" autocomplete="name"></div>
        <div class="vl-f" id="vlOrgWrap" style="display:none"><label for="vla-org">Organization / NGO / District (optional)</label><input id="vla-org" name="organization" type="text" placeholder="Bengaluru Legal Aid"></div>
        <div class="vl-f"><label for="vla-email">Email address</label><input id="vla-email" name="email" type="email" required placeholder="priya@example.org" autocomplete="email"></div>
        <div class="vl-f"><label for="vla-pass">Password (8+ chars)</label><input id="vla-pass" name="password" type="password" required minlength="8" placeholder="••••••••" autocomplete="current-password"></div>
        <button type="submit" class="vl-submit" id="vlAuthSubmit">Sign In</button>
        <div class="vl-msg" id="vlAuthMsg" role="status" aria-live="polite"></div>
      </form>
    </div>
  `;
  document.body.appendChild(modalWrap);

  let mode = "login";
  const slot = document.getElementById("vlAuthSlot");
  const aForm = document.getElementById("vlAuthForm");
  const aMsg = document.getElementById("vlAuthMsg");
  const nameW = document.getElementById("vlNameWrap");
  const orgW = document.getElementById("vlOrgWrap");
  const subBtn = document.getElementById("vlAuthSubmit");

  function setMode(m) {
    mode = m;
    modalWrap.querySelectorAll("[data-vltab]").forEach((b) => b.classList.toggle("active", b.dataset.vltab === m));
    nameW.style.display = m === "signup" ? "flex" : "none";
    orgW.style.display = m === "signup" ? "flex" : "none";
    subBtn.textContent = m === "signup" ? "Create Account" : "Sign In";
    aMsg.textContent = "";
    aMsg.className = "vl-msg";
  }
  function openModal(m) { setMode(m || "login"); modalWrap.classList.add("open"); }
  function closeModal() { modalWrap.classList.remove("open"); }

  function renderUser(user) {
    if (!slot) return;
    if (user) {
      slot.innerHTML = '<span class="vl-user-pill"><span>' + esc(user.name || user.email) + '</span><button type="button" id="vlBtnLogout">Sign out</button></span>';
      const lo = document.getElementById("vlBtnLogout");
      if (lo) lo.addEventListener("click", async () => {
        const tok = getTok();
        await fetch(API_BASE + "/auth/logout", { method: "POST", headers: tok ? { Authorization: "Bearer " + tok } : {} }).catch(() => {});
        setTok("");
        renderUser(null);
      });
      document.querySelectorAll('input[name="email"]').forEach((el) => { if (!el.value) el.value = user.email || ""; });
      document.querySelectorAll('input[name="name"]').forEach((el) => { if (!el.value) el.value = user.name || ""; });
    } else {
      slot.innerHTML = '<button type="button" class="vl-auth-btn" id="vlBtnOpenAuth">Sign In</button>';
      const bo = document.getElementById("vlBtnOpenAuth");
      if (bo) bo.addEventListener("click", () => openModal("login"));
    }
  }

  modalWrap.querySelectorAll("[data-vltab]").forEach((b) => b.addEventListener("click", () => setMode(b.dataset.vltab)));
  document.getElementById("vlAuthClose").addEventListener("click", closeModal);
  modalWrap.addEventListener("click", (e) => { if (e.target === modalWrap) closeModal(); });

  aForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    aMsg.textContent = "";
    aMsg.className = "vl-msg";
    const payload = {
      email: aForm.elements.email.value.trim(),
      password: aForm.elements.password.value,
      name: aForm.elements.name.value.trim(),
      organization: aForm.elements.organization.value.trim(),
    };
    try {
      const res = await fetch(API_BASE + (mode === "signup" ? "/auth/signup" : "/auth/login"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        aMsg.textContent = data.detail || "Authentication failed. Please check your details.";
        aMsg.className = "vl-msg err";
        return;
      }
      if (data.token) setTok(data.token);
      renderUser(data.user);
      closeModal();
      aForm.reset();
    } catch {
      aMsg.textContent = "Network error. Please try again.";
      aMsg.className = "vl-msg err";
    }
  });

  const tok0 = getTok();
  if (tok0) {
    fetch(API_BASE + "/auth/me", { headers: { Authorization: "Bearer " + tok0 } })
      .then((r) => r.json())
      .then((d) => renderUser(d.user || null))
      .catch(() => renderUser(null));
  } else {
    renderUser(null);
  }

  // Wire persistent intake forms (both index.html #vlPartnerForm and waitlist.html .wform)
  const MSG = {
    en: {
      saving: 'Saving…',
      needName: 'Please enter your name.',
      needEmail: 'Please enter a valid email address.',
      ok: 'Thank you. You are on the Bengaluru Urban pilot waitlist.',
      okRef: ' Reference: ',
      rejected: 'Please check your name and email address, then try again.',
      offline: 'You seem to be offline, so your entry was not saved. Your answers are still here: reconnect and press the button again.',
      failed: 'Sorry, your entry could not be saved right now. Your answers are still here: please try again in a few minutes.',
    },
    kn: {
      saving: 'ಉಳಿಸಲಾಗುತ್ತಿದೆ…',
      needName: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.',
      needEmail: 'ದಯವಿಟ್ಟು ಸರಿಯಾದ ಇಮೇಲ್ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ.',
      ok: 'ಧನ್ಯವಾದಗಳು. ನೀವು ಬೆಂಗಳೂರು ನಗರ ಪೈಲಟ್ ಕಾಯುವ ಪಟ್ಟಿಯಲ್ಲಿದ್ದೀರಿ.',
      okRef: ' ಉಲ್ಲೇಖ: ',
      rejected: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರು ಮತ್ತು ಇಮೇಲ್ ವಿಳಾಸವನ್ನು ಪರಿಶೀಲಿಸಿ, ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
      offline: 'ನೀವು ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿರುವಂತಿದೆ, ಆದ್ದರಿಂದ ನಿಮ್ಮ ನಮೂದು ಉಳಿದಿಲ್ಲ. ನಿಮ್ಮ ಉತ್ತರಗಳು ಇಲ್ಲೇ ಇವೆ: ಮತ್ತೆ ಸಂಪರ್ಕ ಪಡೆದು ಗುಂಡಿಯನ್ನು ಮತ್ತೊಮ್ಮೆ ಒತ್ತಿ.',
      failed: 'ಕ್ಷಮಿಸಿ, ನಿಮ್ಮ ನಮೂದನ್ನು ಈಗ ಉಳಿಸಲಾಗಲಿಲ್ಲ. ನಿಮ್ಮ ಉತ್ತರಗಳು ಇಲ್ಲೇ ಇವೆ: ದಯವಿಟ್ಟು ಕೆಲವು ನಿಮಿಷಗಳ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    },
    hi: {
      saving: 'सहेजा जा रहा है…',
      needName: 'कृपया अपना नाम लिखें।',
      needEmail: 'कृपया सही ईमेल पता लिखें।',
      ok: 'धन्यवाद। आप बेंगलुरु शहरी पायलट की प्रतीक्षा सूची में हैं।',
      okRef: ' संदर्भ: ',
      rejected: 'कृपया अपना नाम और ईमेल पता जाँचें, फिर दोबारा कोशिश करें।',
      offline: 'लगता है आप ऑफ़लाइन हैं, इसलिए आपकी प्रविष्टि सहेजी नहीं गई। आपके उत्तर यहीं हैं: दोबारा कनेक्ट करके बटन फिर दबाएँ।',
      failed: 'क्षमा करें, आपकी प्रविष्टि अभी सहेजी नहीं जा सकी। आपके उत्तर यहीं हैं: कृपया कुछ मिनट बाद फिर कोशिश करें।',
    },
  };
  const langOf = (form) => {
    const l = ((form.closest('[lang]') || {}).lang || document.documentElement.lang || 'en').toLowerCase();
    return MSG[l] ? l : 'en';
  };
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  async function submitLead(form, msgEl, formType) {
    const M = MSG[langOf(form)];
    const show = (text, cls) => { msgEl.textContent = text; msgEl.className = 'vl-msg' + (cls ? ' ' + cls : ''); };
    const v = (n) => (form.elements[n] ? String(form.elements[n].value || '').trim() : '');
    const name = v('name');
    const email = v('email');
    if (!name) { show(M.needName, 'err'); if (form.elements.name) form.elements.name.focus(); return; }
    if (!EMAIL_RE.test(email) || email.length > 160) { show(M.needEmail, 'err'); if (form.elements.email) form.elements.email.focus(); return; }
    if (typeof navigator !== 'undefined' && navigator.onLine === false) { show(M.offline, 'err'); return; }
    show(M.saving);
    const btn = form.querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;
    const tok = getTok();
    const headers = { 'Content-Type': 'application/json' };
    if (tok) headers.Authorization = 'Bearer ' + tok;
    const payload = {
      form_type: formType || 'pilot_waitlist',
      name,
      email,
      organization: v('organization'),
      phone_or_ward: v('area') || v('phone_or_ward'),
      language: v('lang') || v('language') || 'English',
      plan: v('role') || formType || 'pilot_waitlist',
      message: v('message'),
    };
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 15000) : null;
    try {
      const res = await fetch(API_BASE + '/leads', { method: 'POST', headers, body: JSON.stringify(payload), signal: ctrl ? ctrl.signal : undefined });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { show(res.status === 400 || res.status === 422 ? M.rejected : M.failed, 'err'); return; }
      show(M.ok + (data.lead_id ? M.okRef + data.lead_id : ''), 'ok');
      form.reset();
    } catch {
      show(typeof navigator !== 'undefined' && navigator.onLine === false ? M.offline : M.failed, 'err');
    } finally {
      if (timer) clearTimeout(timer);
      if (btn) btn.disabled = false;
    }
  }
  const partnerForm = document.getElementById("vlPartnerForm");
  const partnerMsg = document.getElementById("vlPartnerMsg");
  if (partnerForm && partnerMsg) {
    partnerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      submitLead(partnerForm, partnerMsg, "ngo_partner_intake");
    });
  }

  document.querySelectorAll("form.wform").forEach((wf) => {
    let msg = wf.querySelector(".vl-msg");
    if (!msg) {
      msg = document.createElement("div");
      msg.className = "vl-msg";
      msg.setAttribute("role", "status");
      msg.setAttribute("aria-live", "polite");
      wf.appendChild(msg);
    }
    wf.addEventListener("submit", (e) => {
      e.preventDefault();
      submitLead(wf, msg, wf.dataset.formType || "pilot_waitlist");
    });
  });
})();
