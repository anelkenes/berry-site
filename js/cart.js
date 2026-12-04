(function (global) {
  const STORAGE = "berry-cart-v1";
  const WA_NUMBER = "77000000000";

  const ITEMS = [
    { id: "box-9",  group: "Box",     name: "Box, 9 ягод",            short: "9 ягод",        price: 6500,  freeFirst: false, img: "img/box-9.webp" },
    { id: "box-12", group: "Box",     name: "Box, 12 ягод",           short: "12 ягод",       price: 8500,  freeFirst: false, img: "img/box-12.webp" },
    { id: "box-16", group: "Box",     name: "Box, 16 ягод",           short: "16 ягод",       price: 11000, freeFirst: false, img: "img/box-16.webp" },
    { id: "box-20", group: "Box",     name: "Box, 20 ягод",           short: "20 ягод",       price: 14000, freeFirst: false, img: "img/box-20.webp" },
    { id: "box-25", group: "Box",     name: "Box, 25 ягод",           short: "25 ягод",       price: 17000, freeFirst: false, img: "img/box-25.webp" },
    { id: "box-30", group: "Box",     name: "Box, 30 ягод",           short: "30 ягод",       price: 21000, freeFirst: false, img: "img/box-30.webp" },
    { id: "box-35", group: "Box",     name: "Box, 35 ягод",           short: "35 ягод",       price: 24000, freeFirst: false, img: "img/box-35.webp" },
    { id: "box-40", group: "Box",     name: "Box, 40 ягод",           short: "40 ягод",       price: 27500, freeFirst: false, img: "img/box-40.webp" },
    { id: "box-55", group: "Box",     name: "Box, 55 ягод",           short: "55 ягод",       price: 37000, freeFirst: false, img: "img/box-55.webp" },
    { id: "heart-s",  group: "Сердце", name: "Сердце S, 12–14 ягод",  short: "S · 12–14 ягод", price: 9500,  freeFirst: false, img: "img/heart-s.webp" },
    { id: "heart-m",  group: "Сердце", name: "Сердце M, 20–21 ягода", short: "M · 20–21 ягода",price: 14500, freeFirst: false, img: "img/heart-m.webp" },
    { id: "heart-l",  group: "Сердце", name: "Сердце L, 25–26 ягод",  short: "L · 25–26 ягод", price: 18000, freeFirst: false, img: "img/heart-l.webp" },
    { id: "heart-xl", group: "Сердце", name: "Сердце XL, 30–32 ягоды",short: "XL · 30–32 ягоды",price: 21000, freeFirst: false, img: "img/heart-xl.webp" },
    { id: "shaiba-s",    group: "Шайба", name: "Шайба S, 11–12 ягод",    short: "S · 11–12 ягод",   price: 9500,  freeFirst: false, img: "img/shaiba-s.webp" },
    { id: "shaiba-m",    group: "Шайба", name: "Шайба M, 15–16 ягод",    short: "M · 15–16 ягод",   price: 13000, freeFirst: false, img: "img/shaiba-m.webp" },
    { id: "shaiba-l",    group: "Шайба", name: "Шайба L, 22–23 ягоды",   short: "L · 22–23 ягоды",  price: 17500, freeFirst: false, img: "img/shaiba-l.webp" },
    { id: "shaiba-xl",   group: "Шайба", name: "Шайба XL, 30–33 ягоды",  short: "XL · 30–33 ягоды", price: 23000, freeFirst: false, img: "img/shaiba-xl.webp" },
    { id: "shaiba-xxxl", group: "Шайба", name: "Шайба XXXL, 80–85 ягод", short: "XXXL · 80–85 ягод",price: 59000, freeFirst: false, img: "img/shaiba-xxxl.webp" },
    { id: "basket-s", group: "Корзина", name: "Корзина S", short: "S", price: 10500, freeFirst: false, img: "img/basket-s.webp" },
    { id: "basket-m", group: "Корзина", name: "Корзина M", short: "M", price: 14500, freeFirst: false, img: "img/basket-m.webp" },
    { id: "basket-l", group: "Корзина", name: "Корзина L", short: "L", price: 19000, freeFirst: false, img: "img/basket-l.webp" },
    { id: "kinder",        group: "Допы", name: "Киндер клубника",             short: "Киндер клубника",         price: 900,  freeFirst: false, img: "img/addon-kinder.webp" },
    { id: "banana",        group: "Допы", name: "Банан в шоколаде",            short: "Банан в шоколаде",        price: 500,  freeFirst: false, img: "img/addon-banana.webp" },
    { id: "pomegranate",   group: "Допы", name: "Гранат",                      short: "Гранат",                  price: 750,  freeFirst: false, img: "img/addon-pomegranate.webp" },
    { id: "eskimo",        group: "Допы", name: "Эскимо «картошка»",           short: "Эскимо «картошка»",       price: 1000, freeFirst: false, img: "img/addon-eskimo.webp" },
    { id: "blueberry-100", group: "Допы", name: "Голубика в шоколаде, ~100 г", short: "Голубика, ~100 г",        price: 2500, freeFirst: false, img: "img/addon-blueberry.webp" },
    { id: "blueberry-200", group: "Допы", name: "Голубика в шоколаде, ~200 г", short: "Голубика, ~200 г",        price: 4500, freeFirst: false, img: "img/addon-blueberry.webp" },
    { id: "blueberry-400", group: "Допы", name: "Голубика в шоколаде, ~400 г", short: "Голубика, ~400 г",        price: 8500, freeFirst: false, img: "img/addon-blueberry.webp" },
    { id: "letter",        group: "Допы", name: "Буква из шоколада",           short: "Буква из шоколада",       price: 300,  freeFirst: false, img: null, tile: "Б" },
    { id: "inscription",   group: "Допы", name: "Надпись из шоколада",         short: "Надпись из шоколада",     price: 1000, freeFirst: false, img: null, tile: "надпись" },
    { id: "topper",        group: "Допы", name: "Топпер",                      short: "Топпер",                  price: 1000, freeFirst: false, img: "img/addon-topper.webp" },
    { id: "card",          group: "Допы", name: "Открытка",                    short: "Открытка",                price: 200,  freeFirst: true,  img: "img/addon-card.webp" }
  ];

  const META = {
    "box-9":  { berries: 9,  occ: ["sorry", "date"] },
    "box-12": { berries: 12, occ: ["mar8", "sorry", "date"] },
    "box-16": { berries: 16, occ: ["mar8", "bday"], hit: true },
    "box-20": { berries: 20, occ: ["mar8", "mom"] },
    "box-25": { berries: 25, occ: ["bday"] },
    "box-30": { berries: 30, occ: ["bday"] },
    "box-35": { berries: 35, occ: ["bday"] },
    "box-40": { berries: 40, occ: ["bday"] },
    "box-55": { berries: 55, occ: ["bday"] },
    "heart-s":  { berries: 14, upto: true, occ: ["mar8", "sorry", "date"] },
    "heart-m":  { berries: 21, upto: true, occ: ["mar8", "mom", "date"], hit: true },
    "heart-l":  { berries: 26, upto: true, occ: ["bday", "mom"] },
    "heart-xl": { berries: 32, upto: true, occ: ["bday"] },
    "shaiba-s":    { berries: 12, upto: true, occ: ["sorry", "date"] },
    "shaiba-m":    { berries: 16, upto: true, occ: ["mar8", "mom"], hit: true },
    "shaiba-l":    { berries: 23, upto: true, occ: ["bday"] },
    "shaiba-xl":   { berries: 33, upto: true, occ: ["bday"] },
    "shaiba-xxxl": { berries: 85, upto: true, occ: ["bday"] },
    "basket-s": { occ: ["mar8", "mom"] },
    "basket-m": { occ: ["mar8", "mom"] },
    "basket-l": { occ: ["bday", "mom"] }
  };
  ITEMS.forEach((i) => Object.assign(i, META[i.id] || {}));
  const OCCASIONS = [
    { id: "mar8", label: "8 марта" },
    { id: "bday", label: "День рождения" },
    { id: "sorry", label: "Извиниться" },
    { id: "mom", label: "Для мамы" },
    { id: "date", label: "Свидание" }
  ];
  const isSet = (i) => i.group !== "Допы";

  const itemById = (id) => ITEMS.find((i) => i.id === id);

  const tengePlain = (n) => n.toLocaleString("ru-RU").replace(/,/g, "\u00A0") + "\u00A0₸";
  const tenge = (n) => n.toLocaleString("ru-RU").replace(/,/g, "\u00A0") + "\u00A0<span class=\"currency\">₸</span>";

  function lineSum(item, qty) {
    if (!item || qty <= 0) return 0;
    if (item.freeFirst) return Math.max(0, qty - 1) * item.price;
    return qty * item.price;
  }

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE) || "[]");
      return Array.isArray(raw) ? raw.filter((l) => itemById(l.id) && l.qty > 0) : [];
    } catch (e) {
      return [];
    }
  }

  function save(lines) {
    localStorage.setItem(STORAGE, JSON.stringify(lines));
  }

  function getLines() { return load(); }

  function add(id, qty) {
    const item = itemById(id);
    const n = Math.max(1, Number(qty) || 1);
    if (!item) return;
    const lines = load();
    const existing = lines.find((l) => l.id === id);
    if (existing) existing.qty = Math.min(99, existing.qty + n);
    else lines.push({ id, qty: n });
    save(lines);
    refreshUI();
  }

  function removeAt(index) {
    const lines = load();
    lines.splice(index, 1);
    save(lines);
    refreshUI();
  }

  function totals() {
    const lines = load().map((l) => {
      const item = itemById(l.id);
      return { ...l, item, sum: lineSum(item, l.qty) };
    });
    return { lines, total: lines.reduce((s, l) => s + l.sum, 0), count: lines.reduce((s, l) => s + l.qty, 0) };
  }

  function updateBadge() {
    const t = totals();
    document.querySelectorAll("[data-cart-count]").forEach((el) => {
      el.textContent = t.count ? String(t.count) : "";
      el.hidden = !t.count;
    });
  }

  function orderText(t) {
    const rows = ["Здравствуйте! Хочу оформить заказ в Berry.", ""];
    t.lines.forEach((l) => {
      const sum = l.sum === 0 ? "в подарок" : tengePlain(l.sum);
      rows.push(`• ${l.item.name} × ${l.qty} — ${sum}`);
    });
    rows.push(`Итого: ${tengePlain(t.total)}`);
    const extra = global.Berry && global.Berry.extraLines ? global.Berry.extraLines() : [];
    if (extra.length) rows.push("", ...extra);
    return rows.join("\n");
  }

  function waHref(t) {
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(orderText(t))}`;
  }

  function fillSelect(sel, selectedId) {
    if (!sel) return;
    const groups = [];
    ITEMS.forEach((item) => {
      let g = groups.find((x) => x.label === item.group);
      if (!g) { g = { label: item.group, items: [] }; groups.push(g); }
      g.items.push(item);
    });
    sel.innerHTML = groups.map((g) =>
      `<optgroup label="${g.label}">` +
      g.items.map((i) => {
        const hint = i.freeFirst ? `первая в подарок, далее ${tengePlain(i.price)}` : tengePlain(i.price);
        return `<option value="${i.id}">${i.name} — ${hint}</option>`;
      }).join("") +
      `</optgroup>`
    ).join("");
    if (selectedId && itemById(selectedId)) sel.value = selectedId;
  }

  const reduceMotion = () => global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function tweenTotal(el, to) {
    const from = Number(el.dataset.value || 0);
    el.dataset.value = String(to);
    if (from === to || reduceMotion()) { el.innerHTML = tenge(to); return; }
    const t0 = performance.now(), dur = 650;
    const id = (el._tw = (el._tw || 0) + 1);
    el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump");
    const step = (now) => {
      if (el._tw !== id) return;
      const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.innerHTML = tenge(Math.round((from + (to - from) * e) / 10) * 10);
      if (k < 1) requestAnimationFrame(step); else el.innerHTML = tenge(to);
    };
    requestAnimationFrame(step);
  }

  function renderCalculator(root) {
    if (!root) return;
    const t = totals();
    const list = root.querySelector("[data-order-list]");
    const empty = root.querySelector("[data-order-empty]");
    const totalEl = root.querySelector("[data-total]");
    const wa = root.querySelector("[data-wa]");
    if (empty) empty.hidden = t.lines.length > 0;
    if (list) {
      list.innerHTML = t.lines.map((l, i) => `
        <li class="order-line">
          <span class="name">${l.item.name} × ${l.qty}</span>
          <span class="amt">${l.sum === 0 ? "подарок" : tenge(l.sum)}</span>
          <button type="button" class="remove" data-remove="${i}" aria-label="Удалить ${l.item.name}">×</button>
        </li>`).join("");
    }
    if (totalEl) tweenTotal(totalEl, t.total);
    if (wa) {
      if (t.lines.length) {
        wa.href = waHref(t);
        wa.setAttribute("aria-disabled", "false");
        wa.setAttribute("target", "_blank");
        wa.setAttribute("rel", "noopener");
      } else {
        wa.href = "#";
        wa.setAttribute("aria-disabled", "true");
        wa.removeAttribute("target");
      }
    }
  }

  function bindCalculator(root) {
    if (!root) return;
    const sel = root.querySelector("[data-item-select]");
    const qtyEl = root.querySelector("[data-qty]");
    let qty = 1;
    const paintQty = () => { if (qtyEl) qtyEl.textContent = String(qty); };
    fillSelect(sel);
    paintQty();
    root.querySelector("[data-qty-minus]")?.addEventListener("click", () => {
      qty = Math.max(1, qty - 1); paintQty();
    });
    root.querySelector("[data-qty-plus]")?.addEventListener("click", () => {
      qty = Math.min(99, qty + 1); paintQty();
    });
    root.querySelector("[data-add-btn]")?.addEventListener("click", () => {
      if (!sel || !sel.value) return;
      add(sel.value, qty);
      qty = 1;
      paintQty();
    });
    root.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-remove]");
      if (!btn) return;
      removeAt(Number(btn.dataset.remove));
    });
    renderCalculator(root);
  }

  const HEART = "";

  function visualHTML(item) {
    if (item.img) return `<img src="${item.img}" alt="${item.name}" loading="lazy" decoding="async">`;
    const word = item.tile && item.tile.length > 2;
    return `<div class="type-tile${word ? " is-word" : ""}" aria-hidden="true"><span>${item.tile || item.name.charAt(0)}</span></div>`;
  }

  function cardHTML(item, i, ctx) {
    const price = item.freeFirst ? `<span class="price-note">первая в подарок, далее</span> ${tenge(item.price)}` : tenge(item.price);
    return `
      <article class="product-card">
        <div class="card-visual">
          ${visualHTML(item)}
          ${item.hit ? '<span class="hit-tag">Хит</span>' : ""}
          <button type="button" class="plus" data-add="${item.id}" aria-label="Добавить ${item.name}"><span aria-hidden="true">+</span></button>
        </div>
        <div class="card-meta">
          <h3>${ctx ? item.name : item.short}</h3>
          <p class="price">${price}</p>
        </div>
      </article>`;
  }

  const view = { occ: "" };
  function setOcc(id) { view.occ = OCCASIONS.some((o) => o.id === id) ? id : ""; }
  const matches = (item) => !view.occ || !isSet(item) || (item.occ || []).includes(view.occ);

  function renderCatalog(root) {
    if (!root) return;
    const groups = [];
    ITEMS.filter(matches).forEach((item) => {
      let g = groups.find((x) => x.label === item.group);
      if (!g) { g = { label: item.group, items: [] }; groups.push(g); }
      g.items.push(item);
    });
    const slugs = { "Box": "box", "Сердце": "heart", "Шайба": "shaiba", "Корзина": "basket", "Допы": "addons" };
    root.innerHTML = groups.map((g) => `
      <section class="catalog-group section-tight" id="${slugs[g.label] || g.label}">
        <div class="wrap">
          <header class="group-head"><h2>${g.label}</h2><span class="group-count">${g.items.length}</span></header>
          <div class="product-grid">${g.items.map(cardHTML).join("")}</div>
        </div>
      </section>
    `).join("");
  }

  function bindAdds(scope) {
    (scope || document).addEventListener("click", (e) => {
      const btn = e.target.closest("[data-add]");
      if (!btn) return;
      add(btn.dataset.add, 1);
      btn.classList.add("is-added");
      clearTimeout(btn._t);
      btn._t = setTimeout(() => { btn.classList.remove("is-added"); }, 1100);
    });
  }

  function refreshUI() {
    updateBadge();
    document.querySelectorAll("[data-calc]").forEach(renderCalculator);
    if (global.Berry && global.Berry.onRefresh) global.Berry.onRefresh();
  }

  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[aria-disabled='true']");
    if (a) e.preventDefault();
  });

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-calc]").forEach(bindCalculator);
    const catalog = document.getElementById("catalog-root");
    if (catalog) renderCatalog(catalog);
    bindAdds(document);
    updateBadge();
  });

  global.Berry = {
    ITEMS, itemById, tenge, tengePlain, lineSum, load, save, getLines,
    add, removeAt, totals, fillSelect, renderCalculator, bindCalculator,
    renderCatalog, cardHTML, setOcc, view, OCCASIONS, isSet, matches, HEART,
    updateBadge, refreshUI, waHref, WA_NUMBER
  };
})(window);
