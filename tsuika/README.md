# 追加記事10本（2026年12月11日）

キーワード調査（ロングテール）で見つけた「まだ記事がない検索語」に向けた、読みもの10本です。
公式サイト（`~/workspace/shortcut-cho-site`）と同じ形のHTMLで作っています。

## 中身

| ファイル | タイトル | メインキーワード |
|---|---|---|
| `kiji/shortcut-tsukaenai.html` | ショートカットキーが使えない・効かないときの直し方 | ショートカットキー 使えない |
| `kiji/shortcut-hayamihyo.html` | ショートカットキー早見表（無料PDF） | ショートカットキー 一覧 印刷 |
| `kiji/copy-haritsuke-shortcut.html` | コピー・貼り付けのショートカットキー | コピー 貼り付け ショートカット |
| `kiji/ctrl-z-ctrl-y.html` | Ctrl+Zの反対はCtrl+Y | ctrl+z 反対 |
| `kiji/kensaku-chikan-shortcut.html` | 検索・置換のショートカット | 検索 ショートカット／置換 ショートカット |
| `kiji/hozon-shortcut.html` | 保存のショートカット | 保存 ショートカット |
| `kiji/shutdown-saikidou-shortcut.html` | シャットダウン・再起動のショートカット | シャットダウン ショートカット |
| `kiji/tango-touroku.html` | 単語登録のやり方（Windows） | 単語登録 |
| `kiji/excel-cell-kaigyou.html` | エクセルのセル内改行 | エクセル 改行 |
| `kiji/shortcut-quiz.html` | ショートカットキー練習クイズ | ショートカットキー 練習 |

そのほかのファイル：

- `assets/quiz-renshu.js`：練習クイズ（`shortcut-quiz.html`）の答え合わせ用
- `download/shortcut-hayamihyo.pdf`：早見表のPDF（A4・4ページ。まず覚える10個／Windows 34／Excel 33／Word 33）
- `_paste/kiji-index.html`：記事一覧（`kiji/index.html`）に貼る10行
- `_paste/sitemap.xml`：`sitemap.xml` に貼る11件（記事10本＋PDF）

## 公開の手順

1. **ファイルをコピーする**

   ```sh
   cd （このtsuikaフォルダ）
   cp kiji/*.html ~/workspace/shortcut-cho-site/kiji/
   cp assets/quiz-renshu.js ~/workspace/shortcut-cho-site/assets/
   mkdir -p ~/workspace/shortcut-cho-site/download
   cp download/shortcut-hayamihyo.pdf ~/workspace/shortcut-cho-site/download/
   ```

2. **記事一覧に足す**：`~/workspace/shortcut-cho-site/kiji/index.html` の `<ul class="related">` の最後（`</ul>` の直前）に、`_paste/kiji-index.html` の10行を貼ります。新しい記事を上に出したいときは、`<ul class="related">` の直後に貼ってください。

3. **サイトマップに足す**：`~/workspace/shortcut-cho-site/sitemap.xml` の `</urlset>` の直前に、`_paste/sitemap.xml` の中身を貼ります。

4. **手元で確かめる**（任意）

   ```sh
   cd ~/workspace/shortcut-cho-site
   python3 -m http.server 8000
   # http://localhost:8000/kiji/shortcut-quiz.html などを開く
   ```

5. **デプロイする**（サイトのREADMEと同じコマンド）

   ```sh
   cd ~/workspace/shortcut-cho-site
   python3 ~/workspace/custom-connectors/custom.cloudflare/bin/cf-wrangler.py pages deploy . --project-name shortcut-cho --branch main
   ```

6. **Search Consoleで送る**：サイトマップを再送信し、10本のURLをURL検査からインデックス登録をリクエストします。

## 公開日を変えるとき

記事の日付は「2026年12月11日」です。ほかの日に公開するときは、次の3か所をまとめて置き換えてください。

- 本文の `2026年12月11日`
- `datetime="2026-12-11"`
- 構造化データの `"datePublished": "2026-12-11"` と `"dateModified": "2026-12-11"`

