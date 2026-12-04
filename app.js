/* =========================================================================
 * 马克思主义者的传承 · 交互逻辑
 * 力导向传承图 + 国家名录检索 + 详情弹窗
 * ========================================================================= */

(function () {
  "use strict";
  const D = window.MARX_DATA;
  if (!D) return;

  /* ============================ 工具函数 ============================ */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ============================ 图谱 ============================ */
  function buildLegend() {
    const el = $("#graph-legend");
    el.innerHTML = Object.values(D.branches).map(function (b) {
      return '<span class="legend-item"><span class="legend-dot" style="background:' + b.color + '"></span>' + b.name + "</span>";
    }).join("");
  }

  function nodeRadius(d) {
    if (d.branch === "classical") return 22;
    if (d.branch === "origin") return 9;
    if (["lenin", "mao", "trotsky", "stalin", "luxemburg", "gramsci", "lukacs"].indexOf(d.id) >= 0) return 16;
    return 13;
  }

  function buildGraph() {
    const stage = $("#graph-stage");
    const svg = $("#graph-svg");
    const g = $("#graph-g");
    const edgeLayer = $("#graph-edges");
    const nodeLayer = $("#graph-nodes");
    const detailCard = $("#detail-card");
    const epochLayer = $("#epoch-bands");

    // 标记箭头
    const defs = svg.querySelector("defs");
    const marker = document.createElementNS("http://www.w3.org/2000/svg", "marker");
    marker.setAttribute("id", "arrow");
    marker.setAttribute("viewBox", "0 0 8 8");
    marker.setAttribute("refX", "8");
    marker.setAttribute("refY", "4");
    marker.setAttribute("markerWidth", "7");
    marker.setAttribute("markerHeight", "7");
    marker.setAttribute("orient", "auto");
    const mp = document.createElementNS("http://www.w3.org/2000/svg", "path");
    mp.setAttribute("d", "M0,0 L8,4 L0,8 Z");
    mp.setAttribute("fill", "rgba(255,255,255,0.3)");
    marker.appendChild(mp);
    defs.appendChild(marker);

    // 节点数据预处理
    const nodes = D.nodes.map(function (n) {
      return Object.assign({}, n, { r: nodeRadius(n), x: 0, y: 0, vx: 0, vy: 0 });
    });
    const nodeMap = {};
    nodes.forEach(function (n) { nodeMap[n.id] = n; });
    const edges = D.edges.map(function (e) {
      return { source: nodeMap[e.source], target: nodeMap[e.target], label: e.label || "", mutual: !!e.mutual };
    });

    // 尺寸与时代列位置
    let W = stage.clientWidth || 900;
    let H = stage.clientHeight || 600;
    const epochs = D.epochs;
    function epochX(e) {
      const m = 90;
      return m + (e / (epochs.length - 1)) * (W - 2 * m);
    }

    // 初始化位置
    nodes.forEach(function (n) {
      n.x = epochX(n.epoch) + (Math.random() - 0.5) * 40;
      n.y = H / 2 + (Math.random() - 0.5) * 160;
    });

    // 时代背景条
    function renderEpochBands() {
      epochLayer.innerHTML = "";
      epochs.forEach(function (ep) {
        const div = document.createElement("div");
        div.className = "epoch-band";
        const px = epochX(ep.id);
        div.style.left = px + "px";
        div.innerHTML = '<span class="epoch-tag">' + ep.name + " · " + ep.era + "</span>";
        epochLayer.appendChild(div);
      });
    }

    // 建 SVG 节点与边
    edges.forEach(function (e) {
      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("class", "graph-edge");
      if (!e.mutual) line.setAttribute("marker-end", "url(#arrow)");
      e.el = line;
      edgeLayer.appendChild(line);
      // 标签
      if (e.label) {
        const t = document.createElementNS("http://www.w3.org/2000/svg", "text");
        t.setAttribute("class", "edge-label");
        t.textContent = e.label;
        e.labelEl = t;
        edgeLayer.appendChild(t);
      }
    });

    nodes.forEach(function (n) {
      const grp = document.createElementNS("http://www.w3.org/2000/svg", "g");
      grp.setAttribute("class", "graph-node");
      grp.setAttribute("data-id", n.id);

      const halo = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      halo.setAttribute("class", "halo");
      halo.setAttribute("r", n.r + 5);
      halo.style.color = D.branches[n.branch].color;

      const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      c.setAttribute("class", "node-core");
      c.setAttribute("r", n.r);
      c.style.fill = D.branches[n.branch].color;
      c.style.stroke = "rgba(15,14,19,0.9)";
      c.style.strokeWidth = "2";

      const nameT = document.createElementNS("http://www.w3.org/2000/svg", "text");
      nameT.setAttribute("class", "name");
      nameT.setAttribute("dy", n.r + 16);
      nameT.textContent = n.name;

      const yearsT = document.createElementNS("http://www.w3.org/2000/svg", "text");
      yearsT.setAttribute("class", "years");
      yearsT.setAttribute("dy", n.r + 29);
      yearsT.textContent = n.years;

      grp.appendChild(halo);
      grp.appendChild(c);
      grp.appendChild(nameT);
      grp.appendChild(yearsT);

      nodeLayer.appendChild(grp);
      n.el = grp;
      n.core = c;
    });

    /* ---------------- 力导向模拟 ---------------- */
    let alpha = 1;
    const alphaMin = 0.008;
    const alphaDecay = 0.985;
    const friction = 0.84;
    const restLen = 128;
    const kSpring = 0.022;
    const kEpoch = 0.055;
    const kCenter = 0.010;

    function step() {
      const repulse = 2600;

      // 斥力
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          let dx = b.x - a.x, dy = b.y - a.y;
          let d2 = dx * dx + dy * dy;
          if (d2 < 1) d2 = 1;
          const d = Math.sqrt(d2);
          let f = repulse / d2;
          if (f > 30) f = 30;
          const fx = (dx / d) * f, fy = (dy / d) * f;
          a.vx -= fx; a.vy -= fy;
          b.vx += fx; b.vy += fy;
        }
      }

      // 弹簧
      edges.forEach(function (e) {
        const dx = e.target.x - e.source.x;
        const dy = e.target.y - e.source.y;
        const d = Math.max(Math.sqrt(dx * dx + dy * dy), 1);
        const f = (d - restLen) * kSpring;
        const fx = (dx / d) * f, fy = (dy / d) * f;
        e.source.vx += fx; e.source.vy += fy;
        e.target.vx -= fx; e.target.vy -= fy;
      });

      // 时代引力 + 中心引力
      nodes.forEach(function (n) {
        n.vx += (epochX(n.epoch) - n.x) * kEpoch;
        n.vy += (H / 2 - n.y) * kCenter;
      });

      // 积分
      nodes.forEach(function (n) {
        n.vx = (n.vx) * friction;
        n.vy = (n.vy) * friction;
        n.x += n.vx;
        n.y += n.vy;
      });

      alpha *= alphaDecay;
      if (alpha < alphaMin) alpha = alphaMin;

      render();
    }

    function render() {
      // 边
      edges.forEach(function (e) {
        const x1 = e.source.x, y1 = e.source.y;
        const x2 = e.target.x, y2 = e.target.y;
        e.el.setAttribute("x1", x1);
        e.el.setAttribute("y1", y1);
        e.el.setAttribute("x2", x2);
        e.el.setAttribute("y2", y2);
        if (e.labelEl) {
          e.labelEl.setAttribute("x", (x1 + x2) / 2);
          e.labelEl.setAttribute("y", (y1 + y2) / 2 - 6);
        }
      });
      // 节点
      nodes.forEach(function (n) {
        n.el.setAttribute("transform", "translate(" + n.x + "," + n.y + ")");
      });
    }

    /* ---------------- 缩放与平移 ---------------- */
    const t = { x: 0, y: 0, k: 1 };
    function applyTransform() {
      g.setAttribute("transform", "translate(" + t.x + "," + t.y + ") scale(" + t.k + ")");
    }
    applyTransform();

    function zoomAt(sx, sy, factor) {
      const k2 = clamp(t.k * factor, 0.35, 3.2);
      const wx = (sx - t.x) / t.k;
      const wy = (sy - t.y) / t.k;
      t.k = k2;
      t.x = sx - wx * k2;
      t.y = sy - wy * k2;
      applyTransform();
    }

    svg.addEventListener("wheel", function (e) {
      e.preventDefault();
      const rect = svg.getBoundingClientRect();
      zoomAt(e.clientX - rect.left, e.clientY - rect.top, e.deltaY < 0 ? 1.12 : 0.9);
    }, { passive: false });

    // 平移
    let panning = false, panX = 0, panY = 0;
    svg.addEventListener("pointerdown", function (e) {
      if (e.target === svg || e.target.classList.contains("epoch-band")) {
        panning = true;
        panX = e.clientX; panY = e.clientY;
        svg.classList.add("grabbing");
        svg.setPointerCapture(e.pointerId);
      }
    });
    svg.addEventListener("pointermove", function (e) {
      if (panning) {
        t.x += e.clientX - panX;
        t.y += e.clientY - panY;
        panX = e.clientX; panY = e.clientY;
        applyTransform();
      }
    });
    svg.addEventListener("pointerup", function () {
      panning = false;
      svg.classList.remove("grabbing");
    });

    // 节点拖拽
    let dragNode = null;
    nodeLayer.addEventListener("pointerdown", function (e) {
      const grp = e.target.closest(".graph-node");
      if (!grp) return;
      dragNode = nodeMap[grp.getAttribute("data-id")];
      svg.setPointerCapture(e.pointerId);
      svg.classList.add("grabbing");
      e.stopPropagation();
    });
    svg.addEventListener("pointermove", function (e) {
      if (!dragNode) return;
      const rect = svg.getBoundingClientRect();
      const sx = e.clientX - rect.left, sy = e.clientY - rect.top;
      dragNode.x = (sx - t.x) / t.k;
      dragNode.y = (sy - t.y) / t.k;
      dragNode.vx = 0; dragNode.vy = 0;
      alpha = 0.5;
      render();
    });
    svg.addEventListener("pointerup", function () {
      dragNode = null;
    });

    /* ---------------- 选中与详情 ---------------- */
    let selected = null;
    function select(id) {
      selected = id;
      $$(".graph-node", nodeLayer).forEach(function (grp) {
        grp.classList.toggle("selected", grp.getAttribute("data-id") === id);
      });
      showDetail(id);
    }

    function showDetail(id) {
      const n = nodeMap[id];
      if (!n) return;
      detailCard.innerHTML = "";
      const b = D.branches[n.branch];

      const close = document.createElement("button");
      close.className = "close";
      close.textContent = "×";
      close.addEventListener("click", function () { hideDetail(); });
      detailCard.appendChild(close);

      const branchTag = document.createElement("span");
      branchTag.className = "dc-branch";
      branchTag.style.background = b.color;
      branchTag.textContent = b.name;
      detailCard.appendChild(branchTag);

      const h3 = document.createElement("h3");
      h3.textContent = n.name;
      detailCard.appendChild(h3);

      const years = document.createElement("div");
      years.className = "dc-years";
      years.textContent = n.years + " · " + (n.role || "");
      detailCard.appendChild(years);

      const desc = document.createElement("div");
      desc.className = "dc-desc";
      desc.textContent = n.desc;
      detailCard.appendChild(desc);

      const works = document.createElement("div");
      works.className = "dc-works";
      works.innerHTML = "<h4>代表著作</h4>" + (n.works || []).map(function (w) {
        return '<div class="work">《' + w + "》</div>";
      }).join("");
      detailCard.appendChild(works);

      const link = document.createElement("a");
      link.className = "dc-link";
      link.href = n.url || D.source.url;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "在中文马克思主义文库中查阅 ↗";
      detailCard.appendChild(link);

      detailCard.classList.add("show");
    }

    function hideDetail() {
      detailCard.classList.remove("show");
      selected = null;
      $$(".graph-node", nodeLayer).forEach(function (g2) { g2.classList.remove("selected"); });
    }

    nodeLayer.addEventListener("click", function (e) {
      const grp = e.target.closest(".graph-node");
      if (!grp) return;
      select(grp.getAttribute("data-id"));
    });

    // 悬停高亮相邻边
    nodeLayer.addEventListener("pointerover", function (e) {
      const grp = e.target.closest(".graph-node");
      if (!grp) return;
      const id = grp.getAttribute("data-id");
      edges.forEach(function (ed) {
        const on = ed.source.id === id || ed.target.id === id;
        ed.el.classList.toggle("highlighted", on);
      });
    });
    nodeLayer.addEventListener("pointerout", function () {
      edges.forEach(function (ed) { ed.el.classList.remove("highlighted"); });
    });

    /* ---------------- 响应式 ---------------- */
    let resizeTimer;
    function onResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        W = stage.clientWidth || 900;
        H = stage.clientHeight || 600;
        renderEpochBands();
        alpha = 0.6;
      }, 120);
    }
    window.addEventListener("resize", onResize);

    /* ---------------- 启动 ---------------- */
    renderEpochBands();
    let frames = 0;
    function loop() {
      step();
      frames++;
      // 渲染若干帧后停止高频模拟，保留轻量稳定
      if (frames < 900 || dragNode) {
        requestAnimationFrame(loop);
      } else {
        // 低频保温
        setTimeout(function () {
          alpha = 0.05;
          requestAnimationFrame(loop);
        }, 800);
      }
    }
    loop();
  }

  /* ============================ 国家名录 ============================ */
  function buildCountries() {
    const grid = $("#countries-grid");
    const countEl = $("#country-count");
    let total = 0;

    D.countries.forEach(function (c) {
      total += c.figures.length;
      const card = document.createElement("article");
      card.className = "country-card";
      card.setAttribute("data-country", c.name);

      const head = document.createElement("div");
      head.className = "country-head";
      head.innerHTML =
        '<div class="country-code">' + c.code + "</div>" +
        '<div class="country-name">' + c.name + "</div>" +
        '<span class="country-count-num">' + c.figures.length + " 位</span>";
      card.appendChild(head);

      const list = document.createElement("div");
      list.className = "figures-list";
      c.figures.forEach(function (f) {
        const item = document.createElement("div");
        item.className = "figure-item";
        item.setAttribute("data-search", (c.name + " " + f.name + " " + f.school + " " + f.desc + " " + (f.works || []).join(" ")).toLowerCase());
        item.innerHTML =
          '<div class="figure-top">' +
            '<span class="figure-name">' + f.name + "</span>" +
            '<span class="figure-years">' + f.years + "</span>" +
            '<span class="figure-school">' + f.school + "</span>" +
          "</div>" +
          '<div class="figure-desc">' + f.desc + "</div>" +
          '<div class="figure-works"><b>代表作：</b>' + (f.works || []).map(function (w) { return "《" + w + "》"; }).join("、") + "</div>";
        item.addEventListener("click", function () { openFigureModal(c, f); });
        list.appendChild(item);
      });
      card.appendChild(list);
      grid.appendChild(card);
    });

    countEl.textContent = "共 " + D.countries.length + " 个国家/地区 · " + total + " 位马克思主义者";

    // 检索
    const input = $("#country-search");
    input.addEventListener("input", function () {
      const q = input.value.trim().toLowerCase();
      $$(".country-card", grid).forEach(function (card) {
        const items = $$(".figure-item", card);
        let visible = 0;
        items.forEach(function (it) {
          const hit = !q || it.getAttribute("data-search").indexOf(q) >= 0;
          it.style.display = hit ? "" : "none";
          if (hit) visible++;
        });
        card.classList.toggle("hidden", visible === 0);
      });
    });
  }

  /* ============================ 弹窗 ============================ */
  function openFigureModal(country, f) {
    const modal = $("#modal");
    $("#modal-country").textContent = country.name;
    $("#modal-name").textContent = f.name;
    $("#modal-years").textContent = f.years + " · " + f.school;
    $("#modal-desc").textContent = f.desc;
    $("#modal-works").textContent = (f.works || []).map(function (w) { return "《" + w + "》"; }).join("、");
    modal.classList.add("show");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    const modal = $("#modal");
    modal.classList.remove("show");
    document.body.style.overflow = "";
  }

  /* ============================ 初始化 ============================ */
  document.addEventListener("DOMContentLoaded", function () {
    $("#total-nodes").textContent = D.nodes.length;
    $("#total-edges").textContent = D.edges.length;
    $("#total-countries").textContent = D.countries.length;
    let fcount = 0; D.countries.forEach(function (c) { fcount += c.figures.length; });
    $("#total-figures").textContent = fcount;
    $("#source-link").href = D.source.url;
    $("#source-link").textContent = D.source.title;

    buildLegend();
    buildGraph();
    buildCountries();

    $("#modal-close").addEventListener("click", closeModal);
    $("#modal").addEventListener("click", function (e) { if (e.target === this) closeModal(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeModal(); hideDetailSafe(); }
    });

    // 平滑滚动导航
    $$(".nav-links a").forEach(function (a) {
      a.addEventListener("click", function (e) {
        const id = a.getAttribute("href");
        if (id && id.startsWith("#")) {
          e.preventDefault();
          const target = $(id);
          if (target) target.scrollIntoView({ behavior: "smooth" });
        }
      });
    });
  });

  function hideDetailSafe() {
    const dc = $("#detail-card");
    if (dc) dc.classList.remove("show");
  }
})();
