(() => {
  const WHATSAPP_PADRAO = "5571991408209";
  const STORAGE_KEY = "jm_carrinho";

  const $ = (s) => document.querySelector(s);
  const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const catById = Object.fromEntries(CATEGORIAS.map((c) => [c.id, c]));
  const prodById = Object.fromEntries(PRODUTOS.map((p) => [p.id, p]));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => String(s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  const waLink = (msg, phone = WHATSAPP_PADRAO) =>
    `https://wa.me/${phone}${msg ? "?text=" + encodeURIComponent(msg) : ""}`;

  // ---------- Links genéricos de WhatsApp ----------
  document.querySelectorAll("[data-wa]").forEach((a) => {
    a.href = waLink(a.dataset.msg || "Olá, JM Automotivos! Vim pelo site e gostaria de um orçamento.");
    a.target = "_blank";
    a.rel = "noopener";
  });

  // ---------- Estado ----------
  let filtro = "todos";
  let busca = "";
  let carrinho = {};
  try { carrinho = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch { carrinho = {}; }
  for (const id of Object.keys(carrinho)) if (!prodById[id]) delete carrinho[id];

  const salvar = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(carrinho)); } catch {} };

  // ---------- Categorias ----------
  $("#catGrid").innerHTML = CATEGORIAS.map((c) => {
    const n = PRODUTOS.filter((p) => p.categoria === c.id).length;
    return `<button class="cat" data-cat="${c.id}">
      <span class="cat__icon">${c.icone}</span>
      <span class="cat__name">${esc(c.nome)}</span>
      <span class="cat__count">${n} ${n === 1 ? "item" : "itens"}</span>
    </button>`;
  }).join("");

  $("#chips").innerHTML = [{ id: "todos", nome: "Todos" }, ...CATEGORIAS]
    .map((c) => `<button class="chip" role="tab" data-cat="${c.id}">${esc(c.nome)}</button>`).join("");

  const setFiltro = (id, rolar) => {
    filtro = id;
    document.querySelectorAll(".chip").forEach((b) => b.setAttribute("aria-selected", b.dataset.cat === id));
    render();
    if (rolar) $("#produtos").scrollIntoView({ behavior: "smooth" });
  };
  $("#chips").addEventListener("click", (e) => { const b = e.target.closest(".chip"); if (b) setFiltro(b.dataset.cat); });
  $("#catGrid").addEventListener("click", (e) => { const b = e.target.closest(".cat"); if (b) setFiltro(b.dataset.cat, true); });
  $("#search").addEventListener("input", (e) => { busca = norm(e.target.value.trim()); render(); });

  // ---------- Produtos ----------
  function card(p) {
    const cat = catById[p.categoria] || { icone: "⚙️", nome: "" };
    const img = p.imagem
      ? `<img src="${esc(p.imagem)}" alt="${esc(p.nome)}" loading="lazy">`
      : `<span class="card__ph" aria-hidden="true">${cat.icone}</span>`;
    const preco = p.preco != null
      ? `<span class="price">${brl(p.preco)}</span>`
      : `<span class="price price--ask">Consultar preço</span>`;
    const qtd = carrinho[p.id] || 0;
    return `<article class="card">
      <div class="card__media">${img}${p.destaque ? '<span class="badge">Destaque</span>' : ""}</div>
      <div class="card__body">
        <span class="card__cat">${esc(cat.nome)}${p.marca && p.marca !== "—" ? " · " + esc(p.marca) : ""}</span>
        <h3 class="card__title">${esc(p.nome)}</h3>
        ${p.aplicacao ? `<p class="card__app">${esc(p.aplicacao)}</p>` : ""}
        <div class="card__foot">
          ${preco}
          <button class="btn btn--add${qtd ? " is-in" : ""}" data-add="${esc(p.id)}">${qtd ? `No carrinho (${qtd})` : "Adicionar"}</button>
        </div>
      </div>
    </article>`;
  }

  function render() {
    const lista = PRODUTOS.filter((p) =>
      (filtro === "todos" || p.categoria === filtro) &&
      (!busca || norm([p.nome, p.marca, p.aplicacao, catById[p.categoria]?.nome].join(" ")).includes(busca))
    ).sort((a, b) => (b.destaque ? 1 : 0) - (a.destaque ? 1 : 0));
    $("#grid").innerHTML = lista.map(card).join("");
    $("#empty").hidden = lista.length > 0;
  }

  $("#grid").addEventListener("click", (e) => {
    const b = e.target.closest("[data-add]");
    if (!b) return;
    const id = b.dataset.add;
    carrinho[id] = (carrinho[id] || 0) + 1;
    salvar(); atualizarCarrinho(); render();
    toast(`${prodById[id].nome} adicionado ao carrinho`);
  });

  // ---------- Carrinho ----------
  const drawer = $("#drawer"), overlay = $("#overlay");
  const abrir = () => { drawer.classList.add("open"); drawer.setAttribute("aria-hidden", "false"); overlay.hidden = false; document.body.style.overflow = "hidden"; };
  const fechar = () => { drawer.classList.remove("open"); drawer.setAttribute("aria-hidden", "true"); overlay.hidden = true; document.body.style.overflow = ""; };
  $("#openCart").addEventListener("click", abrir);
  $("#closeCart").addEventListener("click", fechar);
  overlay.addEventListener("click", fechar);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") fechar(); });

  function itens() {
    return Object.entries(carrinho).filter(([, q]) => q > 0).map(([id, q]) => ({ p: prodById[id], q }));
  }

  function atualizarCarrinho() {
    const lista = itens();
    const totalQtd = lista.reduce((s, i) => s + i.q, 0);
    const total = lista.reduce((s, i) => s + (i.p.preco || 0) * i.q, 0);
    const temConsulta = lista.some((i) => i.p.preco == null);

    $("#cartCount").textContent = totalQtd;
    $("#cartCount").classList.toggle("show", totalQtd > 0);
    $("#cartEmpty").hidden = lista.length > 0;
    $("#cartFoot").hidden = lista.length === 0;
    $("#cartTotal").textContent = brl(total) + (temConsulta ? " + itens a consultar" : "");

    $("#cartItems").innerHTML = lista.map(({ p, q }) => `
      <li class="ci">
        <div class="ci__info">
          <b>${esc(p.nome)}</b>
          <small>${p.preco != null ? brl(p.preco) + " un." : "Consultar preço"}</small>
        </div>
        <div class="qty">
          <button data-dec="${esc(p.id)}" aria-label="Diminuir">−</button>
          <span>${q}</span>
          <button data-inc="${esc(p.id)}" aria-label="Aumentar">+</button>
        </div>
      </li>`).join("");
  }

  $("#cartItems").addEventListener("click", (e) => {
    const inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]");
    if (inc) carrinho[inc.dataset.inc]++;
    if (dec && --carrinho[dec.dataset.dec] <= 0) delete carrinho[dec.dataset.dec];
    if (inc || dec) { salvar(); atualizarCarrinho(); render(); }
  });

  $("#clearCart").addEventListener("click", () => { carrinho = {}; salvar(); atualizarCarrinho(); render(); });

  $("#checkout").addEventListener("click", () => {
    const lista = itens();
    if (!lista.length) return;
    const nome = $("#custName").value.trim();
    const carro = $("#custCar").value.trim();
    const total = lista.reduce((s, i) => s + (i.p.preco || 0) * i.q, 0);
    const linhas = lista.map(({ p, q }) =>
      `• ${q}x ${p.nome}${p.marca && p.marca !== "—" ? ` (${p.marca})` : ""} — ${p.preco != null ? brl(p.preco * q) : "consultar"}`);
    const msg = [
      "Olá, JM Automotivos! Gostaria de fazer o seguinte pedido pelo site:",
      "",
      ...linhas,
      "",
      `*Total estimado:* ${brl(total)}${lista.some((i) => i.p.preco == null) ? " + itens a consultar" : ""}`,
      nome && `*Nome:* ${nome}`,
      carro && `*Veículo:* ${carro}`,
    ].filter((l) => typeof l === "string").join("\n");
    window.open(waLink(msg, $("#custPhone").value), "_blank", "noopener");
  });

  // ---------- Menu mobile ----------
  const menuBtn = $("#menuBtn"), nav = $("#nav");
  menuBtn.addEventListener("click", () => {
    const aberto = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", aberto);
  });
  nav.addEventListener("click", (e) => { if (e.target.tagName === "A") { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", false); } });

  // ---------- Toast ----------
  let tTimer;
  function toast(t) {
    const el = $("#toast");
    el.textContent = t;
    el.classList.add("show");
    clearTimeout(tTimer);
    tTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  $("#year").textContent = new Date().getFullYear();
  setFiltro("todos");
  atualizarCarrinho();
})();
