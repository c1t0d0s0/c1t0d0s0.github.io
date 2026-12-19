# c1t0d0s0.github.io

c1t0d0s0 が制作・公開している Web アプリのポータルサイトです。
GitHub Pages でビルドなしにそのまま公開しています（https://c1t0d0s0.y8n.org/）。

| ページ | 内容 |
|---|---|
| [`index.html`](https://c1t0d0s0.y8n.org/) | ポータル。各 Web アプリへのカード一覧（日本語／英語、ライト／ダーク） |
| [`study.html`](https://c1t0d0s0.y8n.org/study.html) | **THE LEARNING ZOO**。小学生向け学習アプリのリンク集 |
| [`desktop.html`](https://c1t0d0s0.y8n.org/desktop.html) | CDE（UNIX ワークステーション）風の Web デスクトップ。アプリをウィンドウで開ける |

ポータルと THE LEARNING ZOO は、それぞれ別の PWA としてインストールできます。

---

## ポータル（index.html）

- カードは `sitemap.xml` の `<lastmod>` が新しい順に並びます。1週間以内に更新されたカードには、キラキラの印が付きます。
- 日本語／英語の切り替えと、ライト／ダークテーマの切り替えができます（`app.js` の `I18N_DATA`）。
- 検索とカテゴリでの絞り込みができます。
- 構造化データ（JSON-LD）を `<head>` に持っています。

**アプリを追加するとき**は、次の4か所を更新します。

1. `index.html` のカード
2. `index.html` の JSON-LD（`WebApplication` と `ItemList` の項目、`numberOfItems`）
3. `app.js` の日英の文言
4. `sitemap.xml`

サムネイルは `assets/images/` に、`.webp` と `.jpg` の両方を置きます。

## THE LEARNING ZOO（study.html）

算数・国語・理科・社会の黒板に、学習アプリへのリンクを並べた動物園風のページです。
各教科にはキャラクター（リスザル・オオヤマネコ・柴犬・スズメ）がいます。
4教科の下には、黒板とは別に「国際」の小さな牧場があり、羊のモコと道しるべから英語学習アプリ Baable を開けます（学年の受け渡し・スーパー・がんばり ノートの対象外）。

- **全画面ビューアー**: リンクはページ内の全画面ビューアー（iframe）で開き、「もどる」でこのページに戻ります。
- **学年えらび**: 選んだ学年を `?grade=N` として各アプリへ渡します。
- **季節と時刻**:
  - 月ごとに、背景（空・地面・木・置き物・降ってくるもの）が変わります。
  - 時刻に合わせて、空の色と太陽・月の位置が変わります。
  - 1・4・6・8・10・12月は、動物たちが季節の格好をします。
- **ライオンの家族**: 幅 1280px 以上の画面では、ライオンの親子が黒板の後ろを通って左右を歩き回ります。
- **スーパー**: 教科ごとの「今日のチャレンジ」を7日連続でクリアすると、その教科の動物が金色の「スーパー」になります。4匹そろうと、ライオンもスーパーになります。
- **がんばり ノート**: Google ログインすると、学習アプリの記録（Firestore）から、今日・今週・今月の進捗をグラフで見られます。

### おしらせ板

学習アプリの更新情報は、ゲートの「おしらせ」板に表示します。
文言は `assets/study/news.txt` に、1行1件で書きます。HTML の変更は不要です。

```
# 先頭が # の行と空行は読み飛ばす
2026/11/12 算数チャレンジで算数検定、漢字クイズで漢字検定に対応
2026-11-05 理科ラボに新しい実験を追加
```

- 日付（`2026/11/12` か `2026-11-12`）、半角スペース、本文の順に書きます。日付の読めない行は無視します。
- 日付の新しい順に最大5件を出します。ふだんは最新の1件だけが見え、タップすると残りが開きます。
- 7日以内のおしらせには NEW が付きます。本文は文字のまま表示します（HTML のタグは使えません）。
- 有効な行が1つもなければ、板は表示されません。

**リンクを追加するとき**は、次の3か所を更新します。

1. 該当する教科の `<ul class="links">` に `<li>` を1つ足す
2. `<head>` の JSON-LD に同じアプリを足す
3. `sitemap.xml` に追加する

がんばり ノートの集計対象は、リンクから自動で決まります。アプリの記録 ID がパス名と同じであることが前提です。

### 確認用のクエリパラメータ

| パラメータ | 例 | 内容 |
|---|---|---|
| `month` | `?month=12` | 指定した月の背景・衣装で表示（サンタの衣装と クリスマスツリーは ふだん 12月25日まで、26日からは 門松。`?month=12` だけなら いつでも 表示、`?date=2026-12-26` で 26日以降を 確認） |
| `time` | `?time=18`、`?time=18:30` | 指定した時刻の空で表示（`hour` も可） |
| `super` | `?super=all`、`?super=lynx,math`、`?super=none` | スーパーの姿を確認。動物名と教科名のどちらでも指定できる |
| `lions` | `?lions=walk`（`run` / `sit` / `sleep` / `idle`） | ライオン全員のポーズを固定 |
| `animal` | `?animal=mouse,crow`（`mouse` / `bird` / `falcon` / `crow` / `owl` / `duck` / `fish` / `mole` / `all`） | ネズミ・小鳥・ハヤブサ・カラス・フクロウ・カルガモ・さかな・モグラを時刻に関係なくすぐ出す（`duck` は5・6月なら必ず子ガモを連れてくる。`falcon,mouse` を一緒に指定すると、ハヤブサはネズミの上に来たとき必ず狩りに行く） |
| `nani` / `date` | `?nani=12`、`?date=2026-12-25` | 「今日は 何に なる？」で その番号の絵（0 = 1月1日 … 365 = 12月31日）/ その日の絵を 出す。`date` は 看板の 日付の 札にも 効く |
| `moon` | `?time=22&moon=0.5` | 月の 満ち欠けを 指定して 表示（0 = 新月、0.25 = 上弦、0.5 = 満月、0.75 = 下弦）。ふだんは その日の 月の 形 |
| `lionspeed` | `?lionspeed=10` | ライオンの動きを速くする |
| `emulator` | `?emulator=1` | localhost のとき、Firebase エミュレーターに接続 |

組み合わせて使えます（例: `study.html?month=1&time=21&super=all`）。

### ファイル

| ファイル | 内容 |
|---|---|
| `study.html` | ページ本体（HTML・CSS・季節／空／ビューアー／学年のスクリプト） |
| `assets/study/progress.js` | Google ログインと、がんばり ノートのグラフ |
| `assets/study/lions.js` | ライオンの家族の絵と行動 |
| `assets/study/costumes.js` | 季節の衣装 |
| `assets/study/super.js` | スーパー判定と金色の姿 |
| `assets/study/news.txt` | おしらせ板の文言 |
| `assets/study/critters.js` | 空の小鳥・ハヤブサ（ネズミを狙って失敗することがある）・カラスと、夜に黒板に止まるフクロウ |
| `assets/study/beach.js` | ページの一番下の海岸。昼間ときどき泳いでくるカルガモ（5・6月は親子）と、10〜5月にいるユリカモメの群れ（5月は頭が黒い）。ときどき 海の中を 魚の かげが 通ったり、魚が はねたりする |
| `assets/study/mole.js` | 5分に 1回くらい、空いている 地面から 顔を 出して 左右を 見わたす モグラ |
| `assets/study/voices.js` | ライオン・ネズミ・モグラ・空の鳥・フクロウ・海岸の鳥を タップすると 鳴く（Web Audio で 合成した 鳴き声、ぴょこっと はねて 吹き出しが 出る） |
| `assets/study/calendar.js` | 看板の 札に 今日の 日付・曜日・祝日や 行事（「2026年 12月25日 金曜日 クリスマス」）、看板の 柱に アナログ時計（`?time=` で その時刻に 止まる） |
| `assets/study/nani.js` / `nani-art.js` | 看板の「今日は 何に なる？」。かべが おりてきて、ばらばらの ブロックが その日の 絵に なる（あいだは ズンチャッの BGM が ながれる）。絵は 1年366日 ぜんぶ ちがい（毎年 同じ カレンダー）、できるだけ その日に ちなんだ 絵（12/25 クリスマスツリー など）。節分・春分・秋分・母の日・父の日・敬老の日・十五夜は その年の 日に 入れかわり、行事や 記念日の 日は 「12月25日は クリスマス」の ように ひとこと 出る。絵は ボタンを おしたときに 読みこむ |
| `assets/study/nani-debug.html` | デバッグ用。「今日は 何に なる？」の 366枚を その年の カレンダーどおりに 一覧表示（`?year=2027&month=5`。年・月・名前で しぼりこみ、絵を クリックすると その日の study.html を 開く） |
| `study.webmanifest`、`study-sw.js` | PWA（スコープは `/study.html`） |

## PWA

| | ポータル | THE LEARNING ZOO |
|---|---|---|
| マニフェスト | `portal.webmanifest`（id・scope: `/`） | `study.webmanifest`（id・scope: `/study.html`） |
| サービスワーカー | `sw.js` | `study-sw.js` |
| アイコン | `assets/icons/` | `assets/study/icon-*.png` |

- 2つのサービスワーカーは、どちらもページをネットワーク優先で読み、オフラインのときは保存したコピーを使います。
- `sw.js` は、`assets/images/` のサムネイルも24時間キャッシュします。

## Firebase の設定（config.js）

study.html の Google ログインには、学習アプリと同じ Firebase プロジェクトの設定が必要です。

- **本番**: GitHub Actions（`.github/workflows/deploy.yml`）が、リポジトリ変数から `config.js` を生成します。必要な変数は `FIREBASE_API_KEY` / `FIREBASE_AUTH_DOMAIN` / `FIREBASE_PROJECT_ID` / `FIREBASE_APP_ID` の4つで、4つすべて登録されているときだけ生成されます。
- **ローカル**: `config.example.js` を `config.js` にコピーして値を入れます。`config.js` は `.gitignore` 済みです。
- **設定がない場合**: study.html はログインなしで動き、がんばり ノートは表示されません。

## sitemap.xml の更新

`update_sitemap.py` は、`sitemap.xml` に登録された各 URL の `Last-Modified` ヘッダーを見て、`<lastmod>` を更新します（日付は日本時間）。

```sh
python3 update_sitemap.py --dry-run               # 変更内容だけ確認
python3 update_sitemap.py                         # 書き込む
python3 update_sitemap.py --update-top-to-latest  # トップ（/）を全アプリ中の最新日付にそろえる
```

その他のオプション: `--timeout 秒`、`--workers 並列数`、`--verbose`

## ローカルで動かす

ビルドは不要です。サービスワーカーや `sitemap.xml` の読み込みがあるため、`file://` ではなく HTTP サーバー経由で開きます。

```sh
python3 -m http.server 8000
# http://localhost:8000/ と http://localhost:8000/study.html を開く
```

## デプロイ

`main` ブランチに push すると、GitHub Actions がリポジトリ全体を GitHub Pages に公開します。
公開前に、`config.js` の生成が行われます（上記）。
