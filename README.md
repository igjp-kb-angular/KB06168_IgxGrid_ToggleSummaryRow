# IgxGrid 集計行の表示・非表示を動的に切り替えたい

IgxGrid の集計行の表示と非表示を、ボタンで切り替えるサンプルです。
各列 (`IgxColumnComponent`) の `hasSummary` を切り替えます。集計行の高さの分だけ、一覧に収まる行数が変わるため、`reflow` メソッドと `markForCheck` メソッドでグリッドを再描画します。

詳しい解説は、KB 記事「[IgxGrid 集計行の表示・非表示を動的に切り替えたい](https://kb.jp.infragistics.com/?p=6168)」を参照してください。

## ポイント

- [src/app/home/home.ts](src/app/home/home.ts): `toggleSummary` メソッドで、全列の `hasSummary` を反転し、`reflow` と `markForCheck` を呼び出しています。
- [src/app/home/home.html](src/app/home/home.html): 各列に `hasSummary` を指定した IgxGrid と、切り替えるボタンです。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
