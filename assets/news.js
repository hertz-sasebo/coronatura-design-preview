/* =========================================================
   お知らせ 記事ページの共通描画（3案で共通）／WordPress: single.php 相当
   - 導線は「トップのNEWS欄（最新3件）→ 記事ページ → トップへ戻る」の2階層
   - 一覧ページは持たない（?id なしで開いた場合はトップのNEWS欄へ移動）
   - 種類「公演情報」の投稿だけ公演情報の表を表示し、公演日が過ぎたら「終了しました」
   見た目は各案のHTML側のCSSで切り替える。クラス名は WP テーマでもそのまま使える想定。
   ========================================================= */
window.CNNews = (function () {
  const q = new URLSearchParams(location.search);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const parts = n => { const [y, m, d] = n.d.split("."); return { y, m: +m, d: +d }; };
  const dateHTML = n => { const p = parts(n); return `<time class="nw-date" datetime="${n.d.replace(/\./g, "-")}"><span class="y">${p.y}</span><span class="md">${p.m}.${p.d}</span><span class="w">${n.w}</span></time>`; };
  const ex = n => n.lead.length > 46 ? n.lead.slice(0, 46) + "…" : n.lead;
  // 公演の状態（公演日の翌日から「終了しました」）
  const status = n => {
    if (n.type !== "concert" || !n.ev) return "";
    const end = new Date(n.ev + "T23:59:59+09:00");
    return Date.now() > end ? `<span class="nw-st">終了しました</span>` : `<span class="nw-st up">開催予定</span>`;
  };
  // 状態バッジは3案共通の最小スタイル
  const st = document.createElement("style");
  st.textContent = `.nw-st{display:inline-block;font-size:11px;letter-spacing:.08em;line-height:1.9;padding:0 10px;border-radius:99px;background:#8d8781;color:#fff;font-family:"Noto Sans JP","Zen Maru Gothic",sans-serif;font-style:normal;font-weight:400;vertical-align:middle}.nw-st.up{background:#c0563f}.post-nav{display:flex!important;justify-content:center}.post-nav .none{display:none}`;
  document.head.appendChild(st);

  function item(n) {
    return `<a class="nw-item" href="?id=${n.id}">
      <figure class="nw-thumb"><img src="assets/img/${n.img}.jpg" alt="" loading="lazy"></figure>
      <div class="nw-txt">
        <div class="nw-meta">${dateHTML(n)}<span class="nw-cat">${esc(n.cat)}</span>${status(n)}</div>
        <h3 class="nw-ttl">${esc(n.t)}</h3>
        <p class="nw-ex">${esc(ex(n))}</p>
        <span class="nw-more">続きを読む</span>
      </div></a>`;
  }

  function single(root, n, opt) {
    const back = `${opt.top}#news`;
    document.title = `${n.t}｜女声合唱団 Coro Natura`;
    const rel = CN.news.filter(x => x !== n).slice(0, 3);
    root.innerHTML = `
      <div class="nw-bc"><a href="${opt.top}">TOP</a><span>/</span><a href="${back}">NEWS</a><span>/</span><em>${esc(n.t)}</em></div>
      <article class="post">
        <div class="post-head">
          <div class="nw-meta">${dateHTML(n)}<span class="nw-cat">${esc(n.cat)}</span>${status(n)}</div>
          <h1 class="post-ttl">${esc(n.t)}</h1>
        </div>
        <div class="post-grid">
          <figure class="post-eye"><img src="assets/img/${n.img}.jpg" alt="${esc(n.t)}"><figcaption>タップで拡大</figcaption></figure>
          <div class="post-main">
            <div class="post-body">${n.body.map(p => `<p>${esc(p)}</p>`).join("")}</div>
            ${n.type === "concert" && n.info ? `<dl class="post-info"><div class="post-info-h">公演情報 ${status(n)}</div>${n.info.map(([k, v]) => `<div class="r"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : ""}
            ${n.cta ? `<a class="post-cta" href="${opt.top}${n.cta[1]}">${esc(n.cta[0])}</a>` : ""}
            <div class="post-share"><span>SHARE</span>
              <a href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(location.href)}" target="_blank" rel="noopener">Facebook</a>
              <a href="https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(location.href)}" target="_blank" rel="noopener">LINE</a>
              <button type="button" class="copy">URLをコピー</button></div>
          </div>
        </div>
      </article>
      <div class="post-nav"><span class="older none"></span><a class="to-list" href="${back}">← TOPに戻る</a><span class="newer none"></span></div>
      ${rel.length ? `<section class="post-rel"><h2>その他のお知らせ</h2><div class="nw-list show">${rel.map(item).join("")}</div></section>` : ""}`;
    // 画像拡大
    const lb = document.createElement("div"); lb.className = "nw-lb"; lb.innerHTML = `<img alt=""><button aria-label="閉じる">✕</button>`; document.body.appendChild(lb);
    root.querySelector(".post-eye").onclick = () => { lb.querySelector("img").src = `assets/img/${n.img}.jpg`; lb.classList.add("on"); };
    lb.onclick = () => lb.classList.remove("on");
    addEventListener("keydown", e => { if (e.key === "Escape") lb.classList.remove("on"); });
    root.querySelector(".copy").onclick = function () { try { navigator.clipboard.writeText(location.href); this.textContent = "コピーしました"; } catch (e) { } };
  }

  function mount(opt) {
    const n = CN.news.find(x => x.id === q.get("id"));
    if (!n) { location.replace(`${opt.top}#news`); return; }  // 一覧ページは持たない
    document.body.classList.add("is-single");
    single(document.getElementById("news-root"), n, opt);
    scrollTo(0, 0);
  }
  return { mount };
})();
