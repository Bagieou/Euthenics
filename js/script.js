/* ===== EDIT HERE: all your content lists ===== */
const RESUME = { title: "Resume", file: "resume/Buenafe, Ieou Gheo.pdf" };

const CERTIFICATES = [
  { title: "Introduction to SAFe", issuer: "SimpliLean", date: "September 2026", file: "certificates/Introduction to SAFe (SimpliLearn).pdf" },
  { title: "Introduction to Scrumban", issuer: "SimpliLearn", date: "September 2026", file: "certificates/Introduction to Scrumban (SimpliLearn).pdf" },
  { title: "AWS Academy Graduate - Cloud Foundations - Training Badge", issuer: "AWS Academy", date: "December 2026", file: "certificates/AWS_Academy_Graduate_Cloud_Foundations_Training_Badge_Badge20261209-20-qvws5b.pdf" },
  // add more here
];

const REQUIREMENTS = [
  { label: "SSS Number", number: "00-0000088-8",  status: "Available", icon: "id" },
  { label: "Pag-IBIG MID Number", number: "0000-0000-0493",  status: "Available", icon: "home" },
  { label: "PhilHealth ID Number", number: "00-0000000522", status: "Available", icon: "shield" },
  { label: "TIN ID Number", number: "000000573", status: "Available", icon: "tax" },
];
/* EDIT HERE: get a free access key at https://web3forms.com (use the email you want messages delivered to) */
const CONTACT_CONFIG = { accessKey: "YOUR_WEB3FORMS_ACCESS_KEY", toEmail: "buenafegheo@gmail.com" };
const CONTACT = { email: CONTACT_CONFIG.toEmail, phone: "+63 9682984065", linkedin: "https://www.linkedin.com/in/ieou-buenafe-5999b62b9/", location: "Taguig City, Philippines" };
const HOVER_OPEN_MS = 3000; // hover time before a resume/certificate opens
const VISIBLE_DIGITS = 3; // how many trailing digits stay visible
/* ===== end of editable content ===== */

const ICONS = {
  menu: '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
  x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  trend: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  id: '<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="9" cy="12" r="2"/><path d="M14 10h5M14 14h5"/>',
  home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  mail: '<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><polyline points="22,6 12,13 2,6"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  tax: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="15" y1="12" x2="9" y2="18"/><circle cx="9.5" cy="12.5" r="1"/><circle cx="14.5" cy="17.5" r="1"/>',
};
const svg = n => '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[n] || "") + "</svg>";
const $ = (s, r = document) => r.querySelector(s);
const PDFJS = window.pdfjsLib;
if (PDFJS) PDFJS.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
const docs = new Map();
const loadDoc = f => { if (!PDFJS) return Promise.reject(new Error("no pdf.js")); if (!docs.has(f)) docs.set(f, PDFJS.getDocument(f).promise); return docs.get(f); };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

async function drawPage(doc, n, width) {
  const page = await doc.getPage(n), base = page.getViewport({ scale: 1 });
  const dpr = Math.min(window.devicePixelRatio || 1, 2), vp = page.getViewport({ scale: (width / base.width) * dpr });
  const c = document.createElement("canvas"); c.width = vp.width; c.height = vp.height; c.style.width = width + "px";
  await page.render({ canvasContext: c.getContext("2d"), viewport: vp }).promise; return c;
}

/* thumbnails: lazy + skeleton + placeholder */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; io.unobserve(e.target); renderThumb(e.target);
}), { rootMargin: "200px" });
async function renderThumb(el) {
  try {
    const doc = await loadDoc(el.dataset.file), c = await drawPage(doc, 1, 420);
    c.style.width = "100%"; c.style.height = "100%"; el.appendChild(c);
  } catch (e) {
    el.insertAdjacentHTML("beforeend", '<div class="ph"><span>Preview unavailable</span><span>Click to open</span></div>');
  }
  el.classList.remove("loading");
}
function watch(el, file) { el.dataset.file = file; el.classList.add("loading"); io.observe(el); }

/* lightbox */
const lb = $("#lb"), body = $("#lbBody");
let items = [], idx = 0, zoom = 1, token = 0, lastFocus = null;
function openLB(list, i, trigger) { items = list; idx = i; zoom = 1; lastFocus = trigger || document.activeElement; lb.hidden = false; document.body.style.overflow = "hidden"; show(); $("#close").focus(); }
function closeLB() {
  const r = lastFocus && lastFocus.getBoundingClientRect ? lastFocus.getBoundingClientRect() : null;
  blocked = r && px >= r.left && px <= r.right && py >= r.top && py <= r.bottom ? lastFocus : null;
  lb.hidden = true; body.innerHTML = ""; document.body.style.overflow = ""; token++; lastFocus && lastFocus.focus(); }
