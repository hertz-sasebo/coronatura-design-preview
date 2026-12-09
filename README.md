# Coro Natura様 ホームページリニューアル デザイン案

- `index.html` … 3案の比較ページ
- `A_Classic.html` / `B_Harmony.html` / `C_Natura.html` … 各デザイン案（トップページ）
- `A_News.html` / `B_News.html` / `C_News.html` … お知らせ一覧（`?id=p1` で記事ページ、`?cat=演奏会` で絞り込み）
- `assets/news.js` … お知らせ一覧・記事ページの共通描画（WP: home.php / single.php 相当）
- `assets/data.js` … 活動実績・お知らせの共通データ（WordPress化時は投稿／カスタム投稿に置き換え）

ローディング画面は初回訪問時のみ表示（URL末尾に `?loading` を付けると再表示）。
お問い合わせフォームはデザイン確認用のため送信されません。
