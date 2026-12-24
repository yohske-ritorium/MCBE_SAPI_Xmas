import { world, system, EquipmentSlot, ItemStack } from "@minecraft/server";

// ▼▼▼ ロード確認ログ ▼▼▼
world.sendMessage("§e[Debug]§r main.js loaded.");
world.sendMessage("§e[Help]§r '/scriptevent xmas:gift' : ギフト生成");
world.sendMessage("§e[Help]§r '/scriptevent xmas:lang ja' : 日本語モードに切り替え");

// ■ 言語設定（デフォルトは英語）
// サーバー再起動でリセットされますが、手軽さを優先して変数管理にしています
let currentLanguage = "en";

// ■ 設定エリア
const MAGIC_ITEMS = [
    {
        nameEn: "§cSanta Cap",
        nameJa: "§cサンタのぼうし",
        typeId: "minecraft:leather_helmet",
        effect: "night_vision",
        slot: EquipmentSlot.Head,
        duration: 240,
        amplifier: 0
    },
    {
        nameEn: "§cSanta Tunic",
        nameJa: "§cサンタのコート",
        typeId: "minecraft:leather_chestplate",
        effect: "health_boost",
        slot: EquipmentSlot.Chest,
        duration: 240,
        amplifier: 4
    },
    {
        nameEn: "§cSanta Pants",
        nameJa: "§cサンタのズボン",
        typeId: "minecraft:leather_leggings",
        effect: "jump_boost",
        slot: EquipmentSlot.Legs,
        duration: 240,
        amplifier: 3
    },
    {
        nameEn: "§cSanta Boots",
        nameJa: "§cサンタのブーツ",
        typeId: "minecraft:leather_boots",
        effect: "slow_falling",
        slot: EquipmentSlot.Feet,
        duration: 240,
        amplifier: 0
    },
    {
        nameEn: "§cSnow White Shield",
        nameJa: "§c雪の盾",
        typeId: "minecraft:shield",
        effect: "resistance",
        slot: EquipmentSlot.Offhand,
        duration: 240,
        amplifier: 255
    },
    {
        nameEn: "§cReindeer Sword",
        nameJa: "§cトナカイの剣",
        typeId: "minecraft:wooden_sword",
        effect: "strength",
        slot: EquipmentSlot.Mainhand,
        duration: 240,
        amplifier: 5,
        // 剣を持っている間は採掘速度上昇を消す（攻撃判定バグ回避）
        removeEffects: ["haste"]
    },
    {
        nameEn: "§cReindeer Pickaxe",
        nameJa: "§cトナカイのつるはし",
        typeId: "minecraft:iron_pickaxe",
        effect: "haste",
        slot: EquipmentSlot.Mainhand,
        duration: 240,
        amplifier: 9
    }
];

// ▼▼▼ スクリプトイベント受信処理 ▼▼▼
system.afterEvents.scriptEventReceive.subscribe((event) => {
    const player = event.sourceEntity;

    // プレイヤーチェック
    if (!player || player.typeId !== "minecraft:player") {
        return;
    }

    // ▼▼▼ 共通権限チェック (yohske 専用) ▼▼▼
    if (player.name !== "yohske") {
        player.sendMessage("§c[Error]§r このコマンドを実行する権限がありません。");
        return;
    }
    
    // ■ 言語切り替えコマンド: xmas:lang
    if (event.id === "xmas:lang") {
        const lang = event.message; // コマンドの引数 (ja や en)
        if (lang === "ja") {
            currentLanguage = "ja";
            player.sendMessage("§a[System]§r 言語モードを『日本語』に切り替えました。次回からギフトが日本語名で生成されます。");
        } else if (lang === "en") {
            currentLanguage = "en";
            player.sendMessage("§a[System]§r Language mode set to 'English'. Gifts will be generated in English.");
        } else {
            player.sendMessage(`§c[Error]§r 無効な言語設定です。'ja' または 'en' を指定してください。\n例: /scriptevent xmas:lang ja`);
        }
        return;
    }

    // ■ ギフト生成コマンド: xmas:gift
    if (event.id === "xmas:gift") {
        
        player.sendMessage(`§e[Debug]§r ギフト生成開始 (現在の言語: ${currentLanguage})`);

        try {
            const dimension = player.dimension;
            const location = { 
                x: Math.floor(player.location.x), 
                y: Math.floor(player.location.y), 
                z: Math.floor(player.location.z) 
            };

            // 足元にシュルカーボックス（赤）を設置
            const block = dimension.getBlock(location);
            if (!block) {
                player.sendMessage("§c[Error]§r 足元のブロック情報を取得できませんでした。");
                return;
            }

            block.setType("minecraft:red_shulker_box");

            // ブロックのインベントリを取得
            const inventoryComp = block.getComponent("minecraft:inventory");
            if (!inventoryComp || !inventoryComp.container) {
                player.sendMessage("§c[Error]§r インベントリコンポーネントが見つかりません。");
                return;
            }
            const inventory = inventoryComp.container;

            // アイテムを生成して詰める
            let slot = 0;
            for (const config of MAGIC_ITEMS) {
                try {
                    // 1. アイテム生成
                    const itemStack = new ItemStack(config.typeId, 1);
                    
                    // 言語設定に応じて名前を決定
                    if (currentLanguage === "ja") {
                        itemStack.nameTag = config.nameJa;
                    } else {
                        itemStack.nameTag = config.nameEn;
                    }
                    
                    // 2. シュルカーボックスに追加
                    inventory.setItem(slot, itemStack);
                    slot++;

                } catch (itemError) {
                    player.sendMessage(`§c[Error]§r アイテム生成失敗: ${itemError}`);
                }
            }

            player.sendMessage("§a[System]§r ギフトボックス生成完了！");
            
        } catch (e) {
            player.sendMessage(`§c[Error]§r 例外エラーが発生: ${e}`);
        }
    }
});

// メインループ：魔法の効果と自動修復
system.runInterval(() => {
    for (const player of world.getPlayers()) {
        const equipment = player.getComponent("minecraft:equippable");
        if (!equipment) continue;

        for (const config of MAGIC_ITEMS) {
            checkAndApplyMagic(player, equipment, config);
        }
    }
}, 20);

/**
 * 魔法の判定と修理、エフェクト付与を行う関数
 */
function checkAndApplyMagic(player, equipment, config) {
    const item = equipment.getEquipment(config.slot);

    // アイテムが存在し、IDが一致するかチェック
    if (item && item.typeId === config.typeId) {
        
        // 名前チェック: 英語名 または 日本語名 のどちらかならOK
        if (item.nameTag === config.nameEn || item.nameTag === config.nameJa) {

            // 競合するエフェクトの削除処理
            if (config.removeEffects) {
                for (const effectName of config.removeEffects) {
                    player.removeEffect(effectName);
                }
            }

            // エフェクト
            const duration = config.duration || 40;
            const amp = config.amplifier || 0;
            player.addEffect(config.effect, duration, { amplifier: amp, showParticles: false });

            // 自動修理
            const durability = item.getComponent("minecraft:durability");
            if (durability && durability.damage > 0) {
                durability.damage = 0;
                equipment.setEquipment(config.slot, item);
            }
        }
    }
}