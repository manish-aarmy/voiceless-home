/* Oravow shared auth UX: show/hide password eye toggles, admin Create Account tab,
   Forgot password + reset via emailed link, and conditional Continue with Google.
   CSP-safe: external file, no inline handlers. Config via data-* on this <script>. */
(function () {
  "use strict";
  var S = document.currentScript || document.querySelector("script[data-auth-ux]");
  if (!S) return;
  var CFG = {
    api: S.getAttribute("data-api") || "/api",
    admin: S.getAttribute("data-admin") === "1",
    product: S.getAttribute("data-product") || "your account",
    tokenKey: S.getAttribute("data-token-key") || "",
    passSel: S.getAttribute("data-pass") || "",
    emailSel: S.getAttribute("data-email") || "",
    formSel: S.getAttribute("data-form") || "",
    modalSel: S.getAttribute("data-modal") || "",
    nameSel: S.getAttribute("data-name") || "",
    loginTabSel: S.getAttribute("data-login-tab") || ""
  };

  var EYE = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  var EYE_OFF = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-7 0-11-7-11-7a21.8 21.8 0 0 1 5.06-5.94"/><path d="M9.9 4.24A10.94 10.94 0 0 1 12 4c7 0 11 7 11 7a21.77 21.77 0 0 1-2.16 3.19"/><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';
  var GLOGO = '<svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';

  function injectCss() {
    if (document.getElementById("aux-css")) return;
    var st = document.createElement("style");
    st.id = "aux-css";
    st.textContent = [
      ".aux-pw{position:relative;display:block;width:100%}",
      ".aux-pw>input{padding-right:44px!important;width:100%;box-sizing:border-box}",
      ".aux-eye{position:absolute;top:50%;right:6px;transform:translateY(-50%);width:34px;height:34px;display:inline-flex;align-items:center;justify-content:center;border:none;background:transparent;color:inherit;opacity:.65;cursor:pointer;border-radius:8px;padding:0}",
      ".aux-eye:hover{opacity:1;background:rgba(127,127,127,.14)}",
      ".aux-eye:focus-visible{outline:2px solid currentColor;outline-offset:1px;opacity:1}",
      ".aux-links{display:flex;justify-content:flex-end;margin:-4px 0 10px}",
      ".aux-link{background:none;border:none;padding:2px 0;font:inherit;font-size:13px;color:inherit;opacity:.8;text-decoration:underline;text-underline-offset:2px;cursor:pointer}",
      ".aux-link:hover{opacity:1}",
      ".aux-panel{margin-top:14px;padding-top:14px;border-top:1px solid rgba(127,127,127,.25)}",
      ".aux-panel h3{font-size:16px;margin:0 0 6px}",
      ".aux-panel p{font-size:13.5px;opacity:.8;margin:0 0 12px;line-height:1.5}",
      ".aux-field{display:flex;flex-direction:column;gap:5px;margin-bottom:12px}",
      ".aux-field label{font-size:12.5px;font-weight:600}",
      ".aux-field input{width:100%;box-sizing:border-box;font:inherit;font-size:14.5px;padding:10px 12px;border-radius:8px;border:1px solid rgba(127,127,127,.4);background:rgba(127,127,127,.08);color:inherit}",
      ".aux-btn{width:100%;padding:11px 14px;border-radius:8px;border:1px solid currentColor;background:transparent;color:inherit;font:inherit;font-weight:600;cursor:pointer}",
      ".aux-btn-primary{background:currentColor}",
      ".aux-msg{font-size:13.5px;min-height:18px;margin-top:10px;line-height:1.45}",
      ".aux-msg.ok{color:#16a34a}.aux-msg.err{color:#dc2626}",
      ".aux-google{margin-top:14px}",
      ".aux-or{display:flex;align-items:center;gap:10px;font-size:12px;opacity:.7;margin:12px 0}",
      ".aux-or::before,.aux-or::after{content:'';flex:1;height:1px;background:rgba(127,127,127,.3)}",
      ".aux-gbtn{width:100%;display:flex;align-items:center;justify-content:center;gap:10px;padding:10px 14px;border-radius:8px;border:1px solid rgba(127,127,127,.4);background:#fff;color:#1f1f1f;font:600 14px/1.2 inherit;cursor:pointer}",
      ".aux-gbtn:hover{background:#f6f6f6}",
      ".aux-tabs{display:flex;gap:6px;margin:0 0 14px}",
      ".aux-tab{flex:1;padding:8px 10px;border-radius:8px;border:1px solid rgba(127,127,127,.35);background:transparent;color:inherit;font:inherit;font-size:13.5px;font-weight:600;cursor:pointer;opacity:.75}",
      ".aux-tab.active{opacity:1;background:rgba(127,127,127,.14)}",
      ".aux-hidden{display:none!important}"
    ].join("\n");
    document.head.appendChild(st);
  }

  function addEye(input) {
    if (!input || input.dataset.auxEye === "1" || input.type !== "password" && input.dataset.auxEye !== "1") return;
    if (input.closest(".aux-pw")) return;
    input.dataset.auxEye = "1";
    var wrap = document.createElement("span");
    wrap.className = "aux-pw";
    input.parentNode.insertBefore(wrap, input);
    wrap.appendChild(input);
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "aux-eye";
    btn.setAttribute("aria-label", "Show password");
    btn.setAttribute("aria-pressed", "false");
    btn.innerHTML = EYE;
    btn.addEventListener("click", function () {
      var show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.setAttribute("aria-label", show ? "Hide password" : "Show password");
      btn.setAttribute("aria-pressed", show ? "true" : "false");
      btn.innerHTML = show ? EYE_OFF : EYE;
      try { input.focus({ preventScroll: true }); } catch (e) {}
    });
    wrap.appendChild(btn);
  }

  function scanEyes(root) {
    (root || document).querySelectorAll('input[type="password"]').forEach(addEye);
  }

  function api(path, body) {
    return fetch(CFG.api + path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(body || {})
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok, status: r.status, data: d }; });
    });
  }
  function detail(d, fallback) {
    if (!d) return fallback;
    if (typeof d.detail === "string") return d.detail;
    if (Array.isArray(d.detail) && d.detail[0] && d.detail[0].msg) return d.detail[0].msg;
    return fallback;
  }
  function setTok(t) { if (!CFG.tokenKey) return; try { if (t) localStorage.setItem(CFG.tokenKey, t); } catch (e) {} }

  // ---------- Forgot / reset panel builder ----------
  function buildForgotPanel(emailPrefill) {
    var p = document.createElement("div");
    p.className = "aux-panel aux-forgot";
    p.innerHTML =
      '<h3>Reset your password</h3>' +
      '<p>Enter your account email and we will send you a link to set a new password. The link expires in 30 minutes.</p>' +
      '<form class="aux-forgot-form" novalidate>' +
      '<div class="aux-field"><label>Email</label><input type="email" autocomplete="email" required placeholder="you@example.com"></div>' +
      '<button type="submit" class="aux-btn">Send reset link</button>' +
      '</form>' +
      '<div class="aux-links" style="justify-content:flex-start;margin-top:10px"><button type="button" class="aux-link aux-back">Back to sign in</button></div>' +
      '<div class="aux-msg" role="status" aria-live="polite"></div>';
    var inp = p.querySelector("input");
    if (emailPrefill) inp.value = emailPrefill;
    p.querySelector("form").addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = p.querySelector(".aux-msg");
      var email = inp.value.trim();
      if (!email || email.indexOf("@") < 1) { msg.textContent = "Please enter a valid email address."; msg.className = "aux-msg err"; return; }
      msg.textContent = "Sending reset link..."; msg.className = "aux-msg";
      api("/auth/forgot-password", { email: email }).then(function (r) {
        if (r.ok) { msg.textContent = (r.data && r.data.message) || "If an account exists for that email, a reset link has been sent."; msg.className = "aux-msg ok"; }
        else { msg.textContent = detail(r.data, "Could not send the reset link. Please try again."); msg.className = "aux-msg err"; }
      }).catch(function () { msg.textContent = "Network error. Please try again."; msg.className = "aux-msg err"; });
    });
    return p;
  }

  function buildResetPanel(token, onDone) {
    var p = document.createElement("div");
    p.className = "aux-panel aux-reset";
    p.innerHTML =
      '<h3>Set a new password</h3>' +
      '<p>Choose a new password (at least 8 characters) for ' + CFG.product.replace(/</g, "&lt;") + '.</p>' +
      '<form class="aux-reset-form" novalidate>' +
      '<div class="aux-field"><label>New password</label><input type="password" autocomplete="new-password" minlength="8" required placeholder="New password"></div>' +
      '<div class="aux-field"><label>Confirm new password</label><input type="password" autocomplete="new-password" minlength="8" required placeholder="Repeat new password"></div>' +
      '<button type="submit" class="aux-btn">Update password</button>' +
      '</form>' +
      '<div class="aux-msg" role="status" aria-live="polite"></div>';
    scanEyes(p);
    p.querySelector("form").addEventListener("submit", function (e) {
      e.preventDefault();
      var ins = p.querySelectorAll("input");
      var msg = p.querySelector(".aux-msg");
      if (ins[0].value.length < 8) { msg.textContent = "Password must be at least 8 characters."; msg.className = "aux-msg err"; return; }
      if (ins[0].value !== ins[1].value) { msg.textContent = "Passwords do not match."; msg.className = "aux-msg err"; return; }
      msg.textContent = "Updating password..."; msg.className = "aux-msg";
      api("/auth/reset-password", { token: token, password: ins[0].value }).then(function (r) {
        if (r.ok) {
          msg.textContent = (r.data && r.data.message) || "Your password has been updated. Please sign in.";
          msg.className = "aux-msg ok";
          p.querySelector("form").classList.add("aux-hidden");
          try { history.replaceState(null, "", location.pathname); } catch (e2) {}
          if (onDone) setTimeout(onDone, 1200);
        } else {
          msg.textContent = detail(r.data, "This reset link is invalid or has expired. Please request a new one.");
          msg.className = "aux-msg err";
        }
      }).catch(function () { msg.textContent = "Network error. Please try again."; msg.className = "aux-msg err"; });
    });
    return p;
  }

  // ---------- Google ----------
  var G_LOGO = '<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.2C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.7 6c4.5-4.2 6.9-10.3 6.9-17.7z"/><path fill="#FBBC05" d="M10.5 28.6A14.5 14.5 0 0 1 9.7 24c0-1.6.3-3.1.8-4.6l-7.9-6.2A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8l7.9-6.2z"/><path fill="#34A853" d="M24 48c6.3 0 11.6-2.1 15.5-5.7l-7.7-6c-2.1 1.4-4.8 2.3-7.8 2.3-6.3 0-11.6-4.1-13.5-9.9l-7.9 6.2C6.5 42.6 14.6 48 24 48z"/></svg>';
  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var existing = document.querySelector('script[src="' + src + '"]');
      if (existing && existing.dataset.auxLoaded === "1") { resolve(); return; }
      var s = existing || document.createElement("script");
      s.addEventListener("load", function () { s.dataset.auxLoaded = "1"; resolve(); });
      s.addEventListener("error", function () { reject(new Error("load failed")); });
      if (!existing) { s.src = src; s.async = true; document.head.appendChild(s); }
    });
  }
  function makeGoogleBox(container) {
    var box = document.createElement("div");
    box.className = "aux-google";
    box.innerHTML = '<div class="aux-or">or</div><div class="aux-g-render"></div><div class="aux-msg" role="status" aria-live="polite"></div>';
    container.appendChild(box);
    return box;
  }
  function finishGoogle(box, body, onCredential) {
    var msg = box.querySelector(".aux-msg");
    msg.textContent = "Signing in with Google..."; msg.className = "aux-msg";
    api("/auth/google", body).then(function (r) {
      if (!r.ok) { msg.textContent = detail(r.data, "Google sign-in failed."); msg.className = "aux-msg err"; return; }
      if (r.data && r.data.token) setTok(r.data.token);
      onCredential(r.data);
    }).catch(function () { msg.textContent = "Network error during Google sign-in."; msg.className = "aux-msg err"; });
  }
  function setupGoogleGis(container, cid, onCredential) {
    var box = makeGoogleBox(container);
    var render = function () {
      if (!window.google || !google.accounts || !google.accounts.id) return;
      google.accounts.id.initialize({ client_id: cid, callback: function (resp) {
        finishGoogle(box, { credential: resp.credential }, onCredential);
      } });
      google.accounts.id.renderButton(box.querySelector(".aux-g-render"), { theme: "outline", size: "large", text: "continue_with", width: Math.min(360, container.clientWidth || 320) });
    };
    if (window.google && google.accounts) { render(); return; }
    loadScript("https://accounts.google.com/gsi/client").then(render).catch(function () {});
  }
  function setupGoogleFirebase(container, fb, onCredential) {
    if (!document.getElementById("aux-fb-style")) {
      var st = document.createElement("style");
      st.id = "aux-fb-style";
      st.textContent = ".aux-g-btn{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;max-width:360px;margin:0 auto;padding:10px 16px;border-radius:10px;border:1px solid #dadce0;background:#fff;color:#1f1f1f;font:500 14px/20px system-ui,-apple-system,Segoe UI,Roboto,sans-serif;cursor:pointer}.aux-g-btn:hover{background:#f7f8f8}.aux-g-btn:focus-visible{outline:2px solid #4f46e5;outline-offset:2px}.aux-g-btn[disabled]{opacity:.6;cursor:progress}";
      document.head.appendChild(st);
    }
    var box = makeGoogleBox(container);
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "aux-g-btn";
    btn.innerHTML = G_LOGO + '<span>Continue with Google</span>';
    box.querySelector(".aux-g-render").appendChild(btn);
    btn.addEventListener("click", function () {
      var msg = box.querySelector(".aux-msg");
      btn.disabled = true;
      msg.textContent = "Opening Google sign-in..."; msg.className = "aux-msg";
      var v = "https://www.gstatic.com/firebasejs/10.14.1/";
      Promise.all([loadScript(v + "firebase-app-compat.js"), loadScript(v + "firebase-auth-compat.js")]).then(function () {
        if (!firebase.apps.length) firebase.initializeApp({ apiKey: fb.apiKey, authDomain: fb.authDomain, projectId: fb.projectId, appId: fb.appId || undefined });
        var provider = new firebase.auth.GoogleAuthProvider();
        provider.setCustomParameters({ prompt: "select_account" });
        return firebase.auth().signInWithPopup(provider);
      }).then(function (cred) {
        return cred.user.getIdToken();
      }).then(function (idToken) {
        btn.disabled = false;
        finishGoogle(box, { credential: idToken, provider: "firebase" }, onCredential);
      }).catch(function (e) {
        btn.disabled = false;
        var code = (e && e.code) || "";
        if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") { msg.textContent = ""; return; }
        msg.textContent = code === "auth/unauthorized-domain" ? "Google sign-in is not enabled for this domain yet." : "Google sign-in could not be completed. Please try again.";
        msg.className = "aux-msg err";
      });
    });
  }
  function setupGoogle(container, onCredential) {
    if (!container) return;
    fetch(CFG.api + "/auth/config", { credentials: "include" }).then(function (r) { return r.ok ? r.json() : {}; }).then(function (cfg) {
      var cid = cfg && cfg.google_client_id;
      if (cid) { setupGoogleGis(container, cid, onCredential); return; }
      var fb = cfg && cfg.firebase;
      if (fb && fb.apiKey && fb.authDomain && fb.projectId) setupGoogleFirebase(container, fb, onCredential);
    }).catch(function () {});
  }

  function getResetToken() {
    try { return new URLSearchParams(location.search).get("reset_token") || ""; } catch (e) { return ""; }
  }

  // ---------- Admin card ----------
  function initAdmin() {
    var card = document.getElementById("viewLogin");
    var form = document.getElementById("loginForm");
    if (!card || !form) return;
    var fresh = form.cloneNode(true);
    form.parentNode.replaceChild(fresh, form);
    form = fresh;
    var email = document.getElementById("admEmail");
    var pass = document.getElementById("admPass");
    var submit = document.getElementById("btnLoginSubmit");
    var msg = document.getElementById("loginMsg");
    var h1 = card.querySelector("h1");
    var origSubmit = submit ? submit.textContent : "Sign In";

    var tabs = document.createElement("div");
    tabs.className = "aux-tabs";
    tabs.setAttribute("role", "tablist");
    tabs.innerHTML = '<button type="button" class="aux-tab active" data-auxmode="login" role="tab" aria-selected="true">Sign In</button>' +
      '<button type="button" class="aux-tab" data-auxmode="signup" role="tab" aria-selected="false">Create Account</button>';
    form.parentNode.insertBefore(tabs, form);

    var nameWrap = document.createElement("div");
    nameWrap.className = "field aux-hidden";
    nameWrap.id = "auxNameWrap";
    nameWrap.innerHTML = '<label for="auxName">Full name</label><input id="auxName" type="text" autocomplete="name" placeholder="Your name" />';
    form.insertBefore(nameWrap, form.firstChild);

    var links = document.createElement("div");
    links.className = "aux-links";
    links.innerHTML = '<button type="button" class="aux-link" id="auxForgot">Forgot password?</button>';
    var passField = pass ? pass.closest(".field") : null;
    if (passField && passField.nextSibling) form.insertBefore(links, passField.nextSibling); else form.appendChild(links);

    var mode = "login";
    function setMode(m) {
      mode = m;
      tabs.querySelectorAll(".aux-tab").forEach(function (b) {
        var on = b.getAttribute("data-auxmode") === m;
        b.classList.toggle("active", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
      });
      nameWrap.classList.toggle("aux-hidden", m !== "signup");
      links.classList.toggle("aux-hidden", m === "signup");
      if (pass) pass.setAttribute("autocomplete", m === "signup" ? "new-password" : "current-password");
      if (submit) submit.textContent = m === "signup" ? "Create Account" : origSubmit;
      if (h1) h1.textContent = m === "signup" ? "Create your " + CFG.product + " account" : CFG.product + " Admin Sign In";
      if (msg) { msg.textContent = ""; msg.className = "msg"; }
    }
    tabs.addEventListener("click", function (e) {
      var b = e.target.closest(".aux-tab");
      if (b) setMode(b.getAttribute("data-auxmode"));
    });

    // Intercept submit in capture phase so we control login + signup uniformly.
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      e.stopImmediatePropagation();
      var em = email.value.trim();
      var pw = pass.value;
      if (!em || !pw) { msg.textContent = "Please enter your email and password."; msg.className = "msg err"; return; }
      if (mode === "signup" && pw.length < 8) { msg.textContent = "Password must be at least 8 characters."; msg.className = "msg err"; return; }
      msg.textContent = mode === "signup" ? "Creating account..." : "Signing in...";
      msg.className = "msg";
      var body = { email: em, password: pw };
      if (mode === "signup") body.name = (document.getElementById("auxName").value.trim() || em.split("@")[0]);
      api(mode === "signup" ? "/auth/signup" : "/auth/login", body).then(function (r) {
        if (!r.ok) {
          var d = detail(r.data, mode === "signup" ? "Could not create the account." : "Invalid email or password.");
          if (mode === "login" && r.status === 401) d = "Invalid email or password. First time here? Switch to Create Account with your admin email to set your password.";
          if (mode === "signup" && r.status === 409) d = "An account with this email already exists. Switch to Sign In, or use Forgot password?";
          msg.textContent = d; msg.className = "msg err";
          return;
        }
        if (r.data && r.data.token) setTok(r.data.token);
        pass.value = "";
        location.reload();
      }).catch(function () { msg.textContent = "Network error. Please try again."; msg.className = "msg err"; });
    }, true);

    var forgot = buildForgotPanel("");
    forgot.classList.add("aux-hidden");
    card.appendChild(forgot);
    function showForgot(show) {
      forgot.classList.toggle("aux-hidden", !show);
      form.classList.toggle("aux-hidden", show);
      tabs.classList.toggle("aux-hidden", show);
      var g = card.querySelector(".aux-google"); if (g) g.classList.toggle("aux-hidden", show);
      if (show) { var fe = forgot.querySelector("input"); fe.value = email.value.trim(); fe.focus(); }
    }
    document.getElementById("auxForgot").addEventListener("click", function () { showForgot(true); });
    forgot.querySelector(".aux-back").addEventListener("click", function () { showForgot(false); });

    setupGoogle(card, function () { location.reload(); });

    var tok = getResetToken();
    if (tok) {
      var rp = buildResetPanel(tok, function () { location.href = location.pathname; });
      card.appendChild(rp);
      form.classList.add("aux-hidden");
      tabs.classList.add("aux-hidden");
      forgot.classList.add("aux-hidden");
      if (h1) h1.textContent = "Reset your password";
    }
    scanEyes(card);
  }

  // ---------- Main site modal ----------
  function initMain() {
    scanEyes(document);
    var mo = new MutationObserver(function () { scanEyes(document); });
    mo.observe(document.documentElement, { childList: true, subtree: true });

    var form = CFG.formSel ? document.querySelector(CFG.formSel) : null;
    var pass = CFG.passSel ? document.querySelector(CFG.passSel) : null;
    var email = CFG.emailSel ? document.querySelector(CFG.emailSel) : null;
    var host = form || (pass ? pass.closest("form") : null);
    if (host) {
      var links = document.createElement("div");
      links.className = "aux-links";
      links.innerHTML = '<button type="button" class="aux-link aux-main-forgot">Forgot password?</button>';
      var pf = pass ? pass.closest(".aux-pw") : null;
      var anchor = pf ? pf.parentNode : null;
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(links, anchor.nextSibling); else host.appendChild(links);
      var forgot = buildForgotPanel("");
      forgot.classList.add("aux-hidden");
      host.parentNode.insertBefore(forgot, host.nextSibling);
      links.querySelector("button").addEventListener("click", function () {
        forgot.classList.remove("aux-hidden");
        host.classList.add("aux-hidden");
        var fe = forgot.querySelector("input"); if (email) fe.value = email.value.trim(); fe.focus();
      });
      forgot.querySelector(".aux-back").addEventListener("click", function () {
        forgot.classList.add("aux-hidden");
        host.classList.remove("aux-hidden");
      });
      setupGoogle(host.parentNode, function () { location.reload(); });

      var tok = getResetToken();
      if (tok) {
        var modal = CFG.modalSel ? document.querySelector(CFG.modalSel) : null;
        var rp = buildResetPanel(tok, function () { location.href = location.pathname; });
        host.parentNode.insertBefore(rp, host.nextSibling);
        host.classList.add("aux-hidden");
        links.classList.add("aux-hidden");
        if (modal) {
          modal.classList.remove("hidden");
          modal.classList.add("open");

        }
      }
    }
  }

  function start() {
    injectCss();
    if (CFG.admin) initAdmin(); else initMain();
    scanEyes(document);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
