/* =========================================================
   NEWS 一覧／記事ページの共通描画（3案で共通）
   - ?id=p1      … 記事ページ（WordPress: single.php）
   - ?cat=演奏会 … カテゴリ絞り込み（WordPress: category.php）
   - パラメータなし … 一覧ページ（WordPress: home.php / archive.php）
   見た目は各案のHTML側のCSSで切り替える。クラス名は WP テーマでもそのまま使える想定。
   ========================================================= */
window.CNNews = (function () {
  const q = new URLSearchParams(location.search);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const parts = n => { const [y, m, d] = n.d.split("."); return { y, m: +m, d: +d }; };
  const dateHTML = n => { const p = parts(n); return `<time class="nw-date" datetime="${n.d.replace(/\./g, "-")}"><span class="y">${p.y}</span><span class="md">${p.m}.${p.d}</span><span class="w">${n.w}</span></time>`; };
  const ex = n => n.lead.length > 46 ? n.lead.slice(0, 46) + "…" : n.lead;

  function item(n) {
    return `<a class="nw-item" href="?id=${n.id}">
      <figure class="nw-thumb"><img src="assets/img/${n.img}.jpg" alt="" loading="lazy"></figure>
      <div class="nw-txt">
        <div class="nw-meta">${dateHTML(n)}<span class="nw-cat">${esc(n.cat)}</span></div>
        <h3 class="nw-ttl">${esc(n.t)}</h3>
        <p class="nw-ex">${esc(ex(n))}</p>
        <span class="nw-more">続きを読む</span>
      </div></a>`;
  }

  function archive(root, opt) {
    const cats = CN.newsCats;
    let cur = q.get("cat") || "すべて";
    const count = c => c === "すべて" ? CN.news.length : CN.news.filter(n => n.cat === c).length;
    root.innerHTML = `
      <div class="nw-tabs" role="tablist">${cats.map(c => `<button data-c="${c}" class="${c === cur ? "on" : ""}">${c}<span class="n">${count(c)}</span></button>`).join("")}</div>
      <div class="nw-list"></div>
      <div class="nw-pager"><span class="prev">‹</span><span class="on">1</span><span class="next">›</span></div>`;
    const list = root.querySelector(".nw-list");
    function draw() {
      const L = CN.news.filter(n => cur === "すべて" || n.cat === cur);
      list.innerHTML = L.length ? L.map(item).join("") : `<p class="nw-empty">このカテゴリの投稿はまだありません。</p>`;
      list.classList.remove("show"); void list.offsetWidth; list.classList.add("show");
    }
    root.querySelectorAll(".nw-tabs button").forEach(b => b.onclick = () => {
      cur = b.dataset.c;
      root.querySelectorAll(".nw-tabs button").forEach(x => x.classList.toggle("on", x === b));
      history.replaceState(null, "", cur === "すべて" ? location.pathname : `?cat=${encodeURIComponent(cur)}`);
      draw();
    });
    draw();
  }

  function single(root, n, opt) {
    const i = CN.news.indexOf(n), newer = CN.news[i - 1], older = CN.news[i + 1];
    document.title = `${n.t}｜女声合唱団 Coro Natura`;
    const rel = CN.news.filter(x => x !== n).slice(0, 3);
    root.innerHTML = `
      <div class="nw-bc"><a href="${opt.top}">TOP</a><span>/</span><a href="?">NEWS</a><span>/</span><em>${esc(n.t)}</em></div>
      <article class="post">
        <div class="post-head">
          <div class="nw-meta">${dateHTML(n)}<a class="nw-cat" href="?cat=${encodeURIComponent(n.cat)}">${esc(n.cat)}</a></div>
          <h1 class="post-ttl">${esc(n.t)}</h1>
        </div>
        <div class="post-grid">
          <figure class="post-eye"><img src="assets/img/${n.img}.jpg" alt="${esc(n.t)}"><figcaption>タップで拡大</figcaption></figure>
          <div class="post-main">
            <div class="post-body">${n.body.map(p => `<p>${esc(p)}</p>`).join("")}</div>
            ${n.info ? `<dl class="post-info"><div class="post-info-h">公演情報</div>${n.info.map(([k, v]) => `<div class="r"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : ""}
            ${n.cta ? `<a class="post-cta" href="${opt.top}${n.cta[1]}">${esc(n.cta[0])}</a>` : ""}
            <div class="post-share"><span>SHARE</span>
              <a href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(location.href)}" target="_blank" rel="noopener">Facebook</a>
              <a href="https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(location.href)}" target="_blank" rel="noopener">LINE</a>
              <button type="button" class="copy">URLをコピー</button></div>
          </div>
        </div>
      </article>
      <div class="post-nav">
        ${older ? `<a class="older" href="?id=${older.id}"><small>前の記事</small><span>${esc(older.t)}</span></a>` : `<span class="older none"></span>`}
        <a class="to-list" href="?">一覧へ戻る</a>
        ${newer ? `<a class="newer" href="?id=${newer.id}"><small>次の記事</small><span>${esc(newer.t)}</span></a>` : `<span class="newer none"></span>`}
      </div>
      <section class="post-rel"><h2>その他のお知らせ</h2><div class="nw-list show">${rel.map(item).join("")}</div></section>`;
    // 画像拡大
    const lb = document.createElement("div"); lb.className = "nw-lb"; lb.innerHTML = `<img alt=""><button aria-label="閉じる">✕</button>`; document.body.appendChild(lb);
    root.querySelector(".post-eye").onclick = () => { lb.querySelector("img").src = `assets/img/${n.img}.jpg`; lb.classList.add("on"); };
    lb.onclick = () => lb.classList.remove("on");
    addEventListener("keydown", e => { if (e.key === "Escape") lb.classList.remove("on"); });
    root.querySelector(".copy").onclick = function () { try { navigator.clipboard.writeText(location.href); this.textContent = "コピーしました"; } catch (e) { } };
  }

  function mount(opt) {
    const root = document.getElementById("news-root");
    const id = q.get("id"), n = CN.news.find(x => x.id === id);
    document.body.classList.add(n ? "is-single" : "is-archive");
    if (n) single(root, n, opt); else archive(root, opt);
    scrollTo(0, 0);
  }
  return { mount };
})();
