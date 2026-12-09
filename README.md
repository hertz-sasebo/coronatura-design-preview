# Coro Natura様 ホームページリニューアル デザイン案

- `index.html` … 3案の比較ページ
- `A_Classic.html` / `B_Harmony.html` / `C_Natura.html` … 各デザイン案（トップページ）
- `A_News.html` / `B_News.html` / `C_News.html` … お知らせ記事ページ（`?id=p1` で表示。一覧ページは持たず、トップのNEWS欄 → 記事 → トップの2階層）
- `assets/news.js` … お知らせ記事ページの共通描画（WP: single.php 相当。種類＝公演情報／お知らせ、公演日経過で「終了しました」）
- `assets/data.js` … 活動実績・お知らせの共通データ（WordPress化時は投稿／カスタム投稿に置き換え）

ローディング画面は初回訪問時のみ表示（URL末尾に `?loading` を付けると再表示）。
お問い合わせフォームはデザイン確認用のため送信されません。
