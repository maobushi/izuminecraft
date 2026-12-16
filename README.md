# izuminecraft

石川県立金沢泉丘高等学校の校舎と周辺施設を再現した、Minecraft Java Edition **26.4** 用のワールドです。β1.0 ではグラウンドなどに未完成の部分があります。

[紹介・ダウンロード](https://maobushi.github.io/izuminecraft/) · [校内マップ](https://maobushi.github.io/izuminecraft/#map) · [1.18.2 用の元データをダウンロード](https://github.com/maobushi/izuminecraft/archive/83a30b19495a4ba37435ba9b7dae960f51f69f33.zip)

![レンガの通路から見た中庭と校舎](preview.png)

## 遊び方

1. [紹介ページ](https://maobushi.github.io/izuminecraft/) の「ワールドをダウンロード」から 26.4 版の ZIP を取得して展開します。
2. `level.dat` が直下にあるフォルダを、使用する起動構成の `saves` にコピーします。すでに同じ名前のフォルダがある場合は、コピーする側の名前を変えてください。
3. Java 版 26.4 の「シングルプレイ」から **Izumigaoka in Minecraft β1.0** を開きます。

既定の保存先は macOS では `~/Library/Application Support/minecraft/saves`、Windows では `%APPDATA%\.minecraft\saves`、Linux では `~/.minecraft/saves` です。

Git で取得する場合は、`saves` の外でクローンし、リポジトリのルートで次のコマンドを実行します。生成した ZIP を展開して使ってください。`.git` 内の読み取り専用ファイルがあると、ワールドの更新に失敗することがあります。

```sh
git archive --format=zip --prefix=izuminecraft/ -o ../izuminecraft.zip HEAD
```

## 校内マップとアクセス解析

[校内マップ](https://maobushi.github.io/izuminecraft/#map) では、中庭、校舎、プール、テニスコート、グラウンドを選ぶとゲーム内の X・Z 座標を確認できます。

紹介ページでは、許可した場合に限り Google Analytics 4 を使ってページの閲覧、バージョン別のダウンロードリンクのクリック、地図上の場所の選択を計測します。ゲーム内の行動は計測しません。許可しなくても地図やダウンロードを利用でき、選択はページ下部の「アクセス解析の設定」から変更できます。

[紹介ページのソースと計測イベント一覧](https://github.com/maobushi/izuminecraft/tree/gh-pages#readme)

## English

Explore Ishikawa Prefectural Kanazawa Izumigaoka High School and its surroundings in Minecraft Java Edition **26.4**. Some areas, including the playground, are unfinished in Beta 1.0.

Download the 26.4 ZIP from the [project page](https://maobushi.github.io/izuminecraft/), extract the archive and copy the folder containing `level.dat` into your Minecraft `saves` directory. Open **Izumigaoka in Minecraft β1.0** in Singleplayer. Keep the original 1.18.2 save in a separate folder.

The project page uses Google Analytics 4 only with your permission to measure page views, download clicks and map selections. You can change your choice in the footer. Gameplay is not tracked.

## Author

[maobushi](https://twitter.com/maobushi) · [Website](https://maobushi.github.io/izuminecraft/)

## Licence

[Attribution-NonCommercial 4.0 International (CC BY-NC 4.0)](https://creativecommons.org/licenses/by-nc/4.0/)
