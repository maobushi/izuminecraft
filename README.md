# izuminecraft 紹介ページ

[公開ページ](https://maobushi.github.io/izuminecraft/) は、この `gh-pages` ブランチのルートから配信されます。ワールドは [izuminecraft](https://github.com/maobushi/izuminecraft) で管理します。

## アクセス解析

Google Analytics 4 の測定 ID は `G-D5880HFSMP` です。訪問者が許可するまで Google タグを読み込みません。選択はブラウザに保存され、フッターの「アクセス解析の設定」から変更できます。許可しなくてもすべてのコンテンツを利用できます。

| GA4 イベント名 | 記録される操作 |
| --- | --- |
| `page_view` | ページ閲覧（Google タグによる自動計測） |
| `world_download_26_4` | 26.4 版の ZIP リンクをクリック（ページ上部と遊び方の両方） |
| `world_download_1_18_2` | 1.18.2 版の ZIP リンクをクリック |
| `map_courtyard` | 中庭を選択 |
| `map_school` | 校舎を選択 |
| `map_pool` | プールを選択 |
| `map_tennis` | テニスコートを選択 |
| `map_field` | グラウンドを選択 |

ダウンロードの集計には `world_download_` で始まるイベントだけを使います。GA4 の拡張計測で記録されることがある `file_download` や `click` も加えると、同じ操作を重複して数えてしまいます。ファイルの保存完了やゲーム内の行動は計測していません。

マップの番号と場所一覧は同じイベントを送信します。初期表示の中庭はカウントしません。

## 更新時の確認

- 配布バージョンを変更するときは `index.html` の ZIP リンク、サイズ、表示バージョンと `data-ga-event` を一緒に更新します。
- 計測の設定は `analytics.js`、地図の座標とイベント名は `map.js` にあります。
- 許可と拒否の両方で、地図の切り替えと配布リンクが使えることを確認します。

制作 [maobushi](https://github.com/maobushi) · [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/)
