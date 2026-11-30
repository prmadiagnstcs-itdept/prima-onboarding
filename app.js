(function () {
  "use strict";
  var CFG = window.PRIMA_CONFIG || { ENDPOINT: "", DRAFTS: [] };
  var ENDPOINT = (CFG.ENDPOINT || "").trim();
  var DRAFTS = CFG.DRAFTS || [];
  var STORE = "prima-onboarding-v1";

  var PARTS = [
    { id: "about", n: 1, title: "About Prima", sub: "Help us describe the clinic the way you would.", qs: [
      { k: "first", t: "What should people know first about Prima?", h: "What makes you different from other clinics in Biñan?", type: "area", wide: 1 },
      { k: "services", t: "Which services should we push in December?", h: "Pick up to 3.", type: "chips", max: 3, o: ["Lab tests and chem panels", "Health packages", "Ultrasound", "X-ray and ECG", "Annual physical exam (companies)", "Pre-employment medical", "Drug test", "YAKAP / PhilHealth Konsulta"] },
      { k: "patients", t: "Who are your main patients?", h: "Pick all that apply.", type: "chips", o: ["Families", "Seniors and PWD", "Job applicants", "Companies and HR", "Pregnant moms", "Students"] },
      { k: "december", t: "Any December promos, holiday hours or events?", h: "Christmas schedule, closures, special prices, community events.", type: "area", wide: 1 }
    ] },
    { id: "rules", n: 2, title: "Do's and don'ts", sub: "Your rules for how Prima shows up online.", qs: [
      { k: "prices", t: "How should prices appear on posts?", type: "radio", o: ["Show full prices", "\"Starts at\" prices only", "No prices, ask them to message"] },
      { k: "tone", t: "How should Prima sound?", type: "radio", o: ["Warm and friendly (Taglish)", "Formal and professional (English)", "A mix of both"] },
      { k: "staff", t: "Can staff appear in photos and Reels?", type: "radio", o: ["Yes, staff can appear", "Only staff who agree", "No staff faces"] },
      { k: "patientsCam", t: "Can patients appear?", type: "radio", o: ["Only with written consent", "Never show patients"] },
      { k: "more", t: "What would you like to see more of?", h: "Posts or styles you've liked, from Prima or other clinics.", type: "area" },
      { k: "never", t: "What should we never post or say?", h: "Words, medical claims, topics, competitor mentions, colors you dislike.", type: "area" },
      { k: "always", t: "Details that must always be correct", h: "Clinic name spelling, address, phone numbers, clinic hours, accreditations.", type: "area", wide: 1 }
    ] },
    { id: "ops", n: 4, title: "Approvals and the shoot", sub: "So posts and the on-site shoot run smoothly.", qs: [
      { k: "approver", t: "Who approves posts before they go live?", type: "text" },
      { k: "channel", t: "Where should we send posts for approval?", type: "radio", o: ["Messenger", "Viber", "Email"] },
      { k: "turnaround", t: "How fast can you usually approve?", type: "radio", o: ["Same day", "Within 24 hours", "Within 48 hours"] },
      { k: "shoot", t: "Best days and times for the on-site shoot", h: "Quieter hours are best, so patients aren't disturbed.", type: "text" },
      { k: "adfund", t: "Starting ad fund for December", h: "We suggest ₱5,000 to start, but it's your call. It's paid separately from our fee, and ads stop when it runs out. No credit card is linked.", type: "radio", o: ["₱5,000 is fine", "Lower than ₱5,000", "Higher than ₱5,000", "Let's talk first"] },
      { k: "adgoal", t: "What should the ads bring in?", type: "chips", o: ["More walk-ins", "More Messenger inquiries", "Company / APE clients", "Package sales"] },
      { k: "else", t: "Anything else we should know?", type: "area", wide: 1 }
    ] }
  ];
  var STEPS = [{ id: "about", n: 1, t: "About Prima" }, { id: "rules", n: 2, t: "Do's and don'ts" }, { id: "drafts", n: 3, t: "First look at the drafts" }, { id: "ops", n: 4, t: "Approvals and the shoot" }];
  var REACT = { love: "Love it", tweak: "OK, with changes", no: "Not for Prima" };

  function $(s) { return document.querySelector(s); }
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function uid() { var a = new Uint8Array(9); (window.crypto || window.msCrypto).getRandomValues(a); return "P-" + Array.prototype.map.call(a, function (b) { return ("0" + b.toString(16)).slice(-2); }).join(""); }

  // ---------- state ----------
  var S = { id: uid(), started: new Date().toISOString(), A: {}, R: {}, submittedAt: null };
  try { var saved = JSON.parse(localStorage.getItem(STORE) || "null"); if (saved && saved.id) S = Object.assign(S, saved); } catch (e) {}
  function persist() { try { localStorage.setItem(STORE, JSON.stringify(S)); } catch (e) {} }

  // ---------- render ----------
  function qHTML(q) {
    var id = "q_" + q.k, body;
    var head = (q.type === "area" || q.type === "text" ? '<label class="t" for="' + id + '">' : '<div class="t" id="' + id + '_l">') + esc(q.t) + (q.type === "area" || q.type === "text" ? "</label>" : "</div>") + (q.h ? '<div class="hint">' + esc(q.h) + "</div>" : "");
    if (q.type === "area") body = '<textarea id="' + id + '" data-k="' + q.k + '"></textarea>';
    else if (q.type === "text") body = '<input type="text" id="' + id + '" data-k="' + q.k + '">';
    else body = '<div class="opts" role="group" aria-labelledby="' + id + '_l">' + q.o.map(function (o) {
      return '<button type="button" class="opt" aria-pressed="false" data-k="' + q.k + '" data-multi="' + (q.type === "chips" ? 1 : 0) + '" data-max="' + (q.max || 0) + '" data-v="' + esc(o) + '">' + esc(o) + "</button>";
    }).join("") + "</div>";
    return '<div class="q' + (q.wide ? " wide" : "") + '">' + head + body + "</div>";
  }
  function partHTML(p) { return '<section class="part band" id="' + p.id + '"><div class="wrap"><h2>' + p.n + ". " + esc(p.title) + '</h2><p class="sub">' + esc(p.sub) + '</p><div class="qs">' + p.qs.map(qHTML).join("") + "</div></div></section>"; }
  $("#partsA").innerHTML = PARTS.slice(0, 2).map(partHTML).join("");
  $("#partsB").innerHTML = partHTML(PARTS[2]);
  function mediaHTML(d) {
    var imgs = d.imgs || [d.img];
    if (imgs.length === 1) return '<img src="' + esc(imgs[0]) + '" alt="Draft: ' + esc(d.title) + '" loading="lazy">';
    return '<div class="slides" tabindex="0" aria-label="' + esc(d.title) + ', ' + imgs.length + ' slides. Swipe to see more.">' + imgs.map(function (src, i) {
      return '<img src="' + esc(src) + '" alt="Draft: ' + esc(d.title) + ', slide ' + (i + 1) + ' of ' + imgs.length + '" loading="lazy">';
    }).join("") + '</div><div class="swipe">Carousel · ' + imgs.length + ' slides · swipe →</div>';
  }
  function cardHTML(d) {
    return '<article class="card"><span class="tag">Draft only · not the final design</span>' + mediaHTML(d) + '<div class="b"><h3>' + esc(d.title) + "</h3>" + (d.why ? '<p class="why">' + esc(d.why) + "</p>" : "") +
      '<div class="react" role="group" aria-label="Your reaction to ' + esc(d.title) + '">' + Object.keys(REACT).map(function (v) { return '<button type="button" class="opt" data-id="' + esc(d.id) + '" data-v="' + v + '" aria-pressed="false">' + REACT[v] + "</button>"; }).join("") + "</div>" +
      '<textarea data-note="' + esc(d.id) + '" aria-label="Comments on ' + esc(d.title) + '" placeholder="What would you change? (optional)"></textarea></div></article>';
  }
  var GROUPS = CFG.GROUPS || [{ id: "", title: "", plan: "" }];
  $("#draftGrid").innerHTML = GROUPS.map(function (g) {
    var items = DRAFTS.filter(function (d) { return (d.group || "") === g.id; });
    if (!items.length) return "";
    return '<div class="campaign">' + (g.title ? '<h3 class="ctitle">' + esc(g.title) + "</h3>" : "") + (g.plan ? '<p class="plan"><b>Our plan:</b> ' + esc(g.plan) + "</p>" : "") +
      '<div class="grid">' + items.map(cardHTML).join("") + "</div></div>";
  }).join("");

  function filled(v) { return Array.isArray(v) ? v.length > 0 : String(v == null ? "" : v).trim() !== ""; }
  function paint(fillInputs) {
    document.querySelectorAll("[data-k]").forEach(function (el) {
      var v = S.A[el.dataset.k];
      if (el.classList.contains("opt")) el.setAttribute("aria-pressed", String(Array.isArray(v) ? v.indexOf(el.dataset.v) > -1 : v === el.dataset.v));
      else if (fillInputs) el.value = v || "";
    });
    document.querySelectorAll(".react .opt").forEach(function (el) { var r = S.R[el.dataset.id] || {}; el.setAttribute("aria-pressed", String(r.v === el.dataset.v)); });
    if (fillInputs) document.querySelectorAll("[data-note]").forEach(function (el) { el.value = (S.R[el.dataset.note] || {}).n || ""; });

    var counts = {};
    PARTS.forEach(function (p) { counts[p.id] = [p.qs.filter(function (q) { return filled(S.A[q.k]); }).length, p.qs.length]; });
    counts.drafts = [DRAFTS.filter(function (d) { return S.R[d.id] && S.R[d.id].v; }).length, DRAFTS.length];
    $("#steps").innerHTML = STEPS.map(function (s) {
      var c = counts[s.id], done = c[1] > 0 && c[0] === c[1];
      return '<li class="' + (done ? "done" : "") + '"><a href="#' + s.id + '"><span class="dot">' + (done ? "✓" : s.n) + "</span><span>" + esc(s.t) + '</span><span class="cnt">' + c[0] + " of " + c[1] + "</span></a></li>";
    }).join("");
    var a = 0, b = 0; Object.keys(counts).forEach(function (k) { a += counts[k][0]; b += counts[k][1]; });
    $("#barFill").style.width = (b ? Math.round(a / b * 100) : 0) + "%";
    $("#pct").textContent = a + " of " + b + " answered";
    var sm = $("#sentMsg");
    if (S.submittedAt) { sm.hidden = false; sm.textContent = "Sent on " + new Date(S.submittedAt).toLocaleString("en-PH", { dateStyle: "medium", timeStyle: "short" }) + ". Salamat po! Any changes you make still reach us."; }
  }

  // ---------- sheet sync ----------
  // Sheet columns use the question text, so the Google Sheet reads like the form.
  function flatten() {
    var f = {};
    PARTS.forEach(function (p) { p.qs.forEach(function (q, i) { var v = S.A[q.k]; f[p.n + "." + (i + 1) + " " + q.t] = Array.isArray(v) ? v.join(", ") : (v || ""); }); });
    DRAFTS.forEach(function (d) { var r = S.R[d.id] || {}; f["Draft: " + d.title + " (reaction)"] = REACT[r.v] || ""; f["Draft: " + d.title + " (comment)"] = r.n || ""; });
    return f;
  }
  function payload(submitted) { return JSON.stringify({ id: S.id, started: S.started, submitted: !!submitted, fields: flatten() }); }
  function setState(t) { $("#saveState").textContent = t; }

  var timer = null, dirty = false, inflight = false;
  function queue() {
    dirty = true; persist();
    if (!ENDPOINT) { setState("Saved on this device"); return; }
    setState("Saving…"); clearTimeout(timer); timer = setTimeout(flush, 2000);
  }
  function post(submitted) {
    return fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: payload(submitted) })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (!j || !j.ok) throw new Error((j && j.error) || "save failed"); return j; });
  }
  function flush() {
    if (!ENDPOINT || !dirty) return Promise.resolve();
    if (inflight) { clearTimeout(timer); timer = setTimeout(flush, 1000); return Promise.resolve(); }
    inflight = true; dirty = false;
    return post(!!S.submittedAt).then(function () { setState("All changes saved"); })
      .catch(function () { dirty = true; setState("Couldn't reach the server. Your answers are kept on this device; we'll try again."); clearTimeout(timer); timer = setTimeout(flush, 8000); })
      .then(function () { inflight = false; });
  }
  window.addEventListener("pagehide", function () {
    if (ENDPOINT && dirty && navigator.sendBeacon) { try { navigator.sendBeacon(ENDPOINT, new Blob([payload(!!S.submittedAt)], { type: "text/plain;charset=utf-8" })); dirty = false; } catch (e) {} }
  });

  // ---------- events ----------
  document.addEventListener("input", function (e) {
    var t = e.target;
    if (t.dataset && t.dataset.k) { S.A[t.dataset.k] = t.value; paint(false); queue(); }
    else if (t.dataset && t.dataset.note) { var id = t.dataset.note; S.R[id] = S.R[id] || {}; S.R[id].n = t.value; queue(); }
  });
  document.addEventListener("click", function (e) {
    var b = e.target.closest(".opt[data-k]");
    if (b) {
      var k = b.dataset.k, v = b.dataset.v;
      if (b.dataset.multi === "1") {
        var arr = Array.isArray(S.A[k]) ? S.A[k].slice() : [], max = +b.dataset.max, i = arr.indexOf(v);
        if (i > -1) arr.splice(i, 1); else { if (max && arr.length >= max) arr.shift(); arr.push(v); }
        S.A[k] = arr;
      } else S.A[k] = S.A[k] === v ? "" : v;
      paint(false); queue(); return;
    }
    var r = e.target.closest(".react .opt");
    if (r) { var id = r.dataset.id; S.R[id] = S.R[id] || {}; S.R[id].v = S.R[id].v === r.dataset.v ? "" : r.dataset.v; paint(false); queue(); return; }
    var im = e.target.closest(".card img");
    if (im) { $("#zoomImg").src = im.src; $("#zoomImg").alt = im.alt; $("#zoom").showModal(); return; }
    if (e.target.id === "zoom" || e.target.id === "zoomClose") $("#zoom").close();
  });

  $("#sendBtn").addEventListener("click", function () {
    var btn = this; S.submittedAt = new Date().toISOString(); persist(); paint(false);
    if (!ENDPOINT) { $("#copyMsg").textContent = "This page isn't connected yet. Please tap \"Copy my answers\" and paste them to us in Messenger."; return; }
    btn.disabled = true; btn.textContent = "Sending…"; clearTimeout(timer);
    var go = function () { if (inflight) { setTimeout(go, 500); return; } inflight = true; dirty = false;
      post(true).then(function () { setState("Sent. Salamat po!"); btn.textContent = "Sent ✓"; })
        .catch(function () { dirty = true; S.submittedAt = null; persist(); $("#sentMsg").hidden = true; setState("Couldn't send. Please check your internet and tap Send again."); btn.textContent = "Send to R12:2 Creatives"; })
        .then(function () { inflight = false; btn.disabled = false; }); };
    go();
  });

  function summary() {
    var L = ["PRIMA ONBOARDING ANSWERS", ""], f = flatten();
    Object.keys(f).forEach(function (k) { L.push(k + ": " + (f[k] || "—")); });
    return L.join("\n");
  }
  $("#copyBtn").addEventListener("click", function () {
    var msg = $("#copyMsg");
    if (!navigator.clipboard) { msg.textContent = "Copying isn't available here. Please take screenshots instead."; return; }
    navigator.clipboard.writeText(summary()).then(function () { msg.textContent = "Copied. You can paste it in Messenger."; }, function () { msg.textContent = "Couldn't copy. Please take screenshots instead."; });
  });

  persist(); paint(true);
  setState(ENDPOINT ? (S.submittedAt ? "Sent. You can still edit." : "Ready") : "Saved on this device");
})();
