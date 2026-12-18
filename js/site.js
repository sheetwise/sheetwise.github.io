/* Sheetwise Engineering website - our own script. No cookies. (Visits are counted by Cloudflare Web Analytics, a separate cookie-free script in each page.)
   (The contact form sends its fields to Web3Forms, which e-mails them to us - privacy.html#messages.)

   ====== LAUNCH NEWS ======
   NEWS.formUrl : an outside e-mail list sign-up address (none since 2026-11-27: the Lemon Squeezy list never opened). If one is ever
                  used, privacy.html#news must say so first. https only.
                  "" = the box sends the address to our Gmail through Web3Forms (CONTACT.key below), subject
                  "MathSheet launch news: new sign-up". Keep those e-mails: they are the launch list. */
var NEWS = { formUrl: "" };

/* ====== CONTACT FORM ======
   CONTACT.key : the Web3Forms access key (web3forms.com, made for the Sheetwise Gmail). It is not a secret.
                 "" = the Support page shows the e-mail address instead of the form. */
var CONTACT = { key: "7e087e4b-5e73-433a-a0cc-3b1182cb698f" };

/*

   ====== DOWNLOAD SETTINGS - the ONE place to switch the site on (v1.42, 2026-11-27: no shop - free keys by e-mail) ======
   downloadUrl : the link to the MathSheet installer (a GitHub Release asset of sheetwise/sheetwise.github.io), https only.
                 Leave "" until it exists (pre-launch mode: buttons say "Coming soon", the launch-news box shows).
                 Once set, the Download buttons AND the "Get your free license key" buttons (they go to download.html#key) switch on
                 and the pre-launch notes and launch-news box go away.
   installer   : the installer file name, and sha256 : its SHA-256 checksum (WindowsApp/release/vX.Y.../SHA256SUMS.txt). Change
                 downloadUrl, version, installer and sha256 together for every release.
   checkoutUrl : not used (Lemon Squeezy is closing; there is no shop).
   askEmail    : true = the visitor types an e-mail address on the Download page before the download starts (2026-12-18). Web3Forms
                 e-mails it to our Gmail, subject "MathSheet download: <address>" (CONTACT.key; privacy.html#download says so). The
                 Download buttons on other pages then go to download.html#get. If the address cannot be sent, the download starts
                 anyway. false = every Download button is the direct link again. */
var SHOP = {
  askEmail: true,
  checkoutUrl: "",
  downloadUrl: "https://github.com/sheetwise/sheetwise.github.io/releases/download/v1.43/MathSheet-Setup-1.43.exe",
  price: "",
  version: "1.43",
  installer: "MathSheet-Setup-1.43.exe",
  sha256: "54DB128F459151EEC833C00E0B363C4E30D3A22BFE13DAC3DFF30ADF965A23A0"
};

