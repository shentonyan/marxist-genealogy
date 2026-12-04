/* =========================================================================
 * 马克思主义者的传承 · 交互逻辑
 * 时代泳道谱系图 + 国家名录检索 + 详情弹窗
 * ========================================================================= */

(function () {
  "use strict";
  const D = window.MARX_DATA;
  if (!D) return;

  /* ============================ 工具函数 ============================ */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const NS = "http://www.w3.org/2000/svg";

  const BRANCH_ORDER = Object.keys(D.branches);

  function hexA(hex, a) {
    const h = hex.replace("#", "");
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    return "rgba(" + r + "," + g + "," + b + "," + a + ")";
  }

  // 统一书名号：数据里已有《》的不重复包裹
  function fmtWork(w) {
    const t = (w || "").trim();
    if (!t) return "";
    return t.charAt(0) === "《" ? t : "《" + t + "》";
  }

  // 把流派色与深色底混合成不透明色（避免连线透出卡片）
  function blendHex(hex, baseHex, t) {
    const a = hex.replace("#", ""), b = baseHex.replace("#", "");
    const mix = function (i) {
      const ca = parseInt(a.slice(i, i + 2), 16);
      const cb = parseInt(b.slice(i, i + 2), 16);
      const v = Math.round(cb + (ca - cb) * t);
      const s = v.toString(16);
      return s.length === 1 ? "0" + s : s;
    };
    return "#" + mix(0) + mix(2) + mix(4);
  }

  function mk(tag, attrs) {
    const el = document.createElementNS(NS, tag);
    if (attrs) for (const k in attrs) el.setAttribute(k, attrs[k]);
    return el;
  }

  /* ============================ 图例 ============================ */
  function buildLegend() {
    const html = Object.values(D.branches).map(function (b) {
      return '<span class="legend-item"><span class="legend-dot" style="background:' + b.color + '"></span>' + b.name + "</span>";
    }).join("");
    $("#graph-legend").innerHTML = html;
    const gl = $("#gantt-legend");
    if (gl) gl.innerHTML = html;
  }

  /* ============================ 图谱：时代泳道 + 卡片 ============================ */
  function buildGraph() {
    const stage = $("#graph-stage");
    const svg = $("#graph-svg");
    const g = $("#graph-g");
    const edgeLayer = $("#graph-edges");
    const nodeLayer = $("#graph-nodes");
    const arrowLayer = $("#graph-arrows");
    const labelLayer = $("#graph-labels");

    // 箭头默认隐藏：泳道的左→右顺序已表达时间方向
    arrowLayer.style.display = "none";
    const arrowToggle = $("#toggle-arrows");
    if (arrowToggle) {
      arrowToggle.addEventListener("click", function () {
        const show = arrowLayer.style.display === "none";
        arrowLayer.style.display = show ? "" : "none";
        arrowToggle.classList.toggle("active", show);
        arrowToggle.title = show ? "隐藏箭头" : "显示箭头";
      });
    }

    // 数据
    const nodes = D.nodes.map(function (n) { return Object.assign({}, n); });
    const nodeMap = {};
    nodes.forEach(function (n) { nodeMap[n.id] = n; });
    const edges = D.edges.map(function (e) {
      return { source: nodeMap[e.source], target: nodeMap[e.target], label: e.label || "", mutual: !!e.mutual };
    });

    // 版式常量
    const CARD_W = 146, CARD_H = 48, GAP_Y = 12, GAP_X = 16;
    const LANE_GAP = 44, HEADER_H = 66, PAD = 26, MAX_ROWS = 9;

    let worldW = 1000, worldH = 600;
    let lanes = [];
    const t = { x: 0, y: 0, k: 1 };

    function applyTransform() {
      g.setAttribute("transform", "translate(" + t.x + "," + t.y + ") scale(" + t.k + ")");
    }

    function nodeFont(name) {
      const L = name.length;
      if (L <= 5) return 14;
      if (L <= 7) return 13;
      if (L <= 9) return 12;
      return 11;
    }

    /* ---- 重心排序：按相邻时代邻居的位置重排泳道，减少连线交叉 ---- */
    function orderByBarycenter(groups) {
      const ord = {};
      function refresh() {
        groups.forEach(function (g) {
          g.forEach(function (n, i) { ord[n.id] = g.length > 1 ? i / (g.length - 1) : 0.5; });
        });
      }
      refresh();
      for (let pass = 0; pass < 4; pass++) {
        const order = [];
        for (let i = 0; i < groups.length; i++) order.push(i);
        if (pass % 2 === 1) order.reverse();
        order.forEach(function (li) {
          const g = groups[li];
          if (g.length < 2) return;
          const bc = {};
          g.forEach(function (n) {
            let sum = 0, cnt = 0;
            edges.forEach(function (e) {
              if (e.source.id === n.id && e.target.epoch !== n.epoch) { sum += ord[e.target.id]; cnt++; }
              else if (e.target.id === n.id && e.source.epoch !== n.epoch) { sum += ord[e.source.id]; cnt++; }
            });
            bc[n.id] = cnt ? sum / cnt : ord[n.id];
          });
          // 流派优先（同色聚拢便于分辨），同流派内按重心排序减少交叉
          g.sort(function (a, b) {
            const d = BRANCH_ORDER.indexOf(a.branch) - BRANCH_ORDER.indexOf(b.branch);
            return d !== 0 ? d : (bc[a.id] - bc[b.id]);
          });
          g.forEach(function (n, i) { ord[n.id] = g.length > 1 ? i / (g.length - 1) : 0.5; });
        });
      }
    }

    /* ---- 计算布局 ---- */
    function layout() {
      const groups = D.epochs.map(function (ep) {
        return nodes.filter(function (n) { return n.epoch === ep.id; });
      });
      groups.forEach(function (grp) {
        grp.sort(function (a, b) {
          return BRANCH_ORDER.indexOf(a.branch) - BRANCH_ORDER.indexOf(b.branch);
        });
      });

      orderByBarycenter(groups);

      let x = PAD;
      let maxBlock = 0;
      lanes = [];

      D.epochs.forEach(function (ep, ei) {
        const grp = groups[ei];
        const n = grp.length;
        const cols = Math.max(1, Math.ceil(n / MAX_ROWS));
        const rows = Math.ceil(n / cols);
        const blockH = rows * (CARD_H + GAP_Y) - GAP_Y;
        if (blockH > maxBlock) maxBlock = blockH;
        const laneW = cols * CARD_W + (cols - 1) * GAP_X;
        lanes.push({ ep: ep, grp: grp, cols: cols, rows: rows, laneW: laneW, x0: x, blockH: blockH });
        x += laneW + LANE_GAP;
      });

      worldW = x - LANE_GAP + PAD;
      worldH = HEADER_H + PAD + maxBlock + PAD;

      lanes.forEach(function (lane) {
        const topY = HEADER_H + PAD + (maxBlock - lane.blockH) / 2;
        lane.cy0 = topY;
        lane.grp.forEach(function (node, i) {
          const c = Math.floor(i / lane.rows);
          const r = i % lane.rows;
          node.cw = CARD_W;
          node.ch = CARD_H;
          node.cx = lane.x0 + c * (CARD_W + GAP_X) + CARD_W / 2;
          node.cy = topY + r * (CARD_H + GAP_Y) + CARD_H / 2;
        });
      });
    }

    /* ---- 自适应缩放 ---- */
    function fitView() {
      const W = stage.clientWidth || 1000;
      const H = stage.clientHeight || 620;
      const k = Math.min((W - 28) / worldW, (H - 28) / worldH);
      t.k = clamp(k, 0.2, 1.5);
      t.x = (W - worldW * t.k) / 2;
      t.y = (H - worldH * t.k) / 2;
    }

    /* ---- 渲染 ---- */
    function render() {
      edgeLayer.innerHTML = "";
      nodeLayer.innerHTML = "";

      // 时代表头 + 分隔线
      lanes.forEach(function (lane, idx) {
        const cx = lane.x0 + lane.laneW / 2;
        if (idx > 0) {
          edgeLayer.appendChild(mk("line", {
            x1: lane.x0 - LANE_GAP / 2, y1: HEADER_H - 14,
            x2: lane.x0 - LANE_GAP / 2, y2: worldH - PAD + 4,
            stroke: "rgba(255,255,255,0.055)", "stroke-dasharray": "3 9"
          }));
        }
        const title = mk("text", { x: cx, y: 26, class: "lane-title", "text-anchor": "middle" });
        title.textContent = lane.ep.name;
        edgeLayer.appendChild(title);

        const era = mk("text", { x: cx, y: 44, class: "lane-era", "text-anchor": "middle" });
        era.textContent = lane.ep.era;
        edgeLayer.appendChild(era);

        edgeLayer.appendChild(mk("line", {
          x1: cx - 22, y1: 53, x2: cx + 22, y2: 53,
          stroke: "rgba(229,56,59,0.55)", "stroke-width": 2, "stroke-linecap": "round"
        }));
      });

      // 连线（贝塞尔）+ 实心箭头
      edges.forEach(function (e) {
        const s = e.source, tgt = e.target;
        const sy = s.cy, ty = tgt.cy;
        let sx, tx, c1x, c2x;

        if (Math.abs(tgt.cx - s.cx) < 1) {
          // 同列：绕到右侧回环，从右边缘进入
          sx = s.cx + s.cw / 2;
          tx = tgt.cx + tgt.cw / 2;
          c1x = sx + 56;
          c2x = tx + 56;
        } else {
          const forward = tgt.cx > s.cx;
          sx = forward ? s.cx + s.cw / 2 : s.cx - s.cw / 2;
          tx = forward ? tgt.cx - tgt.cw / 2 : tgt.cx + tgt.cw / 2;
          const cc = Math.max(34, Math.abs(tx - sx) * 0.5) * (forward ? 1 : -1);
          c1x = sx + cc;
          c2x = tx - cc;
        }

        const edgeColor = D.branches[s.branch].color;

        const path = mk("path", {
          class: "graph-edge",
          d: "M" + sx + "," + sy + " C" + c1x + "," + sy + " " + c2x + "," + ty + " " + tx + "," + ty,
          fill: "none"
        });
        path.style.setProperty("--ec", hexA(edgeColor, 0.3));
        e.el = path;
        edgeLayer.appendChild(path);

        // 箭头：尖端精确落在线的终点，方向严格沿线
        const ARR_L = 7.5, ARR_W = 4.4;
        function makeArrow(px, py, dir) {
          const pts = dir >= 0
            ? px + "," + py + " " + (px - ARR_L) + "," + (py - ARR_W) + " " + (px - ARR_L) + "," + (py + ARR_W)
            : px + "," + py + " " + (px + ARR_L) + "," + (py - ARR_W) + " " + (px + ARR_L) + "," + (py + ARR_W);
          const poly = mk("polygon", {
            class: "graph-arrow",
            points: pts,
            fill: edgeColor,
            "fill-opacity": 0.95
          });
          arrowLayer.appendChild(poly);
          return poly;
        }

        const endDir = (tx - c2x) >= 0 ? 1 : -1;
        e.arrow = makeArrow(tx, ty, endDir);
        e.arrowColor = edgeColor;

        if (e.mutual) {
          const startDir = (sx - c1x) >= 0 ? 1 : -1;
          e.arrow2 = makeArrow(sx, sy, startDir);
        }

        if (e.label) {
          const mx = (sx + 3 * c1x + 3 * c2x + tx) / 8;
          const my = (sy + ty) / 2 - 7;
          const lg = mk("g", { class: "edge-label-group" });
          const lab = mk("text", { class: "edge-label", x: mx, y: my, "text-anchor": "middle" });
          lab.textContent = e.label;
          lg.appendChild(lab);
          labelLayer.appendChild(lg);
          let bb = null;
          try { bb = lab.getBBox(); } catch (err) { bb = null; }
          if (bb && bb.width > 0) {
            lg.insertBefore(mk("rect", {
              x: bb.x - 5, y: bb.y - 2, width: bb.width + 10, height: bb.height + 4, rx: 3,
              fill: "rgba(15,14,19,0.94)", stroke: "rgba(230,192,107,0.45)", "stroke-width": 0.7
            }), lab);
          }
          e.labelEl = lg;
        }
      });

      // 卡片节点
      nodes.forEach(function (n) {
        const b = D.branches[n.branch];
        const grp = mk("g", {
          class: "graph-node",
          "data-id": n.id,
          transform: "translate(" + n.cx + "," + n.cy + ")"
        });
        grp.style.color = b.color;

        grp.appendChild(mk("rect", {
          class: "card",
          x: -n.cw / 2, y: -n.ch / 2, width: n.cw, height: n.ch, rx: 9,
          fill: blendHex(b.color, "#17141d", 0.18), stroke: hexA(b.color, 0.8), "stroke-width": 1.4
        }));
        grp.appendChild(mk("rect", {
          x: -n.cw / 2 + 3, y: -n.ch / 2 + 8, width: 3, height: n.ch - 16, rx: 1.5, fill: b.color
        }));

        const nameT = mk("text", {
          class: "card-name", x: 3, y: -1,
          "text-anchor": "middle", "font-size": nodeFont(n.name)
        });
        nameT.textContent = n.name;
        grp.appendChild(nameT);

        const yearsT = mk("text", { class: "card-years", x: 3, y: 13, "text-anchor": "middle" });
        yearsT.textContent = n.years;
        grp.appendChild(yearsT);

        nodeLayer.appendChild(grp);
        n.el = grp;
      });
    }

    /* ---- 缩放 ---- */
    function zoomAt(sx, sy, factor) {
      const k2 = clamp(t.k * factor, 0.2, 4);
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

    /* ---- 缩放按钮 ---- */
    const zin = $("#zoom-in"), zout = $("#zoom-out"), zfit = $("#zoom-fit");
    if (zin) {
      zin.addEventListener("click", function () {
        const r = svg.getBoundingClientRect();
        zoomAt(r.width / 2, r.height / 2, 1.28);
      });
    }
    if (zout) {
      zout.addEventListener("click", function () {
        const r = svg.getBoundingClientRect();
        zoomAt(r.width / 2, r.height / 2, 0.78);
      });
    }
    if (zfit) {
      zfit.addEventListener("click", function () {
        layout();
        fitView();
        render();
        applyTransform();
        clearFocus();
      });
    }

    /* ---- 全屏 ---- */
    const zfull = $("#zoom-full");
    if (zfull) {
      zfull.addEventListener("click", function () {
        if (!document.fullscreenElement) {
          if (stage.requestFullscreen) {
            const p = stage.requestFullscreen();
            if (p && p.catch) p.catch(function () {});
          }
        } else if (document.exitFullscreen) {
          document.exitFullscreen();
        }
      });
    }

    // 进入/退出全屏后，尺寸变化，重新排版并适配
    document.addEventListener("fullscreenchange", function () {
      setTimeout(function () {
        layout();
        fitView();
        render();
        applyTransform();
      }, 120);
    });

    /* ---- 平移 ---- */
    let isPan = false, panX = 0, panY = 0;
    svg.addEventListener("pointerdown", function (e) {
      if (e.target === svg) {
        isPan = true; panX = e.clientX; panY = e.clientY;
        svg.classList.add("grabbing");
        svg.setPointerCapture(e.pointerId);
      }
    });
    svg.addEventListener("pointermove", function (e) {
      if (!isPan) return;
      t.x += e.clientX - panX;
      t.y += e.clientY - panY;
      panX = e.clientX; panY = e.clientY;
      applyTransform();
    });
    svg.addEventListener("pointerup", function () {
      isPan = false;
      svg.classList.remove("grabbing");
    });

    /* ---- 悬停聚焦：只保留与当前人物直接相关的节点与连线 ---- */
    function clearFocus() {
      edges.forEach(function (ed) {
        ed.el.classList.remove("highlighted");
        ed.el.classList.remove("dimmed");
        if (ed.labelEl) ed.labelEl.classList.remove("show");
        if (ed.arrow) {
          ed.arrow.setAttribute("fill", ed.arrowColor);
          ed.arrow.style.opacity = 1;
        }
        if (ed.arrow2) {
          ed.arrow2.setAttribute("fill", ed.arrowColor);
          ed.arrow2.style.opacity = 1;
        }
      });
      nodes.forEach(function (n) { n.el.classList.remove("muted"); });
    }

    nodeLayer.addEventListener("pointerover", function (e) {
      const grp = e.target.closest(".graph-node");
      if (!grp) return;
      const id = grp.getAttribute("data-id");
      const related = {};
      related[id] = true;
      edges.forEach(function (ed) {
        const on = ed.source.id === id || ed.target.id === id;
        ed.el.classList.toggle("highlighted", on);
        ed.el.classList.toggle("dimmed", !on);
        if (ed.labelEl) ed.labelEl.classList.toggle("show", on);
        if (ed.arrow) {
          ed.arrow.setAttribute("fill", on ? "#e6c06b" : ed.arrowColor);
          ed.arrow.style.opacity = on ? 1 : 0.07;
        }
        if (ed.arrow2) {
          ed.arrow2.setAttribute("fill", on ? "#e6c06b" : ed.arrowColor);
          ed.arrow2.style.opacity = on ? 1 : 0.07;
        }
        if (on) { related[ed.source.id] = true; related[ed.target.id] = true; }
      });
      nodes.forEach(function (n) {
        n.el.classList.toggle("muted", !related[n.id]);
      });
    });
    nodeLayer.addEventListener("pointerout", clearFocus);

    /* ---- 点击详情 ---- */
    nodeLayer.addEventListener("click", function (e) {
      const grp = e.target.closest(".graph-node");
      if (!grp) return;
      const n = nodeMap[grp.getAttribute("data-id")];
      if (n) openNodeModal(n);
    });

    /* ---- 响应式 ---- */
    let rt;
    window.addEventListener("resize", function () {
      clearTimeout(rt);
      rt = setTimeout(function () {
        layout();
        fitView();
        render();
        applyTransform();
      }, 160);
    });

    /* ---- 启动 ---- */
    layout();
    fitView();
    applyTransform();
    render();
  }

  /* ============================ 节点详情弹窗 ============================ */
  function uniq(arr) {
    const seen = {};
    return arr.filter(function (x) {
      if (seen[x]) return false;
      seen[x] = true;
      return true;
    });
  }

  function nodeName(id) {
    const n = D.nodes.find(function (x) { return x.id === id; });
    return n ? n.name : id;
  }

  function makeRelRow(label, names) {
    const row = document.createElement("div");
    row.className = "rel-row";
    const lb = document.createElement("span");
    lb.className = "rel-label";
    lb.textContent = label;
    row.appendChild(lb);
    const items = document.createElement("span");
    items.className = "rel-names";
    items.textContent = names.join("、");
    row.appendChild(items);
    return row;
  }

  function openNodeModal(n) {
    const modal = $("#modal");
    const b = D.branches[n.branch];
    $("#modal-country").textContent = b.name;
    $("#modal-name").textContent = n.name;
    $("#modal-years").textContent = n.years + (n.role ? " · " + n.role : "");
    $("#modal-desc").textContent = n.desc;
    $("#modal-works").textContent = (n.works || []).map(fmtWork).join("、");

    const rel = $("#modal-rel");
    if (rel) {
      rel.innerHTML = "";
      const fromNames = uniq(D.edges.filter(function (e) {
        return e.target === n.id;
      }).map(function (e) { return nodeName(e.source); }));
      const toNames = uniq(D.edges.filter(function (e) {
        return e.source === n.id;
      }).map(function (e) { return nodeName(e.target); }));
      if (fromNames.length) rel.appendChild(makeRelRow("思想渊源", fromNames));
      if (toNames.length) rel.appendChild(makeRelRow("影响后学", toNames));
      rel.style.display = (fromNames.length || toNames.length) ? "flex" : "none";
    }

    const link = $("#modal-link");
    if (link) {
      link.href = n.url || D.source.url;
      link.textContent = "在中文马克思主义文库中查阅 ↗";
      link.style.display = "inline-block";
    }
    modal.classList.add("show");
    document.body.style.overflow = "hidden";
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
          '<div class="figure-works"><b>代表作：</b>' + (f.works || []).map(fmtWork).join("、") + "</div>";
        item.addEventListener("click", function () { openFigureModal(c, f); });
        list.appendChild(item);
      });
      card.appendChild(list);
      grid.appendChild(card);
    });

    countEl.textContent = "共 " + D.countries.length + " 个国家/地区 · " + total + " 位马克思主义者";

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

  /* ============================ 生平甘特图 ============================ */
  function buildGantt() {
    const wrap = $("#gantt-wrap");
    const svg = $("#gantt-svg");
    if (!wrap || !svg) return;

    const rows = D.nodes.map(function (n) {
      const nums = (n.years || "").match(/\d{4}/g);
      if (!nums || !nums.length) return null;
      const birth = parseInt(nums[0], 10);
      const death = nums.length > 1 ? parseInt(nums[1], 10) : 2026;
      return { n: n, birth: birth, death: death };
    }).filter(Boolean).sort(function (a, b) {
      return a.birth - b.birth;
    });

    const W = Math.max(560, (wrap.clientWidth || 1000) - 12);
    const labelW = W < 760 ? 120 : 200;
    const plotW = W - labelW - 18;
    const rowH = 18;
    const topPad = 46;
    const H = topPad + rows.length * rowH + 14;
    const yearMin = 1720, yearMax = 2030;
    const xOf = function (y) {
      return labelW + ((y - yearMin) / (yearMax - yearMin)) * plotW;
    };

    function mkG(tag, attrs) {
      const el = document.createElementNS(NS, tag);
      if (attrs) for (const k in attrs) el.setAttribute(k, attrs[k]);
      return el;
    }

    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.innerHTML = "";

    // 年份刻度与网格
    for (let yr = 1740; yr <= 2020; yr += 20) {
      const gx = xOf(yr);
      svg.appendChild(mkG("line", {
        x1: gx, y1: topPad - 10, x2: gx, y2: H - 6,
        stroke: "rgba(255,255,255,0.055)"
      }));
      const tk = mkG("text", { x: gx, y: topPad - 18, "text-anchor": "middle", class: "gantt-tick" });
      tk.textContent = yr;
      svg.appendChild(tk);
    }
    svg.appendChild(mkG("line", {
      x1: labelW, y1: topPad - 8, x2: W - 16, y2: topPad - 8,
      stroke: "rgba(255,255,255,0.16)"
    }));

    // 每人生平条
    rows.forEach(function (row, i) {
      const y0 = topPad + i * rowH;
      const b = D.branches[row.n.branch];
      const g = mkG("g", { class: "gantt-row" });

      g.appendChild(mkG("rect", {
        class: "gantt-bg", x: 0, y: y0, width: W, height: rowH,
        fill: i % 2 === 0 ? "rgba(255,255,255,0.014)" : "transparent"
      }));

      const bx1 = xOf(row.birth);
      const bx2 = Math.max(xOf(row.death), bx1 + 4);
      g.appendChild(mkG("rect", {
        class: "gantt-bar",
        x: bx1, y: y0 + 4, width: bx2 - bx1, height: rowH - 8, rx: 3,
        fill: b.color, "fill-opacity": 0.9
      }));
      g.appendChild(mkG("circle", {
        cx: bx1, cy: y0 + rowH / 2, r: 2.4,
        fill: "#14121a", stroke: b.color, "stroke-width": 1.4
      }));

      const nm = mkG("text", { x: 12, y: y0 + 13, class: "gantt-name" });
      nm.textContent = row.n.name;
      g.appendChild(nm);

      const yr = mkG("text", { x: labelW - 8, y: y0 + 13, "text-anchor": "end", class: "gantt-years" });
      yr.textContent = row.n.years;
      g.appendChild(yr);

      const tip = mkG("title", {});
      tip.textContent = row.n.name + "（" + row.n.years + "）· " + b.name;
      g.appendChild(tip);

      g.addEventListener("click", function () { openNodeModal(row.n); });
      svg.appendChild(g);
    });
  }

  /* ============================ 弹窗 ============================ */
  function openFigureModal(country, f) {
    const modal = $("#modal");
    $("#modal-country").textContent = country.name;
    $("#modal-name").textContent = f.name;
    $("#modal-years").textContent = f.years + " · " + f.school;
    $("#modal-desc").textContent = f.desc;
    $("#modal-works").textContent = (f.works || []).map(fmtWork).join("、");
    const rel = $("#modal-rel");
    if (rel) {
      rel.innerHTML = "";
      rel.style.display = "none";
    }
    const link = $("#modal-link");
    if (link) link.style.display = "none";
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
    let fcount = 0;
    D.countries.forEach(function (c) { fcount += c.figures.length; });
    $("#total-figures").textContent = fcount;
    $("#source-link").href = D.source.url;
    $("#source-link").textContent = D.source.title;

    buildLegend();
    buildGraph();
    buildGantt();
    buildCountries();

    $("#modal-close").addEventListener("click", closeModal);
    $("#modal").addEventListener("click", function (e) {
      if (e.target === this) closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeModal();
    });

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

    // 甘特图随窗口宽度重绘
    let ganttTimer;
    window.addEventListener("resize", function () {
      clearTimeout(ganttTimer);
      ganttTimer = setTimeout(buildGantt, 200);
    });
  });
})();
