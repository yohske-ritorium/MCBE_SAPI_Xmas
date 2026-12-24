# Christmas Event Addon (Minecraft Education / Bedrock)

クリスマスイベント用のカスタム魔法アイテム＆ギフトボックス生成アドオン（Behavior Pack）です。
特定のカラーコード付きアイテムを装備・保持することで特殊エフェクトが付与され、耐久値が自動で修復されます。

## 特徴
- **偽造防止機能**: セクション記号（`§c`）を含むアイテム名で判定するため、サバイバルの金床では偽造不可能。
- **日英ハイブリッド対応**: 英語名・日本語名のどちらで生成されたアイテムでも効果が発動。
- **自動耐久修復**: 装備・使用中に削れた耐久値を1秒ごとに自動回復。
- **権限管理**: 指定プレイヤー（`yohske`）のみがコマンドを実行可能。

## 収録アイテム一覧

| 英語名 | 日本語名 | ベースアイテム | 装備箇所 | 付与効果 |
| :--- | :--- | :--- | :--- | :--- |
| `Santa Cap` | `サンタのぼうし` | 革の帽子 | 頭 | 暗視 (Night Vision I) |
| `Santa Tunic` | `サンタのコート` | 革の上着 | 胸 | 体力増強 (Health Boost V / +10ハート) |
| `Santa Pants` | `サンタのズボン` | 革のズボン | 脚 | 跳躍力上昇 (Jump Boost IV / 3ブロック超え) |
| `Santa Boots` | `サンタのブーツ` | 革のブーツ | 足 | 低速落下 (Slow Falling I) |
| `Snow White Shield` | `雪の盾` | 盾 | オフハンド | 耐性 (Resistance MAX) |
| `Reindeer Sword` | `トナカイの剣` | 木の剣 | メインハンド | 攻撃力上昇 (Strength VI) ※Haste自動解除付き |
| `Reindeer Pickaxe` | `トナカイのつるはし` | 鉄のつるはし | メインハンド | 採掘速度上昇 (Haste X) |

## コマンド一覧（管理者専用）

- **ギフトボックスの生成**（足元に赤いシュルカーボックスを設置し、全アイテムを格納）
  ```text
  /scriptevent xmas:gift
  ```
- **生成アイテムの言語切り替え**（`ja` または `en`）
  ```text
  /scriptevent xmas:lang ja
  /scriptevent xmas:lang en
  ```

## 動作環境
- Minecraft Education (1.21.x 以降) / Minecraft Bedrock Edition
- `@minecraft/server`: `1.10.0`