async function show() {
  const it = items[idx], my = ++token; $("#lbTitle").textContent = it.title + (it.issuer ? " — " + it.issuer : "");
  $("#dl").href = it.file; $("#tab").href = it.file; $("#prev").disabled = $("#next").disabled = items.length < 2;
  $("#prev").hidden = $("#next").hidden = items.length < 2; $("#zl").textContent = Math.round(zoom * 100) + "%";
  body.innerHTML = '<p class="lb-msg">Loading…</p>';
  try {
    const doc = await loadDoc(it.file), w = Math.min(body.clientWidth - 32, 900) * zoom, frag = document.createDocumentFragment();
    for (let n = 1; n <= Math.min(doc.numPages, 10); n++) { const c = await drawPage(doc, n, w); if (my !== token) return; frag.appendChild(c); }
    body.innerHTML = ""; body.appendChild(frag);
  } catch (e) {
    if (my !== token) return;
    body.innerHTML = '<iframe title="' + esc(it.title) + '" src="' + esc(it.file) + '"></iframe>'; // fallback
  }
}
const step = d => { idx = (idx + d + items.length) % items.length; zoom = 1; show(); };
const setZoom = z => { zoom = Math.max(.5, Math.min(3, z)); show(); };
$("#prev").onclick = () => step(-1); $("#next").onclick = () => step(1);
$("#zi").onclick = () => setZoom(zoom + .25); $("#zo").onclick = () => setZoom(zoom - .25); $("#close").onclick = closeLB;
body.addEventListener("click", e => { if (e.target === body) closeLB(); });
lb.addEventListener("click", e => { if (e.target === lb) closeLB(); });
document.addEventListener("keydown", e => {
  const m = !cm.hidden ? cm : !lb.hidden ? lb : null; if (!m) return;
  if (e.key === "Escape") m === cm ? closeCM() : closeLB();
  else if (m === lb && e.key === "ArrowRight" && items.length > 1) step(1);
  else if (m === lb && e.key === "ArrowLeft" && items.length > 1) step(-1);
  else if (e.key === "Tab") { // focus trap
    const f = [...m.querySelectorAll("button,a[href],input,textarea")].filter(x => !x.disabled && !x.hidden && x.offsetParent !== null);
    if (!f.length) return; const a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  }
});

/* hover-to-open (taps / keyboard Enter still work on touch and keyboard) */
const canHover = matchMedia("(hover:hover)").matches;
let px = 0, py = 0, blocked = null;
document.addEventListener("mousemove", e => { px = e.clientX; py = e.clientY; }, { passive: true });
function hoverOpen(el, open) {
  let t;
  if (canHover) {
    el.style.setProperty("--arm", HOVER_OPEN_MS + "ms");
    el.addEventListener("mouseenter", () => { if (el === blocked) return; clearTimeout(t); el.classList.add("arming"); t = setTimeout(() => { el.classList.remove("arming"); open(); }, HOVER_OPEN_MS); });
    el.addEventListener("mouseleave", () => { clearTimeout(t); el.classList.remove("arming"); if (el === blocked) blocked = null; });
  }
  el.addEventListener("click", e => { if (!canHover || e.detail === 0) open(); });
}

/* contact modal */
const cm = $("#cm"); let cmFocus = null;
function openCM(t) { cmFocus = t || document.activeElement; cm.hidden = false; document.body.style.overflow = "hidden"; $("#fn").focus(); }
function closeCM() { cm.hidden = true; document.body.style.overflow = ""; cmFocus && cmFocus.focus(); }
document.querySelectorAll("[data-contact]").forEach(b => b.onclick = () => openCM(b));
$("#cmClose").onclick = closeCM;
cm.addEventListener("click", e => { if (e.target === cm) closeCM(); });

/* resume */
const rt = $("#resumeThumb"); watch(rt, RESUME.file);
hoverOpen(rt, () => openLB([RESUME], 0, rt));

/* certificates */
$("#certGrid").innerHTML = CERTIFICATES.map((c, i) =>
  `<button class="card cert reveal" data-i="${i}" aria-label="View ${esc(c.title)}">
    <div class="thumb" data-file="${esc(c.file)}" role="img" aria-label="Preview of ${esc(c.title)}"></div>
    <h3>${esc(c.title)}</h3><p>${esc(c.issuer)} · ${esc(c.date)}</p></button>`).join("");
document.querySelectorAll(".cert").forEach(b => { watch($(".thumb", b), $(".thumb", b).dataset.file); hoverOpen(b, () => openLB(CERTIFICATES, +b.dataset.i, b)); });

/* requirements (plain numbers, masked) */
function mask(n) { let d = (n.match(/\d/g) || []).length, keep = d - VISIBLE_DIGITS; return n.replace(/\d/g, x => (keep-- > 0 ? "•" : x)); }
$("#reqGrid").innerHTML = REQUIREMENTS.map(r =>
  `<article class="card req reveal"><span class="ic" data-ic="${r.icon || "id"}"></span><div>
    <h3>${esc(r.label)}${r.optional ? ' <span class="opt">(if available)</span>' : ""}</h3>
    <span class="badge ${r.status === "Submitted" ? "sub" : "av"}">${esc(r.status)}</span>
    <div class="num" aria-label="Masked number">${esc(mask(r.number))}</div></div></article>`).join("");