```sh
cd ~/workspace/shortcut-cho-site
sed -i '' 's/2026年12月11日/2026年12月20日/g; s/2026-12-11/2026-12-20/g' \
  kiji/shortcut-tsukaenai.html kiji/shortcut-hayamihyo.html kiji/copy-haritsuke-shortcut.html \
  kiji/ctrl-z-ctrl-y.html kiji/kensaku-chikan-shortcut.html kiji/hozon-shortcut.html \
  kiji/shutdown-saikidou-shortcut.html kiji/tango-touroku.html kiji/excel-cell-kaigyou.html \
  kiji/shortcut-quiz.html
```

（`sed -i ''` はMacの書き方です。Linuxでは `sed -i` にします。`kiji/index.html` に貼った10行の日付も同じように直してください。）

## 記事台帳に足す行

`~/workspace/shortcut-cho-work/docs/kiji-daicho.md` に、次の10行を足してください。

```
2026-12-11｜ショートカットキーが使えない・効かないときの直し方｜ショートカットキー 使えない／効かない｜いつものキーが急に効かなくなり、故障か設定かわからない人｜集客｜kiji/shortcut-tsukaenai.html
2026-12-11｜ショートカットキー早見表（無料PDF）｜ショートカットキー 一覧 印刷／早見表｜机に貼れる一覧を印刷したい人｜集客（PDFからアプリへ）｜kiji/shortcut-hayamihyo.html
2026-12-11｜コピー・貼り付けのショートカットキー｜コピー 貼り付け ショートカット／値貼り付け ショートカット｜マウスでコピーしていて、キーでの方法とExcelの値だけ貼る方法を知りたい人｜集客｜kiji/copy-haritsuke-shortcut.html
2026-12-11｜Ctrl+Zの反対はCtrl+Y｜ctrl+z 反対／元に戻す 戻す｜Ctrl+Zで戻しすぎて、元に戻したい人｜集客｜kiji/ctrl-z-ctrl-y.html
2026-12-11｜検索・置換のショートカット｜検索 ショートカット／置換 ショートカット｜ExcelやWordで、言葉をまとめて探したい・置き換えたい人｜集客｜kiji/kensaku-chikan-shortcut.html
2026-12-11｜保存のショートカット｜保存 ショートカット／名前を付けて保存 ショートカット｜保存のたびにメニューを開いている人｜集客｜kiji/hozon-shortcut.html
2026-12-11｜シャットダウン・再起動のショートカット｜シャットダウン ショートカット／再起動 ショートカット｜マウスを使わずにパソコンを切りたい、固まって再起動したい人｜集客｜kiji/shutdown-saikidou-shortcut.html
2026-12-11｜単語登録のやり方（Windows）｜単語登録 やり方／ime 単語登録｜同じあいさつ文やアドレスを毎回打っている人｜集客｜kiji/tango-touroku.html
2026-12-11｜エクセルのセル内改行｜エクセル 改行 セル内／alt+enter 改行できない｜セルの中で改行しようとしてEnterで下のセルに移ってしまう人｜集客｜kiji/excel-cell-kaigyou.html
2026-12-11｜ショートカットキー練習クイズ｜ショートカットキー 練習／クイズ｜覚えたつもりのキーを、どれくらい覚えているか試したい人｜集客（アプリへ）｜kiji/shortcut-quiz.html
```

## 公開したあとにやること（任意）

- **既存記事からリンクする**：たとえば `shortcut-hajimete-10.html` → コピー・貼り付けとCtrl+Zの記事、`function-key-excel.html` → 「使えない・効かない」記事、ショートカット一覧の記事 → 早見表PDF。
- **X（旧Twitter）で告知する**：とくに早見表PDFと練習クイズ。
- **1〜3か月後に見直す**：Search Consoleで表示回数と順位を見て、伸びない記事はタイトルと冒頭を書き直し、更新日を変えます。

## 注意

- 手順やキーは、Microsoftの公式サポートページ（各記事の「出典」に記載）で確かめています。Windows・Officeの更新で変わることがあります。
- 見た目の確認は、サイトのzip（`shortcut-cho-site.zip`）に入っていた `assets/style.css` で行いました。公開中のCSSが新しくなっている場合は、手元で一度表示を確かめてください。
