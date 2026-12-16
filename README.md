# izuminecraft

石川県立金沢泉丘高等学校の校舎と周辺施設を再現した、Minecraft Java Edition **26.4** 用のワールドです。β1.0 ではグラウンドなどに未完成の部分があります。

[紹介ページ](https://maobushi.github.io/izuminecraft/) · [1.18.2 用の元データをダウンロード](https://github.com/maobushi/izuminecraft/archive/83a30b19495a4ba37435ba9b7dae960f51f69f33.zip)

![レンガの通路から見た中庭と校舎](preview.png)

## 遊び方

1. GitHub の **Code → Download ZIP** からダウンロードし、ZIP を展開します。
2. `level.dat` が直下にあるフォルダを、使用する起動構成の `saves` にコピーします。すでに同じ名前のフォルダがある場合は、コピーする側の名前を変えてください。
3. Java 版 26.4 の「シングルプレイ」から **Izumigaoka in Minecraft β1.0** を開きます。

既定の保存先は macOS では `~/Library/Application Support/minecraft/saves`、Windows では `%APPDATA%\.minecraft\saves`、Linux では `~/.minecraft/saves` です。

Git で取得する場合は、`saves` の外でクローンし、リポジトリのルートで次のコマンドを実行します。生成した ZIP を展開して使ってください。`.git` 内の読み取り専用ファイルがあると、ワールドの更新に失敗することがあります。

```sh
git archive --format=zip --prefix=izuminecraft/ -o ../izuminecraft.zip HEAD
```

## English

Explore Ishikawa Prefectural Kanazawa Izumigaoka High School and its surroundings in Minecraft Java Edition **26.4**. Some areas, including the playground, are unfinished in Beta 1.0.

Select **Code → Download ZIP**, extract the archive and copy the folder containing `level.dat` into your Minecraft `saves` directory. Open **Izumigaoka in Minecraft β1.0** in Singleplayer. Keep the original 1.18.2 save in a separate folder.

## Author

[maobushi](https://twitter.com/maobushi) · [Website](https://www.izuminecraft.com/home)

## Licence

[Attribution-NonCommercial 4.0 International (CC BY-NC 4.0)](https://creativecommons.org/licenses/by-nc/4.0/)