(function () {
  document.documentElement.className += " js";
  function ok(u, host) { return /^https:\/\//.test(u) && (!host || u.indexOf(host) > 0); }

  /* "Get your free license key" buttons: <a data-buy href="download.html#key">. v1.42: no shop - they switch on with the download
     (they keep their own link to the key steps). Before that they show "Coming soon". */
  var dl = ok(SHOP.downloadUrl), buy = dl;
  [].forEach.call(document.querySelectorAll("[data-buy]"), function (a) {
    if (buy) { a.className = a.className.replace(/\bsoon\b/, "primary"); a.textContent = a.getAttribute("data-buy") || "Get your free license key"; a.removeAttribute("aria-disabled"); }
  });
  /* Download buttons: <a data-download>. */
  var gate = dl && SHOP.askEmail && /^[0-9a-f-]{36}$/i.test(CONTACT.key) && !!(window.fetch && window.FormData);
  [].forEach.call(document.querySelectorAll("[data-download]"), function (a) {
    if (dl) { a.href = gate ? "download.html#get" : SHOP.downloadUrl; a.className = a.className.replace(/\bsoon\b/, a.getAttribute("data-style") || "secondary"); a.textContent = a.getAttribute("data-download") || "Download free trial"; a.removeAttribute("aria-disabled"); }
  });
  /* Download page, e-mail box: <form data-getdl> sends the address to our Gmail through Web3Forms, then starts the download.
     <... data-getdl-off> is the plain Download button, shown when the box is off. A visitor is never kept from the download by a
     sending fault: it starts either way. */
  [].forEach.call(document.querySelectorAll("form[data-getdl]"), function (f) {
    if (!gate) return;
    f.access_key.value = CONTACT.key; f.version.value = SHOP.version; f.hidden = false;
    var res = f.querySelector(".result"), btn = f.querySelector("button[type=submit]");
    function start() {
      res.className = "result ok"; res.textContent = "Thank you - your download is starting. If it does not start, ";
      var a = document.createElement("a"); a.href = SHOP.downloadUrl; a.textContent = "click here"; res.appendChild(a);
      res.appendChild(document.createTextNode(". Then follow the steps below."));
      btn.disabled = false;
      window.location.href = SHOP.downloadUrl;
    }
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var fd = new FormData(f);
      fd.set("subject", "MathSheet download: " + f.email.value);
      fd.set("news", f.news.checked ? "yes" : "no");
      btn.disabled = true; res.className = "result"; res.textContent = "One moment...";
      var done = false;
      function go() { if (!done) { done = true; start(); } }
      fetch(f.action, { method: "POST", headers: { Accept: "application/json" }, body: fd }).then(go, go);
      setTimeout(go, 8000);
    });
  });
  [].forEach.call(document.querySelectorAll("[data-getdl-off]"), function (e) { if (gate) e.hidden = true; });
  /* installer name + checksum on the Download page */
  [].forEach.call(document.querySelectorAll("[data-installer-name]"), function (e) { if (SHOP.installer) e.textContent = SHOP.installer; });
  if (/^[0-9a-fA-F]{64}$/.test(SHOP.sha256)) [].forEach.call(document.querySelectorAll("[data-sha256]"), function (e) { e.textContent = SHOP.sha256.toUpperCase(); });
  [].forEach.call(document.querySelectorAll("[data-when-live]"), function (e) { if (buy) e.hidden = false; });
  [].forEach.call(document.querySelectorAll("[data-when-prelaunch]"), function (e) { if (buy) e.hidden = true; });
  [].forEach.call(document.querySelectorAll("a[aria-disabled='true']"), function (a) { a.addEventListener("click", function (e) { e.preventDefault(); }); });

  /* Launch news sign-up: <form data-signup>. With NEWS.formUrl it posts there; otherwise Web3Forms
     e-mails the address to us (CONTACT.key). <... data-signup-off> is the e-mail-us fallback. */
  var news = ok(NEWS.formUrl);
  var ckey = /^[0-9a-f-]{36}$/i.test(CONTACT.key);
  [].forEach.call(document.querySelectorAll("form[data-signup]"), function (f) {
    if (news) { f.action = NEWS.formUrl; ["access_key", "from_name", "subject", "botcheck"].forEach(function (n) { if (f[n]) f.removeChild(f[n]); }); f.hidden = false; return; }
    if (!ckey) return;
    f.access_key.value = CONTACT.key; f.hidden = false;
    var res = f.querySelector(".result"), btn = f.querySelector("button[type=submit]");
    f.addEventListener("submit", function (e) {
      if (!window.fetch || !window.FormData) return;
      e.preventDefault();
      btn.disabled = true; res.className = "result"; res.textContent = "Sending...";
      fetch(f.action, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(f) })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (!d.success) throw new Error(d.message || "not sent");
          f.reset(); res.className = "result ok";
          res.textContent = "Thank you - you're on the list. We'll e-mail you the day MathSheet launches.";
        })
        .catch(function () {
          res.className = "result bad";
          res.textContent = "Sorry, that did not go through. Please e-mail us at info@mathsheet.net and we'll add you.";
        })
        .then(function () { btn.disabled = false; });
    });
  });
  [].forEach.call(document.querySelectorAll("[data-signup-off]"), function (e) { if (news || ckey) e.hidden = true; });
  /* Contact form: <form data-contact> posts to Web3Forms; <... data-contact-off> is the e-mail fallback. */
  [].forEach.call(document.querySelectorAll("form[data-contact]"), function (f) {
    if (!ckey) return;
    f.access_key.value = CONTACT.key; f.hidden = false;
    var res = f.querySelector(".result"), btn = f.querySelector("button[type=submit]");
    f.addEventListener("submit", function (e) {
      if (!window.fetch || !window.FormData) return;
      e.preventDefault();
      f.subject.value = "MathSheet website: " + f.topic.value;
      btn.disabled = true; res.className = "result"; res.textContent = "Sending...";
      fetch(f.action, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(f) })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (!d.success) throw new Error(d.message || "not sent");
          f.reset(); res.className = "result ok";
          res.textContent = "Thank you - your message is on its way. We usually reply within two working days.";
        })
        .catch(function () {
          res.className = "result bad";
          res.textContent = "Sorry, the message could not be sent. Please e-mail us at support@mathsheet.net.";
        })
        .then(function () { btn.disabled = false; });
    });
  });
  [].forEach.call(document.querySelectorAll("[data-contact-off]"), function (e) { if (ckey) e.hidden = true; });
  /* Home page video loops by itself - not for visitors who asked their system for less motion (they get the play button). */
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)
    [].forEach.call(document.querySelectorAll(".herovid video"), function (v) { v.pause(); v.removeAttribute("autoplay"); v.controls = true; });
  /* Tabs: [data-tabs] holds role=tab buttons and role=tabpanel panels. Arrow keys move between tabs. */
  [].forEach.call(document.querySelectorAll("[data-tabs]"), function (box) {
    var tabs = [].slice.call(box.querySelectorAll("[role=tab]")), panels = [].slice.call(box.querySelectorAll("[role=tabpanel]"));
    box.querySelector("[role=tablist]").hidden = false;
    function show(i, focus) {
      tabs.forEach(function (t, k) { t.setAttribute("aria-selected", k === i); t.tabIndex = k === i ? 0 : -1; panels[k].hidden = k !== i; });
      if (focus) tabs[i].focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { show(i); });
      t.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") show((i + 1) % tabs.length, true);
        if (e.key === "ArrowLeft") show((i - 1 + tabs.length) % tabs.length, true);
      });
    });
    show(0);
  });

  /* Click a screenshot to see it full size (native <dialog>; Esc closes). */
  var dlg = document.createElement("dialog");
  dlg.className = "lightbox";
  dlg.innerHTML = '<button class="x" type="button">Close &times;</button><img alt=""><div class="cap"></div>';
  document.body.appendChild(dlg);
  dlg.querySelector(".x").addEventListener("click", function () { dlg.close(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  [].forEach.call(document.querySelectorAll("button.zoom"), function (b) {
    b.addEventListener("click", function () {
      var img = b.querySelector("img");
      if (!dlg.showModal) { window.open(img.src); return; }
      dlg.querySelector("img").src = img.src; dlg.querySelector("img").alt = img.alt;
      dlg.querySelector(".cap").textContent = img.alt;
      dlg.showModal();
    });
  });
})();