/* contact (EDIT HERE in CONTACT above) + working email form */
$("#contactGrid").innerHTML =
  `<a class="card reveal" href="mailto:${esc(CONTACT.email)}"><span class="ic" data-ic="mail"></span><span><small>Email</small>${esc(CONTACT.email)}</span></a>
   <a class="card reveal" href="tel:${esc(CONTACT.phone.replace(/[^\d+]/g, ""))}"><span class="ic" data-ic="phone"></span><span><small>Phone</small>${esc(CONTACT.phone)}</span></a>
   <a class="card reveal" href="${esc(CONTACT.linkedin)}" target="_blank" rel="noopener"><span class="ic" data-ic="briefcase"></span><span><small>LinkedIn</small>${esc(CONTACT.linkedin.replace(/^https?:\/\/(www\.)?/, ""))}</span></a>
   <div class="card reveal"><span class="ic" data-ic="pin"></span><span><small>Location</small>${esc(CONTACT.location)}</span></div>`;
const form = $("#mailForm"), sendBtn = $("#sendBtn"), sendLbl = $("#sendLbl"), statusEl = $("#mailStatus");
const fields = { name: $("#fn"), email: $("#fe"), message: $("#fm") };
const COOLDOWN_MS = 30000; let cooldownUntil = 0, cdTimer = null;
function setErr(k, msg) { $("#err-" + k).textContent = msg || ""; fields[k].setAttribute("aria-invalid", msg ? "true" : "false"); }
function say(type, html) { statusEl.className = "status " + (html ? type : ""); statusEl.innerHTML = html || ""; }
function validate() {
  const e = $("#fe").value.trim();
  setErr("name", $("#fn").value.trim() ? "" : "Please enter your name.");
  setErr("email", !e ? "Please enter your email address." : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e) ? "" : "Please enter a valid email address.");
  setErr("message", $("#fm").value.trim().length >= 10 ? "" : "Please write at least 10 characters.");
  const bad = Object.values(fields).find(f => f.getAttribute("aria-invalid") === "true");
  if (bad) bad.focus(); return !bad;
}
Object.keys(fields).forEach(k => fields[k].addEventListener("input", () => { if (fields[k].getAttribute("aria-invalid") === "true") setErr(k, "") }));
function setBusy(b) { sendBtn.classList.toggle("busy", b); sendBtn.disabled = b; sendLbl.textContent = b ? "Sending..." : "Send Message"; }
function startCooldown() {
  cooldownUntil = Date.now() + COOLDOWN_MS; sendBtn.disabled = true; clearInterval(cdTimer);
  const tick = () => { const left = Math.ceil((cooldownUntil - Date.now()) / 1000);
    if (left <= 0) { clearInterval(cdTimer); sendBtn.disabled = false; sendLbl.textContent = "Send Message"; } else sendLbl.textContent = "Send again in " + left + "s"; };
  tick(); cdTimer = setInterval(tick, 1000);
}
function devWarn() {
  if (location.protocol === "file:") console.warn("[Contact form] The page is opened from file://. Web3Forms may block requests from file:// origins. Run a local server (python -m http.server) or deploy the site, then test again.");
  if (CONTACT_CONFIG.accessKey === "YOUR_WEB3FORMS_ACCESS_KEY") console.warn("[Contact form] CONTACT_CONFIG.accessKey is still the placeholder. Get a free key at https://web3forms.com and paste it into CONTACT_CONFIG at the top of the script.");
}
form.addEventListener("submit", async e => {
  e.preventDefault();
  if ($("#bot").value) return; // honeypot filled: silently block
  if (Date.now() < cooldownUntil) { say("bad", "Please wait a few seconds before sending another message."); return; }
  if (!validate()) { say("", ""); return; }
  const name = $("#fn").value.trim(), email = $("#fe").value.trim();
  const payload = { access_key: CONTACT_CONFIG.accessKey, name, email, subject: $("#fs").value.trim() || "New portfolio message from " + name, message: $("#fm").value.trim() };
  setBusy(true); say("", "");
  try {
    const res = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.success) throw new Error(data.message || "HTTP " + res.status);
    form.reset(); Object.keys(fields).forEach(k => setErr(k, ""));
    say("ok", "Thanks! Your message has been sent. I'll get back to you soon.");
    setBusy(false); startCooldown();
  } catch (err) {
    console.error("[Contact form] Send failed:", err); devWarn();
    say("bad", 'Sorry, your message could not be sent. Your input has been kept. Or email me directly at <a href="mailto:' + esc(CONTACT_CONFIG.toEmail) + '">' + esc(CONTACT_CONFIG.toEmail) + "</a>.");
    setBusy(false);
  }
});
document.querySelectorAll("[data-ic]").forEach(el => el.innerHTML = svg(el.dataset.ic));

/* nav, year, reveal */
const burger = $("#burger"), links = $("#links");
burger.onclick = () => { const o = links.classList.toggle("open"); burger.setAttribute("aria-expanded", o); burger.innerHTML = svg(o ? "x" : "menu"); };
links.addEventListener("click", e => { if (e.target.tagName === "A") { links.classList.remove("open"); burger.setAttribute("aria-expanded", false); burger.innerHTML = svg("menu"); } });
$("#yr").textContent = new Date().getFullYear();
const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); rv.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => rv.observe(el));
