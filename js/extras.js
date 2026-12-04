(function () {
  const B = window.Berry;
  if (!B) return;
  const KEY = "berry-extras-v1";
  const COATS = [
    { id: "milk", label: "Молочный", cls: "c-milk" },
    { id: "white", label: "Белый", cls: "c-white" },
    { id: "pink", label: "Розовый", cls: "c-pink" }
  ];
  const TOPS = [
    { id: "pistachio", label: "Фисташка", cls: "t-pistachio" },
    { id: "raspberry", label: "Малина", cls: "t-raspberry" },
    { id: "coconut", label: "Кокос", cls: "t-coconut" },
    { id: "none", label: "Без посыпки", cls: "t-none" }
  ];
  const SLOTS = ["10:00–12:00", "12:00–14:00", "14:00–16:00", "16:00–18:00", "18:00–20:00"];
  const MAX_CARD = 140;

  let st = { setId: "", coat: {}, top: {}, card: "", date: "", slot: "" };
  try { Object.assign(st, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const sum = (o) => Object.values(o).reduce((a, b) => a + (b || 0), 0);
  const sets = () => B.ITEMS.filter((i) => i.berries);

  /* ---------- helpers: dates ---------- */
  const pad = (n) => String(n).padStart(2, "0");
  const isoOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  function parseISO(v) { const [y, m, d] = v.split("-").map(Number); return new Date(y, m - 1, d); }
  function dateLabel(v) {
    const t = parseISO(v).toLocaleDateString("ru-RU", { weekday: "short", day: "numeric", month: "long" });
    return t.charAt(0).toUpperCase() + t.slice(1);
  }
  /* demo availability: deterministic per date and slot */
  function slotsLeft(v, i) {
    const d = parseISO(v);
    return (d.getDate() * 5 + i * 3 + (d.getMonth() + 1) * 2) % 7;
  }
  function slotPast(v, i) {
    const now = new Date();
    if (v !== isoOf(now)) return false;
    return parseInt(SLOTS[i], 10) <= now.getHours() + 2;
  }
  const plural = (n, a, b, c) => (n % 10 === 1 && n % 100 !== 11 ? a : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? b : c);

  /* ---------- occasions ---------- */
  function chipsHTML(active, withAll) {
    return (withAll ? `<button type="button" class="chip${active ? "" : " is-on"}" data-occ="" aria-pressed="${!active}">Все</button>` : "") +
      B.OCCASIONS.map((o) => `<button type="button" class="chip${active === o.id ? " is-on" : ""}" data-occ="${o.id}" aria-pressed="${active === o.id}">${o.label}</button>`).join("");
  }
  function initOccasions() {
    const catalog = document.getElementById("catalog-root");
    const q = new URLSearchParams(location.search).get("occ");
    document.querySelectorAll("[data-occ-chips]").forEach((box) => {
      const mode = box.dataset.occChips; // "catalog" | "home"
      if (mode === "catalog") B.setOcc(q || "");
      else B.setOcc(B.view.occ || "bday");
      const paint = () => {
        box.innerHTML = chipsHTML(B.view.occ, mode === "catalog");
        if (mode === "catalog") B.renderCatalog(catalog);
        else renderOccRow();
      };
      box.addEventListener("click", (e) => {
        const b = e.target.closest("[data-occ]");
        if (!b) return;
        B.setOcc(b.dataset.occ);
        if (mode === "catalog") {
          const u = new URL(location.href);
          if (B.view.occ) u.searchParams.set("occ", B.view.occ); else u.searchParams.delete("occ");
          history.replaceState(null, "", u);
        }
        paint();
      });
      paint();
    });
  }
  function renderOccRow() {
    const row = document.querySelector("[data-occ-row]");
    if (!row) return;
    const picks = [];
    ["Box", "Сердце", "Шайба", "Корзина"].forEach((g) => {
      const list = B.ITEMS.filter((i) => i.group === g && (i.occ || []).includes(B.view.occ));
      const pick = list.find((i) => i.hit) || list[0];
      if (pick) picks.push(pick);
    });
    row.innerHTML = picks.map((it, i) => B.cardHTML(it, i, true)).join("");
    const more = document.querySelector("[data-occ-more]");
    if (more) more.href = "catalog.html?occ=" + B.view.occ;
  }
  function initHits() {
    const row = document.querySelector("[data-hits-row]");
    if (row) row.innerHTML = B.ITEMS.filter((i) => i.hit).map((it, i) => B.cardHTML(it, i, true)).join("") +
      '<a class="more-tile" href="catalog.html"><span>все наборы<br>в каталоге</span><b aria-hidden="true">→</b></a>';
  }

  /* ---------- flavor builder ---------- */
  function currentSet() {
    const id = st.setId && B.itemById(st.setId) && B.itemById(st.setId).berries ? st.setId : "";
    if (id) return B.itemById(id);
    const line = B.load().map((l) => B.itemById(l.id)).find((i) => i && i.berries);
    return line || B.itemById("box-16");
  }
  function trim(map, max) {
    let over = sum(map) - max;
    Object.keys(map).reverse().forEach((k) => { if (over > 0 && map[k]) { const d = Math.min(map[k], over); map[k] -= d; over -= d; } });
  }
  function berriesHTML(n) {
    const coats = [];
    COATS.forEach((c) => { for (let i = 0; i < (st.coat[c.id] || 0); i++) coats.push(c); });
    const tops = [];
    TOPS.forEach((t) => { for (let i = 0; i < (st.top[t.id] || 0); i++) tops.push(t); });
    let html = "";
    for (let i = 0; i < n; i++) {
      const c = coats[i], t = tops[i];
      const cls = ["berry", c ? c.cls : "is-empty", t && t.id !== "none" ? "has-t " + t.cls : ""].join(" ");
      html += `<span class="${cls}"></span>`;
    }
    return html;
  }
  function stepRow(group, o, n, total, max) {
    const full = total >= max;
    return `<div class="mix-row">
      <span class="swatch ${o.cls}" aria-hidden="true"></span>
      <span class="mix-name">${o.label}</span>
      <div class="stepper stepper-sm" role="group" aria-label="${o.label}">
        <button type="button" data-mix="${group}" data-key="${o.id}" data-d="-1" aria-label="Меньше: ${o.label}"${n ? "" : " disabled"}>−</button>
        <span class="qty" aria-live="polite">${n}</span>
        <button type="button" data-mix="${group}" data-key="${o.id}" data-d="1" aria-label="Больше: ${o.label}"${full ? " disabled" : ""}>+</button>
      </div>
    </div>`;
  }
  function renderFlavors() {
    const root = document.querySelector("[data-flavors]");
    if (!root) return;
    const set = currentSet();
    const max = set.berries;
    trim(st.coat, max); trim(st.top, max);
    const cT = sum(st.coat), tT = sum(st.top);
    const cols = Math.max(3, Math.ceil(Math.sqrt(max)));
    const opts = sets().map((i) => `<option value="${i.id}"${i.id === set.id ? " selected" : ""}>${i.name}${i.upto ? " (до " + i.berries + ")" : ""}</option>`).join("");
    root.innerHTML = `
      <div class="field">
        <label class="field-label" for="flavor-set">Набор</label>
        <select id="flavor-set" data-flavor-set>${opts}</select>
      </div>
      <div class="mix">
        <div class="mix-controls">
          <div class="mix-group">
            <p class="mix-head"><span>Шоколад</span><span class="mix-count${cT === max ? " is-full" : ""}">${cT} из ${max}</span></p>
            ${COATS.map((o) => stepRow("coat", o, st.coat[o.id] || 0, cT, max)).join("")}
          </div>
          <div class="mix-group">
            <p class="mix-head"><span>Посыпка</span><span class="mix-count${tT === max ? " is-full" : ""}">${tT} из ${max}</span></p>
            ${TOPS.map((o) => stepRow("top", o, st.top[o.id] || 0, tT, max)).join("")}
          </div>
          <button type="button" class="link-btn" data-mix-reset${cT || tT ? "" : " hidden"}>Сбросить</button>
        </div>
        <figure class="mix-preview">
          <div class="berry-box" style="--cols:${cols}" role="img" aria-label="Набор: ${cT} ягод в шоколаде из ${max}">${berriesHTML(max)}</div>
          <figcaption>${set.short.replace(/^[A-Z]+ · /, "")} · картинка примерная</figcaption>
        </figure>
      </div>`;
  }
  function bindFlavors() {
    const root = document.querySelector("[data-flavors]");
    if (!root) return;
    root.addEventListener("click", (e) => {
      const b = e.target.closest("[data-mix]");
      if (b && !b.disabled) {
        const g = b.dataset.mix === "coat" ? st.coat : st.top;
        const max = currentSet().berries;
        const next = (g[b.dataset.key] || 0) + Number(b.dataset.d);
        if (next >= 0 && sum(g) + Number(b.dataset.d) <= max) g[b.dataset.key] = next;
        persist(); renderFlavors(); B.refreshUI();
        const again = root.querySelector(`[data-mix="${b.dataset.mix}"][data-key="${b.dataset.key}"][data-d="${b.dataset.d}"]`);
        if (again && !again.disabled) again.focus();
        return;
      }
      if (e.target.closest("[data-mix-reset]")) { st.coat = {}; st.top = {}; persist(); renderFlavors(); B.refreshUI(); }
    });
    root.addEventListener("change", (e) => {
      if (e.target.matches("[data-flavor-set]")) { st.setId = e.target.value; persist(); renderFlavors(); B.refreshUI(); }
    });
    renderFlavors();
  }

  /* ---------- postcard ---------- */
  function paintCard() {
    const t = (st.card || "").trim();
    const el = document.querySelector("[data-card-text]");
    if (!el) return;
    el.textContent = t || "Ваш текст появится здесь";
    el.classList.toggle("is-placeholder", !t);
    el.classList.toggle("is-long", t.length > 70);
    const cnt = document.querySelector("[data-card-count]");
    if (cnt) cnt.textContent = `${(st.card || "").length} / ${MAX_CARD}`;
  }
  function bindCard() {
    const ta = document.querySelector("[data-card-input]");
    if (!ta) return;
    ta.maxLength = MAX_CARD;
    ta.value = st.card || "";
    ta.addEventListener("input", () => { st.card = ta.value; persist(); paintCard(); B.refreshUI(); });
    paintCard();
  }

  /* ---------- delivery ---------- */
  function renderSlots() {
    const box = document.querySelector("[data-slots]");
    if (!box) return;
    if (!st.date) { box.innerHTML = '<p class="hint">Выберите дату — покажем свободное время.</p>'; return; }
    if (st.slot && slotPast(st.date, SLOTS.indexOf(st.slot))) st.slot = "";
    box.innerHTML = SLOTS.map((s, i) => {
      const left = slotsLeft(st.date, i);
      const off = left === 0 || slotPast(st.date, i);
      const note = off ? "занято" : left <= 3 ? `осталось ${left} ${plural(left, "слот", "слота", "слотов")}` : "свободно";
      return `<button type="button" class="slot${st.slot === s ? " is-on" : ""}${left > 0 && left <= 3 && !off ? " is-low" : ""}" data-slot="${s}"${off ? " disabled" : ""} aria-pressed="${st.slot === s}">
        <span class="slot-time">${s}</span><span class="slot-note">${note}</span></button>`;
    }).join("");
  }
  function bindDelivery() {
    const inp = document.querySelector("[data-date]");
    const box = document.querySelector("[data-slots]");
    if (!inp || !box) return;
    const now = new Date(), max = new Date(); max.setDate(max.getDate() + 60);
    inp.min = isoOf(now); inp.max = isoOf(max);
    if (st.date && st.date < inp.min) { st.date = ""; st.slot = ""; }
    inp.value = st.date || "";
    inp.addEventListener("change", () => { st.date = inp.value; st.slot = ""; persist(); renderSlots(); B.refreshUI(); });
    box.addEventListener("click", (e) => {
      const b = e.target.closest("[data-slot]");
      if (!b || b.disabled) return;
      st.slot = b.dataset.slot; persist(); renderSlots(); B.refreshUI();
    });
    renderSlots();
  }

  /* ---------- text for WhatsApp + recap ---------- */
  function listText(defs, map) {
    return defs.filter((o) => map[o.id]).map((o) => `${o.label.toLowerCase()} ×${map[o.id]}`).join(", ");
  }
  B.extraLines = function () {
    const rows = [];
    const set = currentSet();
    const c = listText(COATS, st.coat), t = listText(TOPS, st.top);
    if (c || t) {
      rows.push(`Вкусы (${set.name}):`);
      if (c) rows.push(`• Шоколад: ${c}`);
      if (t) rows.push(`• Посыпка: ${t}`);
    }
    if ((st.card || "").trim()) rows.push(`Открытка: «${st.card.trim()}»`);
    if (st.date) rows.push(`Доставка: ${dateLabel(st.date)}${st.slot ? ", " + st.slot : ""}`);
    return rows;
  };
  function paintRecap() {
    const ul = document.querySelector("[data-recap]");
    if (!ul) return;
    const set = currentSet();
    const items = [];
    const cT = sum(st.coat), tT = sum(st.top);
    if (cT || tT) items.push(["Вкусы", `${cT} из ${set.berries} в шоколаде${tT ? `, ${tT} с посыпкой` : ""}`]);
    if ((st.card || "").trim()) items.push(["Открытка", "с текстом"]);
    if (st.date) items.push(["Доставка", `${dateLabel(st.date)}${st.slot ? ", " + st.slot : ""}`]);
    ul.hidden = !items.length;
    ul.innerHTML = items.map(([k, v]) => `<li><span>${k}</span><span>${esc(v)}</span></li>`).join("");
  }
  B.onRefresh = function () {
    paintRecap();
    // keep the builder's default set in sync with the order while the user has not chosen one
    if (!st.setId && document.querySelector("[data-flavors]")) {
      const sel = document.querySelector("[data-flavor-set]");
      const want = currentSet().id;
      if (sel && sel.value !== want) renderFlavors();
    }
  };

  /* ---------- size compare ---------- */
  const PHONE_CM = { w: 7, h: 15 };
  const sizeCm = (i) => Math.round(4.6 * Math.sqrt(i.berries));
  function initCompare() {
    const root = document.querySelector("[data-compare]");
    if (!root) return;
    const opts = sets().map((i) => `<option value="${i.id}">${i.name}${i.upto ? " (до " + i.berries + ")" : ""}</option>`).join("");
    root.innerHTML = `
      <div class="compare-bar">
        <div class="field"><label class="field-label" for="cmp-set">Набор</label><select id="cmp-set" data-cmp-select>${opts}</select></div>
        <button type="button" class="btn btn-ghost" data-cmp-add>Добавить в заказ</button>
      </div>
      <div class="compare-stage" data-cmp-stage>
        <div class="cmp-item cmp-phone">
          <svg viewBox="0 0 70 150" preserveAspectRatio="none" aria-hidden="true"><rect x="2" y="2" width="66" height="146" rx="11" fill="#fff" stroke="#3A2418" stroke-width="2.4"/><rect x="26" y="8" width="18" height="4" rx="2" fill="#3A2418" opacity=".85"/><path d="M35 120c-.3-.2-8-5-10.3-10.3-1.6-3.8.5-7.7 4.7-7.7 2.3 0 3.8 1.3 5.5 3.3 1.700-2 3.400-3.300 5.600-3.300 4.200 0 6.300 3.900 4.700 7.700C43 115 35.300 119.800 35 120z" fill="none" stroke="#EC4A8C" stroke-width="2"/></svg>
          <span class="cmp-label">телефон ≈ 15&nbsp;см</span>
        </div>
        <div class="cmp-item cmp-set"><img alt="" data-cmp-img><span class="cmp-label" data-cmp-label></span></div>
      </div>
      <p class="hint">Размеры примерные: считаем по числу ягод, точные уточним при заказе.</p>`;
    const sel = root.querySelector("[data-cmp-select]");
    const stage = root.querySelector("[data-cmp-stage]");
    const phone = stage.querySelector(".cmp-phone");
    const setEl = stage.querySelector(".cmp-set");
    const img = stage.querySelector("[data-cmp-img]");
    sel.value = "box-16";
    const draw = () => {
      const item = B.itemById(sel.value), cm = sizeCm(item);
      const W = stage.clientWidth - 28, H = stage.clientHeight - 64;
      const k = Math.min(W / (PHONE_CM.w + cm / 0.96 + 3), H / Math.max(PHONE_CM.h, cm / 0.96), 14);
      phone.querySelector("svg").style.cssText = `width:${PHONE_CM.w * k}px;height:${PHONE_CM.h * k}px`;
      img.src = item.img; img.style.width = `${(cm / 0.96) * k}px`;
      setEl.querySelector("[data-cmp-label]").innerHTML = `${item.group === "Box" ? "Box " + item.short : item.group + " " + item.short.split(" ")[0]} ≈ ${cm}&nbsp;см`;
    };
    sel.addEventListener("change", draw);
    window.addEventListener("resize", draw);
    root.querySelector("[data-cmp-add]").addEventListener("click", (e) => {
      B.add(sel.value, 1);
      const b = e.currentTarget, prev = b.textContent; b.textContent = "Добавлено ✓";
      setTimeout(() => { b.textContent = prev; }, 1100);
    });
    draw();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initOccasions();
    initHits();
    bindFlavors();
    bindCard();
    bindDelivery();
    initCompare();
    paintRecap();
  });
})();
