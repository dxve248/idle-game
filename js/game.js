// ==================== GAME DATA ====================

var CLASS_DATA = {
    warrior: { name: 'Warrior', icon: '\u2694', hpMult: 1.15, atkMult: 1.10, defMult: 1.0, spdMult: 1.0, critMult: 1.0, dgeMult: 1.0 },
    mage:    { name: 'Mage',    icon: '\u2605', hpMult: 1.0,  atkMult: 1.0,  defMult: 1.0, spdMult: 1.15, critMult: 1.20, dgeMult: 1.0 },
    rogue:   { name: 'Rogue',   icon: '\u2716', hpMult: 1.0,  atkMult: 1.0,  defMult: 1.0, spdMult: 1.20, critMult: 1.0, dgeMult: 1.15 }
};

var ZONES = [
    { id: 'forest',     name: 'Green Forest',     level: 1,  boss: 'Forest Treant',   unlockLevel: 1,  xpMult: 1.0, goldMult: 1.0 },
    { id: 'cave',       name: 'Dark Cave',         level: 5,  boss: 'Cave Troll',      unlockLevel: 5,  xpMult: 1.3, goldMult: 1.3 },
    { id: 'graveyard',  name: 'Haunted Graveyard', level: 12, boss: 'Lich King',       unlockLevel: 12, xpMult: 1.6, goldMult: 1.6 },
    { id: 'dungeon',    name: 'Ancient Dungeon',   level: 20, boss: 'Shadow Knight',   unlockLevel: 20, xpMult: 2.0, goldMult: 2.0 },
    { id: 'volcano',    name: 'Molten Volcano',    level: 30, boss: 'Fire Dragon',     unlockLevel: 30, xpMult: 2.5, goldMult: 2.5 },
    { id: 'tundra',     name: 'Frozen Tundra',     level: 40, boss: 'Frost Giant',     unlockLevel: 40, xpMult: 3.0, goldMult: 3.0 },
    { id: 'swamp',      name: 'Poison Swamp',      level: 50, boss: 'Hydra',           unlockLevel: 50, xpMult: 3.5, goldMult: 3.5 },
    { id: 'castle',     name: 'Dark Castle',       level: 65, boss: 'Death Knight',    unlockLevel: 65, xpMult: 4.0, goldMult: 4.0 },
    { id: 'abyss',      name: 'The Abyss',         level: 80, boss: 'Demon Lord',      unlockLevel: 80, xpMult: 5.0, goldMult: 5.0 },
    { id: 'void',       name: 'The Void',          level: 100,boss: 'Void Emperor',    unlockLevel: 100,xpMult: 7.0, goldMult: 7.0 }
];

var ENEMIES_PER_ZONE = {
    forest:    [{ name: 'Slime', icon: '\uD83D\uDFE2', hp: 20, atk: 3, def: 1, xp: 5, gold: 3 },
                { name: 'Rat', icon: '\uD83D\uDC00', hp: 15, atk: 4, def: 0, xp: 4, gold: 2 },
                { name: 'Goblin', icon: '\uD83D\uDC7A', hp: 30, atk: 5, def: 2, xp: 7, gold: 5 }],
    cave:      [{ name: 'Bat', icon: '\uD83E\uDD87', hp: 40, atk: 8, def: 3, xp: 12, gold: 8 },
                { name: 'Spider', icon: '\uD83D\uDD77', hp: 50, atk: 10, def: 4, xp: 15, gold: 10 },
                { name: 'Golem', icon: '\uD83D\uDDFF', hp: 80, atk: 7, def: 8, xp: 18, gold: 12 }],
    graveyard: [{ name: 'Skeleton', icon: '\uD83D\uDC80', hp: 70, atk: 14, def: 6, xp: 25, gold: 15 },
                { name: 'Zombie', icon: '\uD83E\uDDDF', hp: 100, atk: 12, def: 10, xp: 30, gold: 18 },
                { name: 'Ghost', icon: '\uD83D\uDC7B', hp: 60, atk: 18, def: 4, xp: 28, gold: 20 }],
    dungeon:   [{ name: 'Dark Elf', icon: '\uD83E\uDDD3', hp: 120, atk: 22, def: 10, xp: 45, gold: 30 },
                { name: 'Orc', icon: '\uD83D\uDC79', hp: 160, atk: 25, def: 14, xp: 50, gold: 35 },
                { name: 'Minotaur', icon: '\uD83D\uDC02', hp: 200, atk: 20, def: 18, xp: 55, gold: 40 }],
    volcano:   [{ name: 'Fire Imp', icon: '\uD83D\uDD25', hp: 180, atk: 30, def: 12, xp: 75, gold: 50 },
                { name: 'Magma Golem', icon: '\uD83C\uDF0B', hp: 280, atk: 28, def: 22, xp: 85, gold: 60 },
                { name: 'Salamander', icon: '\uD83E\uDD8E', hp: 220, atk: 35, def: 15, xp: 80, gold: 55 }],
    tundra:    [{ name: 'Ice Wolf', icon: '\uD83D\uDC3A', hp: 250, atk: 38, def: 18, xp: 110, gold: 75 },
                { name: 'Yeti', icon: '\uD83D\uDC3C', hp: 350, atk: 35, def: 25, xp: 130, gold: 90 },
                { name: 'Frost Elemental', icon: '\u2744', hp: 300, atk: 42, def: 20, xp: 120, gold: 80 }],
    swamp:     [{ name: 'Lizardman', icon: '\uD83E\uDD8E', hp: 350, atk: 45, def: 22, xp: 160, gold: 110 },
                { name: 'Bog Horror', icon: '\uD83E\uDEE7', hp: 450, atk: 40, def: 30, xp: 180, gold: 120 },
                { name: 'Poison Toad', icon: '\uD83D\uDC38', hp: 300, atk: 50, def: 18, xp: 150, gold: 100 }],
    castle:    [{ name: 'Dark Knight', icon: '\u2694', hp: 500, atk: 55, def: 35, xp: 250, gold: 180 },
                { name: 'Vampire', icon: '\uD83E\uDDDB', hp: 450, atk: 60, def: 28, xp: 270, gold: 200 },
                { name: 'Gargoyle', icon: '\uD83D\uDDFF', hp: 600, atk: 50, def: 40, xp: 280, gold: 210 }],
    abyss:     [{ name: 'Demon', icon: '\uD83D\uDE08', hp: 700, atk: 70, def: 40, xp: 400, gold: 300 },
                { name: 'Balrog', icon: '\uD83D\uDC79', hp: 900, atk: 65, def: 50, xp: 450, gold: 350 },
                { name: 'Succubus', icon: '\uD83D\uDC8B', hp: 600, atk: 80, def: 35, xp: 420, gold: 320 }],
    void:      [{ name: 'Void Walker', icon: '\uD83C\uDF00', hp: 1000, atk: 90, def: 55, xp: 600, gold: 450 },
                { name: 'Eldritch Horror', icon: '\uD83D\uDC19', hp: 1200, atk: 85, def: 65, xp: 700, gold: 500 },
                { name: 'Entropy Spawn', icon: '\uD83D\uDC80', hp: 1100, atk: 95, def: 60, xp: 650, gold: 480 }]
};

var RARITY = {
    common:    { name: 'Common',    color: '#9e9e9e', statMult: 1.0,  dropWeight: 50 },
    uncommon:  { name: 'Uncommon',  color: '#4caf50', statMult: 1.5,  dropWeight: 30 },
    rare:      { name: 'Rare',      color: '#2196f3', statMult: 2.2,  dropWeight: 14 },
    epic:      { name: 'Epic',      color: '#9c27b0', statMult: 3.5,  dropWeight: 5 },
    legendary: { name: 'Legendary', color: '#ff9800', statMult: 5.0,  dropWeight: 1 }
};

var SLOT_NAMES = ['weapon', 'armor', 'helmet', 'boots', 'accessory'];
var STAT_NAMES = ['atk', 'def', 'spd', 'crit', 'dge'];

var EQUIP_BASES = {
    weapon:   [{ name: 'Sword', atk: [3, 8] }, { name: 'Dagger', atk: [2, 6], spd: [1, 3] }, { name: 'Staff', atk: [1, 5], crit: [2, 5] }],
    armor:    [{ name: 'Chestplate', def: [3, 8], hp: [10, 30] }, { name: 'Robe', def: [1, 4], spd: [1, 3] }, { name: 'Leather', def: [2, 5], dge: [1, 3] }],
    helmet:   [{ name: 'Helmet', def: [2, 5], hp: [5, 15] }, { name: 'Crown', crit: [2, 5] }, { name: 'Hood', spd: [1, 3], dge: [1, 2] }],
    boots:    [{ name: 'Boots', spd: [2, 6] }, { name: 'Greaves', def: [1, 4], spd: [1, 2] }, { name: 'Sandals', spd: [3, 7] }],
    accessory:[{ name: 'Ring', crit: [2, 6] }, { name: 'Amulet', hp: [10, 30] }, { name: 'Charm', dge: [2, 5] }]
};

var ACTIVE_SKILLS = [
    { id: 'heal',       name: 'Heal',        desc: 'Restore 20% max HP',           maxLevel: 10, baseCost: 1, costMult: 1.5, effect: function(lvl) { return { healPct: 0.15 + lvl * 0.02 }; } },
    { id: 'powerStrike',name: 'Power Strike', desc: 'Deal 150% damage',            maxLevel: 10, baseCost: 1, costMult: 1.5, effect: function(lvl) { return { dmgMult: 1.3 + lvl * 0.05 }; } },
    { id: 'shield',     name: 'Shield',       desc: 'Block 30% damage for 3 turns', maxLevel: 10, baseCost: 1, costMult: 1.5, effect: function(lvl) { return { blockPct: 0.25 + lvl * 0.03, turns: 3 }; } },
    { id: 'lifesteal',  name: 'Lifesteal',    desc: 'Heal 10% of damage dealt',     maxLevel: 10, baseCost: 2, costMult: 1.8, effect: function(lvl) { return { stealPct: 0.08 + lvl * 0.02 }; } },
    { id: 'rage',       name: 'Rage',         desc: '+20% ATK for 5 turns',         maxLevel: 10, baseCost: 2, costMult: 1.8, effect: function(lvl) { return { atkBuff: 0.15 + lvl * 0.03, turns: 5 }; } }
];

var PASSIVE_SKILLS = [
    { id: 'xpBoost',    name: 'XP Boost',      desc: '+10% XP gain per level',     maxLevel: 20, baseCost: 1, costMult: 1.4, effect: function(lvl) { return { xpMult: 1.0 + lvl * 0.1 }; } },
    { id: 'goldFind',   name: 'Gold Find',     desc: '+10% gold gain per level',   maxLevel: 20, baseCost: 1, costMult: 1.4, effect: function(lvl) { return { goldMult: 1.0 + lvl * 0.1 }; } },
    { id: 'toughness',  name: 'Toughness',     desc: '+5% max HP per level',       maxLevel: 20, baseCost: 1, costMult: 1.4, effect: function(lvl) { return { hpMult: 1.0 + lvl * 0.05 }; } },
    { id: 'critMastery',name: 'Crit Mastery',  desc: '+2% crit chance per level',  maxLevel: 15, baseCost: 2, costMult: 1.6, effect: function(lvl) { return { critAdd: lvl * 2 }; } },
    { id: 'dodge',      name: 'Evasion',       desc: '+2% dodge chance per level',  maxLevel: 15, baseCost: 2, costMult: 1.6, effect: function(lvl) { return { dgeAdd: lvl * 2 }; } },
    { id: 'lootMaster', name: 'Loot Master',   desc: '+5% better equipment rolls', maxLevel: 10, baseCost: 2, costMult: 1.8, effect: function(lvl) { return { lootBonus: lvl * 0.05 }; } }
];

var PRESTIGE_UPGRADES = [
    { id: 'prestigeXP',     name: 'Eternal Wisdom',   desc: '+25% XP per purchase',   maxLevel: 20, baseCost: 1, costMult: 1.8, effect: function(lvl) { return { xpMult: 1.0 + lvl * 0.25 }; } },
    { id: 'prestigeGold',   name: 'Midas Touch',      desc: '+25% Gold per purchase',  maxLevel: 20, baseCost: 1, costMult: 1.8, effect: function(lvl) { return { goldMult: 1.0 + lvl * 0.25 }; } },
    { id: 'prestigeDmg',    name: 'Primordial Power',  desc: '+10% ATK per purchase',  maxLevel: 20, baseCost: 1, costMult: 1.8, effect: function(lvl) { return { atkMult: 1.0 + lvl * 0.10 }; } },
    { id: 'prestigeDef',    name: 'Ancient Armor',     desc: '+10% DEF per purchase',  maxLevel: 20, baseCost: 1, costMult: 1.8, effect: function(lvl) { return { defMult: 1.0 + lvl * 0.10 }; } },
    { id: 'prestigeCrit',   name: 'Destiny',           desc: '+3% Crit per purchase',  maxLevel: 15, baseCost: 2, costMult: 2.0, effect: function(lvl) { return { critAdd: lvl * 3 }; } },
    { id: 'prestigeLoot',   name: 'Fortune',           desc: '+10% loot quality',       maxLevel: 10, baseCost: 3, costMult: 2.5, effect: function(lvl) { return { lootBonus: lvl * 0.10 }; } }
];

var ACHIEVEMENTS = [
    { id: 'kill10',      name: 'Beginner Slayer',  desc: 'Kill 10 enemies',         target: 10,     stat: 'totalKills',    reward: 5 },
    { id: 'kill100',     name: 'Monster Hunter',    desc: 'Kill 100 enemies',        target: 100,    stat: 'totalKills',    reward: 10 },
    { id: 'kill1000',    name: 'Legend Slayer',     desc: 'Kill 1,000 enemies',      target: 1000,   stat: 'totalKills',    reward: 25 },
    { id: 'kill10000',   name: 'Void Walker',       desc: 'Kill 10,000 enemies',     target: 10000,  stat: 'totalKills',    reward: 50 },
    { id: 'lvl10',       name: 'Apprentice',        desc: 'Reach level 10',          target: 10,     stat: 'maxLevel',      reward: 5 },
    { id: 'lvl25',       name: 'Adept',             desc: 'Reach level 25',          target: 25,     stat: 'maxLevel',      reward: 10 },
    { id: 'lvl50',       name: 'Veteran',           desc: 'Reach level 50',          target: 50,     stat: 'maxLevel',      reward: 25 },
    { id: 'lvl100',      name: 'Transcendent',      desc: 'Reach level 100',         target: 100,    stat: 'maxLevel',      reward: 50 },
    { id: 'boss1',       name: 'Boss Slayer',       desc: 'Kill your first boss',    target: 1,      stat: 'bossesKilled',  reward: 10 },
    { id: 'boss5',       name: 'Boss Hunter',       desc: 'Kill 5 bosses',           target: 5,      stat: 'bossesKilled',  reward: 25 },
    { id: 'boss10',      name: 'Boss Master',       desc: 'Kill 10 bosses',          target: 10,     stat: 'bossesKilled',  reward: 50 },
    { id: 'gold1000',    name: 'Rich',              desc: 'Earn 1,000 gold total',   target: 1000,   stat: 'totalGold',     reward: 10 },
    { id: 'gold100000',  name: 'Tycoon',            desc: 'Earn 100,000 gold total', target: 100000, stat: 'totalGold',     reward: 50 },
    { id: 'prestige1',   name: 'Reborn',            desc: 'Prestige for the first time', target: 1, stat: 'timesPrestiged', reward: 25 },
    { id: 'eqRare',      name: 'Lucky Find',        desc: 'Equip a Rare item',       target: 1,      stat: 'rareEquips',    reward: 5 },
    { id: 'eqEpic',      name: 'Epic Drop',         desc: 'Equip an Epic item',      target: 1,      stat: 'epicEquips',    reward: 15 },
    { id: 'eqLegendary', name: 'Legendary!',        desc: 'Equip a Legendary item',  target: 1,      stat: 'legendaryEquips', reward: 30 }
];

// ==================== HELPER FUNCTIONS ====================

function rand(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
}

function formatNum(n) {
    if (n >= 1e9) return (n / 1e9).toFixed(1) + 'B';
    if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M';
    if (n >= 1e4) return (n / 1e3).toFixed(1) + 'K';
    return Math.floor(n).toString();
}

function xpForLevel(level) {
    return Math.floor(50 * Math.pow(level, 1.5));
}

function pickWeighted(items) {
    var totalWeight = items.reduce(function(sum, item) { return sum + (item.weight || 1); }, 0);
    var r = Math.random() * totalWeight;
    for (var i = 0; i < items.length; i++) {
        r -= (items[i].weight || 1);
        if (r <= 0) return items[i];
    }
    return items[items.length - 1];
}

function generateEquipment(zoneLevel, lootBonus) {
    lootBonus = lootBonus || 0;
    var slot = SLOT_NAMES[rand(0, SLOT_NAMES.length - 1)];
    var bases = EQUIP_BASES[slot];
    var base = bases[rand(0, bases.length - 1)];

    var rarityPool = Object.keys(RARITY).map(function(key) {
        return { key: key, weight: RARITY[key].dropWeight * (1 + lootBonus) };
    });
    var rarityKey = pickWeighted(rarityPool).key;
    var rarity = RARITY[rarityKey];

    var level = Math.max(1, zoneLevel + rand(-2, 3));
    var statMult = rarity.statMult * (1 + level * 0.12);

    var item = {
        slot: slot,
        name: base.name,
        rarity: rarityKey,
        level: level,
        stats: {},
        id: Date.now() + Math.random()
    };

    Object.keys(base).forEach(function(stat) {
        if (stat === 'name') return;
        var range = base[stat];
        var val = Math.floor((rand(range[0], range[1]) * statMult) + level * 0.3);
        if (stat === 'crit' || stat === 'dge') {
            item.stats[stat] = Math.min(val, 30 + level);
        } else {
            item.stats[stat] = val;
        }
    });

    return item;
}

function sellPrice(item) {
    return Math.floor((3 + item.level * 2) * RARITY[item.rarity].statMult);
}

function getStatBoostCost(stat) {
    var count = game.player.bonusStats[stat] || 0;
    return Math.floor(100 * Math.pow(1.5, count));
}

// ==================== GAME STATE ====================

var game = {
    player: {
        className: 'warrior',
        level: 1,
        xp: 0,
        xpToNext: xpForLevel(1),
        hp: 100,
        maxHp: 100,
        baseStats: { atk: 10, def: 5, spd: 5, crit: 5, dge: 3 },
        bonusStats: { atk: 0, def: 0, spd: 0, crit: 0, dge: 0 },
        statPoints: 0,
        gold: 0,
        gems: 0,
        potions: { small: 0, medium: 0, large: 0 },
        equipment: { weapon: null, armor: null, helmet: null, boots: null, accessory: null },
        inventory: [],
        inventoryMax: 20
    },
    combat: {
        currentEnemy: null,
        inCombat: true,
        killCount: 0,
        bossKillCount: 0,
        isBossFight: false
    },
    currentZone: 0,
    zonesUnlocked: [true, false, false, false, false, false, false, false, false, false],
    skills: { active: {}, passive: {} },
    prestige: {
        points: 0,
        totalPoints: 0,
        upgrades: {}
    },
    stats: {
        totalKills: 0,
        bossesKilled: 0,
        totalGold: 0,
        maxLevel: 1,
        timesPrestiged: 0,
        rareEquips: 0,
        epicEquips: 0,
        legendaryEquips: 0
    },
    achievements: {},
    shopItems: [],
    settings: {
        autoSave: true,
        lastSave: Date.now(),
        gameSpeed: 1,
        lastOnline: Date.now()
    }
};

// ==================== COMBAT SYSTEM ====================

function spawnEnemy(isBoss) {
    if (isBoss === undefined) isBoss = false;
    var zone = ZONES[game.currentZone];
    var enemies = ENEMIES_PER_ZONE[zone.id];
    var template;

    if (isBoss) {
        template = {
            name: zone.boss,
            icon: '\uD83D\uDC79',
            hp: Math.floor(150 * Math.pow(zone.level, 1.4)),
            atk: Math.floor(15 * Math.pow(zone.level, 1.2)),
            def: Math.floor(8 * Math.pow(zone.level, 1.1)),
            xp: Math.floor(100 * Math.pow(zone.level, 1.3)),
            gold: Math.floor(60 * Math.pow(zone.level, 1.3))
        };
    } else {
        var idx = rand(0, enemies.length - 1);
        var orig = enemies[idx];
        var scaling = 1 + game.player.level * 0.08;
        template = {
            name: orig.name,
            icon: orig.icon,
            hp: Math.floor(orig.hp * scaling),
            atk: Math.floor(orig.atk * scaling),
            def: Math.floor(orig.def * scaling),
            xp: Math.floor(orig.xp * (1 + game.currentZone * 0.2)),
            gold: Math.floor(orig.gold * (1 + game.currentZone * 0.2))
        };
    }

    game.combat.currentEnemy = {
        name: template.name,
        icon: template.icon,
        hp: template.hp,
        atk: template.atk,
        def: template.def,
        xp: template.xp,
        gold: template.gold,
        maxHp: template.hp
    };
    game.combat.isBossFight = isBoss;
    updateCombatUI();
}

function getPlayerStats() {
    var cls = CLASS_DATA[game.player.className];
    var s = {};
    var b = game.player.bonusStats;
    STAT_NAMES.forEach(function(stat) { s[stat] = game.player.baseStats[stat] + b[stat]; });

    SLOT_NAMES.forEach(function(slot) {
        var eq = game.player.equipment[slot];
        if (eq) {
            Object.keys(eq.stats).forEach(function(stat) {
                if (s[stat] !== undefined) s[stat] += eq.stats[stat];
            });
        }
    });

    PASSIVE_SKILLS.forEach(function(ps) {
        if (game.skills.passive[ps.id]) {
            var eff = ps.effect(game.skills.passive[ps.id]);
            if (eff.critAdd) s.crit += eff.critAdd;
            if (eff.dgeAdd) s.dge += eff.dgeAdd;
        }
    });

    PRESTIGE_UPGRADES.forEach(function(pu) {
        if (game.prestige.upgrades[pu.id]) {
            var eff = pu.effect(game.prestige.upgrades[pu.id]);
            if (eff.critAdd) s.crit += eff.critAdd;
        }
    });

    var hpMult = cls.hpMult;
    var atkMult = cls.atkMult;
    var defMult = cls.defMult;

    PASSIVE_SKILLS.forEach(function(ps) {
        if (game.skills.passive[ps.id]) {
            var eff = ps.effect(game.skills.passive[ps.id]);
            if (eff.hpMult) hpMult *= eff.hpMult;
        }
    });

    PRESTIGE_UPGRADES.forEach(function(pu) {
        if (game.prestige.upgrades[pu.id]) {
            var eff = pu.effect(game.prestige.upgrades[pu.id]);
            if (eff.atkMult) atkMult *= eff.atkMult;
            if (eff.defMult) defMult *= eff.defMult;
        }
    });

    var maxHp = Math.floor((100 + game.player.level * 10 + s.def * 2) * hpMult);
    var atk = Math.floor((s.atk + game.player.level * 2) * atkMult);
    var def = Math.floor((s.def + game.player.level) * defMult);
    var spd = s.spd + Math.floor(game.player.level * 0.5);
    var crit = Math.min(s.crit, 95);
    var dge = Math.min(s.dge, 75);

    return { maxHp: maxHp, atk: atk, def: def, spd: spd, crit: crit, dge: dge };
}

var combatState = {
    playerShieldTurns: 0,
    playerShieldPct: 0,
    playerRageTurns: 0,
    playerRagePct: 0,
    playerLifestealPct: 0,
    turnCount: 0,
    skillCooldowns: {}
};

function spawnFloatingText(text, type, targetEl) {
    var container = document.getElementById('floating-damage');
    if (!container) return;
    var el = document.createElement('div');
    el.className = 'float-dmg ' + type;
    el.textContent = text;

    var combatArea = document.getElementById('combat-area');
    var areaRect = combatArea.getBoundingClientRect();
    var targetRect = targetEl.getBoundingClientRect();

    var x = targetRect.left - areaRect.left + targetRect.width / 2 + rand(-20, 20);
    var y = targetRect.top - areaRect.top + rand(-10, 10);

    el.style.left = x + 'px';
    el.style.top = y + 'px';
    container.appendChild(el);

    setTimeout(function() {
        if (el.parentNode) el.parentNode.removeChild(el);
    }, 1000);
}

function playerAttack() {
    var enemy = game.combat.currentEnemy;
    if (!enemy || !game.combat.inCombat) return;

    var stats = getPlayerStats();
    var damage = Math.max(1, stats.atk - Math.floor(enemy.def * 0.5));
    var isCrit = Math.random() * 100 < stats.crit;
    if (isCrit) damage = Math.floor(damage * 1.8);

    if (combatState.playerRageTurns > 0) {
        damage = Math.floor(damage * (1 + combatState.playerRagePct));
    }

    enemy.hp -= damage;

    var enemyEl = document.getElementById('enemy-avatar');
    spawnFloatingText('-' + formatNum(damage), isCrit ? 'crit-dmg' : 'player-dmg', enemyEl);
    addLog('You deal ' + formatNum(damage) + ' damage' + (isCrit ? ' (CRIT!)' : '') + '!', isCrit ? 'crit' : 'damage');

    animateAvatar('player', 'attack');
    animateAvatar('enemy', 'hit');

    if (combatState.playerLifestealPct > 0) {
        var heal = Math.floor(damage * combatState.playerLifestealPct);
        game.player.hp = Math.min(stats.maxHp, game.player.hp + heal);
        addLog('Lifesteal heals ' + heal + ' HP', 'heal');
    }

    if (enemy.hp <= 0) {
        enemyDefeated();
    } else {
        enemyAttack();
    }

    updateCombatUI();
    updatePlayerUI();
}

function enemyAttack() {
    var enemy = game.combat.currentEnemy;
    if (!enemy) return;

    var stats = getPlayerStats();
    var damage = Math.max(1, enemy.atk - Math.floor(stats.def * 0.4));

    if (combatState.playerShieldTurns > 0) {
        damage = Math.floor(damage * (1 - combatState.playerShieldPct));
        addLog('Shield blocks ' + (combatState.playerShieldPct * 100).toFixed(0) + '% damage!', 'dodge');
    }

    var isDodged = Math.random() * 100 < stats.dge;
    if (isDodged) {
        var playerEl = document.getElementById('player-avatar');
        spawnFloatingText('MISS', 'dodge-text', playerEl);
        addLog('You dodge the attack!', 'dodge');
    } else {
        game.player.hp -= damage;
        var playerEl2 = document.getElementById('player-avatar');
        spawnFloatingText('-' + formatNum(damage), 'enemy-dmg', playerEl2);
        addLog(enemy.name + ' deals ' + formatNum(damage) + ' damage!', 'damage');
    }

    if (game.player.hp <= 0) {
        game.player.hp = 0;
        playerDied();
    }

    combatState.turnCount++;
    if (combatState.playerShieldTurns > 0) combatState.playerShieldTurns--;
    if (combatState.playerRageTurns > 0) combatState.playerRageTurns--;
}

function playerDied() {
    addLog('You have been defeated! Respawning...', 'damage');
    var stats = getPlayerStats();
    game.player.hp = Math.floor(stats.maxHp * 0.5);
    game.player.gold = Math.floor(game.player.gold * 0.9);
    spawnEnemy(false);
    updateCombatUI();
    updatePlayerUI();
}

function enemyDefeated() {
    var enemy = game.combat.currentEnemy;
    var isBoss = game.combat.isBossFight;

    addLog(enemy.name + ' defeated!', 'loot');
    game.stats.totalKills++;
    game.combat.killCount++;

    if (isBoss) {
        game.stats.bossesKilled++;
        game.combat.bossKillCount++;
        addLog('BOSS DEFEATED! +5 bonus gems!', 'boss');
        game.player.gems += 5;
    }

    var xpMult = 1;
    var goldMult = 1;
    PASSIVE_SKILLS.forEach(function(ps) {
        if (game.skills.passive[ps.id]) {
            var eff = ps.effect(game.skills.passive[ps.id]);
            if (eff.xpMult) xpMult *= eff.xpMult;
            if (eff.goldMult) goldMult *= eff.goldMult;
        }
    });
    PRESTIGE_UPGRADES.forEach(function(pu) {
        if (game.prestige.upgrades[pu.id]) {
            var eff = pu.effect(game.prestige.upgrades[pu.id]);
            if (eff.xpMult) xpMult *= eff.xpMult;
            if (eff.goldMult) goldMult *= eff.goldMult;
        }
    });

    var zone = ZONES[game.currentZone];
    var xpGain = Math.floor(enemy.xp * xpMult * zone.xpMult);
    var goldGain = Math.floor(enemy.gold * goldMult * zone.goldMult);

    gainXP(xpGain);
    game.player.gold += goldGain;
    game.stats.totalGold += goldGain;
    addLog('+' + formatNum(xpGain) + ' XP, +' + formatNum(goldGain) + ' Gold', 'loot');

    if (Math.random() < 0.35) {
        var lootBonus = 0;
        PASSIVE_SKILLS.forEach(function(ps) {
            if (game.skills.passive[ps.id]) {
                var eff = ps.effect(game.skills.passive[ps.id]);
                if (eff.lootBonus) lootBonus += eff.lootBonus;
            }
        });
        PRESTIGE_UPGRADES.forEach(function(pu) {
            if (game.prestige.upgrades[pu.id]) {
                var eff = pu.effect(game.prestige.upgrades[pu.id]);
                if (eff.lootBonus) lootBonus += eff.lootBonus;
            }
        });
        var item = generateEquipment(ZONES[game.currentZone].level, lootBonus);
        if (game.player.inventory.length < game.player.inventoryMax) {
            game.player.inventory.push(item);
            addLog('Found: ' + RARITY[item.rarity].name + ' ' + item.name + ' (' + item.slot + ')', 'loot');
        } else {
            var sp = sellPrice(item);
            game.player.gold += sp;
            game.stats.totalGold += sp;
            addLog('Inventory full! Sold ' + item.name + ' for ' + sp + 'g', 'sell');
        }
    }

    checkAchievements();
    if (!game.combat.isBossFight) {
        spawnEnemy(false);
    } else {
        game.combat.isBossFight = false;
        spawnEnemy(false);
    }
}

function gainXP(amount) {
    game.player.xp += amount;
    while (game.player.xp >= game.player.xpToNext) {
        game.player.xp -= game.player.xpToNext;
        game.player.level++;
        game.player.xpToNext = xpForLevel(game.player.level);
        game.player.statPoints += 3;
        game.player.gems += 1;
        if (game.player.level > game.stats.maxLevel) game.stats.maxLevel = game.player.level;
        addLog('Level Up! You are now level ' + game.player.level + '! (+3 stat points)', 'level');
        checkZoneUnlocks();
        renderPrestige();
    }
}

function useSkill(skillId) {
    var skill = ACTIVE_SKILLS.find(function(s) { return s.id === skillId; });
    if (!skill || !game.skills.active[skillId]) return;
    if (combatState.skillCooldowns[skillId] > 0) return;

    var lvl = game.skills.active[skillId];
    var eff = skill.effect(lvl);

    if (eff.healPct) {
        var stats = getPlayerStats();
        var heal = Math.floor(stats.maxHp * eff.healPct);
        game.player.hp = Math.min(stats.maxHp, game.player.hp + heal);
        addLog('Heal restores ' + heal + ' HP!', 'heal');
        var playerEl = document.getElementById('player-avatar');
        spawnFloatingText('+' + heal, 'heal-dmg', playerEl);
    }

    if (eff.dmgMult) {
        combatState.skillCooldowns[skillId] = 3;
    } else {
        combatState.skillCooldowns[skillId] = 5;
    }

    if (eff.blockPct) {
        combatState.playerShieldTurns = eff.turns;
        combatState.playerShieldPct = eff.blockPct;
        addLog('Shield active! Block ' + (eff.blockPct * 100).toFixed(0) + '% for ' + eff.turns + ' turns', 'dodge');
    }

    if (eff.stealPct) {
        combatState.playerLifestealPct = eff.stealPct;
        combatState.skillCooldowns[skillId] = 8;
        addLog('Lifesteal active! Heal ' + (eff.stealPct * 100).toFixed(0) + '% of damage', 'heal');
    }

    if (eff.atkBuff) {
        combatState.playerRageTurns = eff.turns;
        combatState.playerRagePct = eff.atkBuff;
        addLog('Rage! +' + (eff.atkBuff * 100).toFixed(0) + '% ATK for ' + eff.turns + ' turns', 'crit');
    }
}

function tickCooldowns() {
    Object.keys(combatState.skillCooldowns).forEach(function(key) {
        if (combatState.skillCooldowns[key] > 0) {
            combatState.skillCooldowns[key]--;
        }
    });
}

// ==================== UI FUNCTIONS ====================

var combatLogEl;
var logCount = 0;

function addLog(text, type) {
    if (!type) type = '';
    if (!combatLogEl) combatLogEl = document.getElementById('combat-log');
    var entry = document.createElement('div');
    entry.className = 'log-entry' + (type ? ' ' + type : '');
    entry.textContent = text;
    combatLogEl.appendChild(entry);
    logCount++;
    if (logCount > 80) {
        combatLogEl.removeChild(combatLogEl.firstChild);
        logCount--;
    }
    combatLogEl.scrollTop = combatLogEl.scrollHeight;
}

function animateAvatar(who, type) {
    var id = who === 'player' ? 'player-avatar' : 'enemy-avatar';
    var el = document.getElementById(id);
    el.classList.add(type);
    setTimeout(function() { el.classList.remove(type); }, 300);
}

function updatePlayerUI() {
    var stats = getPlayerStats();
    var cls = CLASS_DATA[game.player.className];

    document.getElementById('char-level').textContent = game.player.level;
    document.getElementById('xp-bar').style.width = (game.player.xp / game.player.xpToNext * 100) + '%';
    document.getElementById('xp-text').textContent = formatNum(game.player.xp) + ' / ' + formatNum(game.player.xpToNext) + ' XP';

    game.player.maxHp = stats.maxHp;
    var hpPct = (game.player.hp / stats.maxHp * 100);
    document.getElementById('hp-bar').style.width = hpPct + '%';
    document.getElementById('hp-text').textContent = formatNum(game.player.hp) + ' / ' + formatNum(stats.maxHp) + ' HP';

    document.getElementById('stat-atk').textContent = stats.atk;
    document.getElementById('stat-def').textContent = stats.def;
    document.getElementById('stat-spd').textContent = stats.spd;
    document.getElementById('stat-crit').textContent = stats.crit.toFixed(1) + '%';
    document.getElementById('stat-dge').textContent = stats.dge.toFixed(1) + '%';

    var spBadge = document.getElementById('stat-points');
    var statBtns = document.querySelectorAll('.stat-btn');
    if (game.player.statPoints > 0) {
        spBadge.style.display = '';
        spBadge.textContent = '+' + game.player.statPoints;
        statBtns.forEach(function(b) { b.style.display = ''; });
    } else {
        spBadge.style.display = 'none';
        statBtns.forEach(function(b) { b.style.display = 'none'; });
    }

    document.getElementById('gold').textContent = formatNum(game.player.gold);
    document.getElementById('gems').textContent = formatNum(game.player.gems);
    document.getElementById('prestige-points').textContent = formatNum(game.prestige.points);

    var classBadge = document.getElementById('class-display');
    classBadge.textContent = cls.name;
    classBadge.className = 'class-badge ' + game.player.className;

    document.getElementById('potion-small-count').textContent = game.player.potions.small;
    document.getElementById('potion-medium-count').textContent = game.player.potions.medium;
    document.getElementById('potion-large-count').textContent = game.player.potions.large;

    document.getElementById('qs-kills').textContent = formatNum(game.stats.totalKills);
    document.getElementById('qs-bosses').textContent = game.stats.bossesKilled;
    document.getElementById('qs-gold').textContent = formatNum(game.stats.totalGold);

    ['atk', 'def', 'spd'].forEach(function(stat) {
        var btn = document.getElementById('boost-' + stat + '-btn');
        if (btn) {
            var cost = getStatBoostCost(stat);
            btn.textContent = formatNum(cost) + 'g';
            btn.disabled = game.player.gold < cost;
        }
    });

    var sellSelBtn = document.getElementById('sell-selected');
    if (sellSelBtn) {
        var selectedItems = document.querySelectorAll('.inv-item.selected');
        sellSelBtn.disabled = selectedItems.length === 0;
    }

    updateEquipmentUI();
    updateInventoryUI();
    updateCombatUI();
}

function updateCombatUI() {
    var enemy = game.combat.currentEnemy;
    if (!enemy) return;

    var zone = ZONES[game.currentZone];
    document.getElementById('zone-name').textContent = zone.name;

    document.getElementById('enemy-avatar').textContent = enemy.icon;
    var enemyNameText = enemy.name + (game.combat.isBossFight ? ' (BOSS)' : '');
    document.getElementById('enemy-name').textContent = enemyNameText;
    document.getElementById('combat-enemy-label').textContent = enemy.name;

    var enemyAvatarEl = document.getElementById('enemy-avatar');
    if (game.combat.isBossFight) {
        enemyAvatarEl.classList.add('boss-glow');
    } else {
        enemyAvatarEl.classList.remove('boss-glow');
    }

    var stats = getPlayerStats();
    var playerHpPct = (game.player.hp / stats.maxHp * 100);
    document.getElementById('combat-hp-player').style.width = playerHpPct + '%';
    document.getElementById('combat-hp-player-text').textContent = Math.floor(playerHpPct) + '%';

    var enemyHpPct = Math.max(0, (enemy.hp / enemy.maxHp * 100));
    document.getElementById('combat-hp-enemy').style.width = enemyHpPct + '%';
    document.getElementById('combat-hp-enemy-text').textContent = Math.floor(enemyHpPct) + '%';
}

function updateEquipmentUI() {
    SLOT_NAMES.forEach(function(slot) {
        var el = document.getElementById('equip-' + slot);
        var item = game.player.equipment[slot];
        if (item) {
            el.textContent = RARITY[item.rarity].name + ' ' + item.name;
            el.className = 'equip-item rarity-' + item.rarity;
            el.onmouseenter = function(e) { showTooltip(e, item, 'equip'); };
            el.onmouseleave = hideTooltip;
            el.onclick = function() { unequipItem(slot); };
        } else {
            el.textContent = 'Empty';
            el.className = 'equip-item empty';
            el.onmouseenter = null;
            el.onmouseleave = null;
            el.onclick = null;
        }
    });
}

function updateInventoryUI() {
    var grid = document.getElementById('inventory-grid');
    grid.innerHTML = '';
    document.getElementById('inv-count').textContent = '(' + game.player.inventory.length + '/' + game.player.inventoryMax + ')';

    game.player.inventory.forEach(function(item, idx) {
        var el = document.createElement('div');
        el.className = 'inv-item rarity-' + item.rarity;
        el.textContent = item.name.substring(0, 6);
        el.setAttribute('data-idx', idx);
        el.onmouseenter = function(e) { showTooltip(e, item, 'inv', idx); };
        el.onmouseleave = hideTooltip;
        el.onclick = function(e) {
            if (e.shiftKey) {
                sellItem(idx);
            } else {
                equipItem(idx);
            }
        };
        el.oncontextmenu = function(e) {
            e.preventDefault();
            sellItem(idx);
        };
        grid.appendChild(el);
    });
}

function showTooltip(e, item, context, idx) {
    var tt = document.getElementById('tooltip');
    var statsText = Object.keys(item.stats).map(function(key) {
        return '<div class="tt-stat">+' + item.stats[key] + ' ' + key.toUpperCase() + '</div>';
    }).join('');

    var sellInfo = '<div class="tt-sell">Right-click or Shift+click to sell for ' + sellPrice(item) + 'g</div>';

    var compareHtml = '';
    if (context === 'inv' && game.player.equipment[item.slot]) {
        var equipped = game.player.equipment[item.slot];
        var equipTotal = 0;
        var itemTotal = 0;
        Object.keys(equipped.stats).forEach(function(k) { equipTotal += equipped.stats[k]; });
        Object.keys(item.stats).forEach(function(k) { itemTotal += item.stats[k]; });
        if (itemTotal > equipTotal) {
            compareHtml = '<div class="tt-compare"><span class="tt-better">Better than equipped</span></div>';
        } else if (itemTotal < equipTotal) {
            compareHtml = '<div class="tt-compare"><span class="tt-worse">Worse than equipped</span></div>';
        } else {
            compareHtml = '<div class="tt-compare">Equal to equipped</div>';
        }
    }

    tt.innerHTML =
        '<div class="tt-name" style="color:' + RARITY[item.rarity].color + '">' + RARITY[item.rarity].name + ' ' + item.name + '</div>' +
        '<div class="tt-type">' + item.slot.charAt(0).toUpperCase() + item.slot.slice(1) + ' - Level ' + item.level + '</div>' +
        statsText +
        compareHtml +
        '<div class="tt-desc">' + (context === 'equip' ? 'Click to unequip' : 'Click to equip') + '</div>' +
        sellInfo;
    tt.style.display = 'block';
    var ttX = e.clientX + 15;
    var ttY = e.clientY + 15;
    if (ttX + 250 > window.innerWidth) ttX = e.clientX - 265;
    if (ttY + 200 > window.innerHeight) ttY = e.clientY - 200;
    tt.style.left = ttX + 'px';
    tt.style.top = ttY + 'px';
}

function hideTooltip() {
    document.getElementById('tooltip').style.display = 'none';
}

function equipItem(invIdx) {
    var item = game.player.inventory[invIdx];
    if (!item) return;

    var old = game.player.equipment[item.slot];
    game.player.equipment[item.slot] = item;
    game.player.inventory.splice(invIdx, 1);

    if (old) {
        game.player.inventory.push(old);
    }

    var rarity = item.rarity;
    if (rarity === 'rare') game.stats.rareEquips++;
    if (rarity === 'epic') game.stats.epicEquips++;
    if (rarity === 'legendary') game.stats.legendaryEquips++;

    var stats = getPlayerStats();
    game.player.hp = Math.min(game.player.hp, stats.maxHp);
    addLog('Equipped ' + RARITY[item.rarity].name + ' ' + item.name, 'loot');
    updatePlayerUI();
    checkAchievements();
}

function unequipItem(slot) {
    var item = game.player.equipment[slot];
    if (!item) return;
    if (game.player.inventory.length >= game.player.inventoryMax) {
        addLog('Inventory full!', 'damage');
        return;
    }
    game.player.equipment[slot] = null;
    game.player.inventory.push(item);
    var stats = getPlayerStats();
    game.player.hp = Math.min(game.player.hp, stats.maxHp);
    addLog('Unequipped ' + item.name);
    updatePlayerUI();
}

function sellItem(invIdx) {
    var item = game.player.inventory[invIdx];
    if (!item) return;
    var price = sellPrice(item);
    game.player.gold += price;
    game.stats.totalGold += price;
    game.player.inventory.splice(invIdx, 1);
    addLog('Sold ' + RARITY[item.rarity].name + ' ' + item.name + ' for ' + price + 'g', 'sell');
    updatePlayerUI();
}

function sellAllCommons() {
    var sold = 0;
    var totalGold = 0;
    for (var i = game.player.inventory.length - 1; i >= 0; i--) {
        if (game.player.inventory[i].rarity === 'common') {
            var price = sellPrice(game.player.inventory[i]);
            totalGold += price;
            game.player.inventory.splice(i, 1);
            sold++;
        }
    }
    if (sold > 0) {
        game.player.gold += totalGold;
        game.stats.totalGold += totalGold;
        addLog('Sold ' + sold + ' common items for ' + totalGold + 'g', 'sell');
        updatePlayerUI();
    }
}

function sellAll() {
    if (game.player.inventory.length === 0) return;
    var totalGold = 0;
    var count = 0;
    for (var i = game.player.inventory.length - 1; i >= 0; i--) {
        var price = sellPrice(game.player.inventory[i]);
        totalGold += price;
        game.player.inventory.splice(i, 1);
        count++;
    }
    game.player.gold += totalGold;
    game.stats.totalGold += totalGold;
    addLog('Sold all ' + count + ' items for ' + totalGold + 'g', 'sell');
    updatePlayerUI();
}

function shopRefresh() {
    game.shopItems = [];
    var zoneLevel = ZONES[game.currentZone].level;
    for (var i = 0; i < 4; i++) {
        var item = generateEquipment(zoneLevel, 0);
        var price = Math.floor((10 + item.level * 5) * RARITY[item.rarity].statMult);
        game.shopItems.push({ item: item, price: price });
    }
    renderShop();
}

function renderShop() {
    var container = document.getElementById('shop-items');
    container.innerHTML = '';
    game.shopItems.forEach(function(shopEntry, idx) {
        var item = shopEntry.item;
        var price = shopEntry.price;
        var canAfford = game.player.gold >= price;
        var invFull = game.player.inventory.length >= game.player.inventoryMax;
        var div = document.createElement('div');
        div.className = 'shop-item';
        var statsText = Object.keys(item.stats).map(function(key) {
            return '+' + item.stats[key] + ' ' + key.toUpperCase();
        }).join(', ');
        div.innerHTML =
            '<div class="item-info">' +
                '<span class="item-name" style="color:' + RARITY[item.rarity].color + '">' + RARITY[item.rarity].name + ' ' + item.name + '</span>' +
                '<span class="item-stats">' + item.slot + ' | Lvl ' + item.level + ' | ' + statsText + '</span>' +
            '</div>' +
            '<button class="buy-btn" ' + (!canAfford || invFull ? 'disabled' : '') + '>' + formatNum(price) + 'g</button>';
        if (canAfford && !invFull) {
            div.querySelector('.buy-btn').onclick = function() { buyEquip(idx); };
        }
        container.appendChild(div);
    });
}

function buyEquip(idx) {
    var shopEntry = game.shopItems[idx];
    if (!shopEntry) return;
    if (game.player.gold < shopEntry.price) return;
    if (game.player.inventory.length >= game.player.inventoryMax) {
        addLog('Inventory full!', 'damage');
        return;
    }
    game.player.gold -= shopEntry.price;
    game.player.inventory.push(shopEntry.item);
    game.shopItems.splice(idx, 1);
    addLog('Bought ' + RARITY[shopEntry.item.rarity].name + ' ' + shopEntry.item.name + ' for ' + shopEntry.price + 'g', 'loot');
    updatePlayerUI();
    renderShop();
}

function buyPotion(type) {
    var costs = { small: 10, medium: 50, large: 200 };
    if (game.player.gold < costs[type]) return;
    game.player.gold -= costs[type];
    game.player.potions[type]++;
    addLog('Bought ' + type + ' potion', 'loot');
    updatePlayerUI();
}

function buyStatBoost(stat) {
    var cost = getStatBoostCost(stat);
    if (game.player.gold < cost) return;
    game.player.gold -= cost;
    game.player.bonusStats[stat]++;
    addLog('+1 ' + stat.toUpperCase() + ' permanently! (Next: ' + getStatBoostCost(stat) + 'g)', 'level');
    updatePlayerUI();
}

function usePotion() {
    var stats = getPlayerStats();
    if (game.player.hp >= stats.maxHp) return;

    if (game.player.potions.large > 0) {
        game.player.potions.large--;
        game.player.hp = Math.min(stats.maxHp, game.player.hp + 200);
        addLog('Used Large Health Potion (+200 HP)', 'heal');
    } else if (game.player.potions.medium > 0) {
        game.player.potions.medium--;
        game.player.hp = Math.min(stats.maxHp, game.player.hp + 50);
        addLog('Used Medium Health Potion (+50 HP)', 'heal');
    } else if (game.player.potions.small > 0) {
        game.player.potions.small--;
        game.player.hp = Math.min(stats.maxHp, game.player.hp + 10);
        addLog('Used Small Health Potion (+10 HP)', 'heal');
    }
}

// ==================== ZONE SYSTEM ====================

function checkZoneUnlocks() {
    for (var i = 1; i < ZONES.length; i++) {
        if (!game.zonesUnlocked[i] && game.player.level >= ZONES[i].unlockLevel) {
            game.zonesUnlocked[i] = true;
            addLog('New zone unlocked: ' + ZONES[i].name + '!', 'boss');
        }
    }
    renderZones();
}

function changeZone(dir) {
    var newZone = game.currentZone + dir;
    if (newZone < 0 || newZone >= ZONES.length) return;
    if (!game.zonesUnlocked[newZone]) return;
    game.currentZone = newZone;
    spawnEnemy(false);
    updatePlayerUI();
}

function setZone(idx) {
    if (!game.zonesUnlocked[idx]) return;
    game.currentZone = idx;
    spawnEnemy(false);
    updatePlayerUI();
}

function renderZones() {
    var container = document.getElementById('zones-list');
    container.innerHTML = '';
    ZONES.forEach(function(zone, idx) {
        var unlocked = game.zonesUnlocked[idx];
        var isCurrent = game.currentZone === idx;
        var div = document.createElement('div');
        div.className = 'zone-item' + (isCurrent ? ' active' : '') + (!unlocked ? ' locked' : '');
        var statusClass = isCurrent ? 'current' : unlocked ? 'unlocked' : 'locked';
        var statusText = isCurrent ? 'Current' : unlocked ? 'Unlocked' : 'Locked';
        div.innerHTML =
            '<div class="zone-info">' +
                '<span class="zone-name-text">' + (unlocked ? zone.name : '???') + '</span>' +
                '<span class="zone-level">Level ' + zone.level + ' | Boss: ' + (unlocked ? zone.boss : '???') + '</span>' +
            '</div>' +
            '<span class="zone-status ' + statusClass + '">' + statusText + '</span>';
        if (unlocked) div.onclick = function() { setZone(idx); };
        container.appendChild(div);
    });
}

// ==================== SKILLS SYSTEM ====================

function renderSkills() {
    var activeContainer = document.getElementById('active-skills');
    activeContainer.innerHTML = '';
    ACTIVE_SKILLS.forEach(function(skill) {
        var lvl = game.skills.active[skill.id] || 0;
        var canUpgrade = game.player.level >= skill.baseCost + lvl * 3 && lvl < skill.maxLevel;

        var div = document.createElement('div');
        div.className = 'skill-item' + (lvl > 0 ? ' unlocked' : '');
        var btnClass = !canUpgrade ? (lvl >= skill.maxLevel ? 'maxed' : '') : '';
        var btnText = lvl >= skill.maxLevel ? 'MAX' : 'Lv.' + (skill.baseCost + lvl * 3);
        div.innerHTML =
            '<div class="skill-info">' +
                '<span class="skill-name">' + skill.name + ' <span class="skill-level">Lv.' + lvl + '/' + skill.maxLevel + '</span></span>' +
                '<span class="skill-desc">' + skill.desc + '</span>' +
            '</div>' +
            '<button class="skill-btn ' + btnClass + '" ' + (!canUpgrade ? 'disabled' : '') + '>' + btnText + '</button>';
        if (canUpgrade) {
            div.querySelector('.skill-btn').onclick = (function(s, l) {
                return function() {
                    game.skills.active[s.id] = l + 1;
                    addLog('Learned ' + s.name + ' Lv.' + (l + 1), 'level');
                    renderSkills();
                    updatePlayerUI();
                };
            })(skill, lvl);
        }
        activeContainer.appendChild(div);
    });

    var passiveContainer = document.getElementById('passive-skills');
    passiveContainer.innerHTML = '';
    PASSIVE_SKILLS.forEach(function(skill) {
        var lvl = game.skills.passive[skill.id] || 0;
        var canUpgrade = game.player.level >= skill.baseCost + lvl * 2 && lvl < skill.maxLevel;

        var div = document.createElement('div');
        div.className = 'skill-item' + (lvl > 0 ? ' unlocked' : '');
        var btnClass = !canUpgrade ? (lvl >= skill.maxLevel ? 'maxed' : '') : '';
        var btnText = lvl >= skill.maxLevel ? 'MAX' : 'Lv.' + (skill.baseCost + lvl * 2);
        div.innerHTML =
            '<div class="skill-info">' +
                '<span class="skill-name">' + skill.name + ' <span class="skill-level">Lv.' + lvl + '/' + skill.maxLevel + '</span></span>' +
                '<span class="skill-desc">' + skill.desc + '</span>' +
            '</div>' +
            '<button class="skill-btn ' + btnClass + '" ' + (!canUpgrade ? 'disabled' : '') + '>' + btnText + '</button>';
        if (canUpgrade) {
            div.querySelector('.skill-btn').onclick = (function(s, l) {
                return function() {
                    game.skills.passive[s.id] = l + 1;
                    addLog('Learned ' + s.name + ' Lv.' + (l + 1), 'level');
                    renderSkills();
                    updatePlayerUI();
                };
            })(skill, lvl);
        }
        passiveContainer.appendChild(div);
    });
}

// ==================== ACHIEVEMENTS ====================

function checkAchievements() {
    ACHIEVEMENTS.forEach(function(ach) {
        if (game.achievements[ach.id]) return;
        var val = game.stats[ach.stat] || 0;
        if (val >= ach.target) {
            game.achievements[ach.id] = true;
            game.player.gems += ach.reward;
            addLog('Achievement: ' + ach.name + '! (+' + ach.reward + ' gems)', 'boss');
            updatePlayerUI();
        }
    });
    renderAchievements();
}

function renderAchievements() {
    var container = document.getElementById('achievements-list');
    container.innerHTML = '';
    ACHIEVEMENTS.forEach(function(ach) {
        var completed = game.achievements[ach.id];
        var val = game.stats[ach.stat] || 0;
        var progress = Math.min(val, ach.target);
        var div = document.createElement('div');
        div.className = 'achievement-item' + (completed ? ' completed' : '');
        div.innerHTML =
            '<span class="achievement-icon">' + (completed ? '\u2B50' : '\u2606') + '</span>' +
            '<div class="achievement-info">' +
                '<span class="achievement-name">' + ach.name + '</span>' +
                '<span class="achievement-desc">' + ach.desc + '</span>' +
                '<span class="achievement-progress">' + (completed ? 'Completed!' : formatNum(progress) + ' / ' + formatNum(ach.target)) + '</span>' +
            '</div>' +
            '<span class="achievement-reward">+' + ach.reward + ' \uD83D\uDC8E</span>';
        container.appendChild(div);
    });
}

// ==================== PRESTIGE SYSTEM ====================

function calculatePrestigeGain() {
    return Math.max(0, Math.floor(Math.sqrt(game.player.level) - 2));
}

function doPrestige() {
    var gain = calculatePrestigeGain();
    if (gain <= 0) return;
    if (!confirm('Prestige for ' + gain + ' Prestige Points? This will reset your progress!')) return;

    game.prestige.points += gain;
    game.prestige.totalPoints += gain;
    game.stats.timesPrestiged++;

    game.player.level = 1;
    game.player.xp = 0;
    game.player.xpToNext = xpForLevel(1);
    game.player.baseStats = { atk: 10, def: 5, spd: 5, crit: 5, dge: 3 };
    game.player.bonusStats = { atk: 0, def: 0, spd: 0, crit: 0, dge: 0 };
    game.player.statPoints = 0;
    game.player.gold = 0;
    game.player.potions = { small: 0, medium: 0, large: 0 };
    game.player.equipment = { weapon: null, armor: null, helmet: null, boots: null, accessory: null };
    game.player.inventory = [];
    game.skills = { active: {}, passive: {} };
    game.currentZone = 0;
    game.zonesUnlocked = [true, false, false, false, false, false, false, false, false, false];
    game.combat.killCount = 0;
    game.combat.bossKillCount = 0;
    game.combat.isBossFight = false;

    game.player.hp = getPlayerStats().maxHp;
    combatState = { playerShieldTurns: 0, playerShieldPct: 0, playerRageTurns: 0, playerRagePct: 0, playerLifestealPct: 0, turnCount: 0, skillCooldowns: {} };

    addLog('Prestige! Gained ' + gain + ' PP. All progress reset.', 'boss');
    spawnEnemy(false);
    renderPrestige();
    renderZones();
    renderSkills();
    updatePlayerUI();
    checkAchievements();
}

function renderPrestige() {
    document.getElementById('prestige-gain').textContent = calculatePrestigeGain();
    document.getElementById('prestige-btn').disabled = calculatePrestigeGain() <= 0;
    document.getElementById('prestige-total').textContent = game.prestige.totalPoints;

    var container = document.getElementById('prestige-upgrades');
    container.innerHTML = '';
    PRESTIGE_UPGRADES.forEach(function(upgrade) {
        var lvl = game.prestige.upgrades[upgrade.id] || 0;
        var cost = Math.floor(upgrade.baseCost * Math.pow(upgrade.costMult, lvl));
        var canBuy = game.prestige.points >= cost && lvl < upgrade.maxLevel;

        var div = document.createElement('div');
        div.className = 'prestige-upgrade' + (lvl > 0 ? ' purchased' : '');
        div.innerHTML =
            '<div class="upgrade-info">' +
                '<span class="upgrade-name">' + upgrade.name + ' <span class="skill-level">Lv.' + lvl + '/' + upgrade.maxLevel + '</span></span>' +
                '<span class="upgrade-desc">' + upgrade.desc + '</span>' +
            '</div>' +
            '<button class="upgrade-btn" ' + (!canBuy ? 'disabled' : '') + '>' + cost + ' PP</button>';
        if (canBuy) {
            div.querySelector('.upgrade-btn').onclick = (function(u, l, c) {
                return function() {
                    game.prestige.points -= c;
                    game.prestige.upgrades[u.id] = (l || 0) + 1;
                    addLog('Prestige upgrade: ' + u.name + ' Lv.' + (l + 1), 'level');
                    renderPrestige();
                    updatePlayerUI();
                };
            })(upgrade, lvl, cost);
        }
        container.appendChild(div);
    });
}

// ==================== SAVE / LOAD ====================

function saveGame() {
    game.settings.lastSave = Date.now();
    game.settings.lastOnline = Date.now();
    localStorage.setItem('realmOfIdling', JSON.stringify(game));
}

function loadGame() {
    var data = localStorage.getItem('realmOfIdling');
    if (!data) return false;
    try {
        var saved = JSON.parse(data);
        game = deepMerge(game, saved);

        var now = Date.now();
        var offlineMs = now - (game.settings.lastOnline || now);
        var offlineSec = Math.min(offlineMs / 1000, 7200);
        if (offlineSec > 60 && game.player.level > 1) {
            var stats = getPlayerStats();
            var zone = ZONES[game.currentZone];
            var xpPerSec = (stats.atk * 0.5) * zone.xpMult;
            var goldPerSec = (stats.atk * 0.3) * zone.goldMult;
            var offlineXP = Math.floor(xpPerSec * offlineSec * 0.5);
            var offlineGold = Math.floor(goldPerSec * offlineSec * 0.5);
            if (offlineXP > 0 || offlineGold > 0) {
                setTimeout(function() {
                    gainXP(offlineXP);
                    game.player.gold += offlineGold;
                    game.stats.totalGold += offlineGold;
                    var mins = Math.floor(offlineSec / 60);
                    addLog('Welcome back! Offline for ' + mins + ' min: +' + formatNum(offlineXP) + ' XP, +' + formatNum(offlineGold) + ' Gold', 'boss');
                    updatePlayerUI();
                }, 500);
            }
        }

        return true;
    } catch (e) {
        console.error('Failed to load save:', e);
        return false;
    }
}

function deepMerge(target, source) {
    var output = {};
    Object.keys(target).forEach(function(key) { output[key] = target[key]; });
    Object.keys(source).forEach(function(key) {
        if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
            output[key] = deepMerge(target[key] || {}, source[key]);
        } else {
            output[key] = source[key];
        }
    });
    return output;
}

function exportSave() {
    saveGame();
    var data = btoa(JSON.stringify(game));
    var textarea = document.createElement('textarea');
    textarea.value = data;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    alert('Save copied to clipboard!');
}

function importSave() {
    document.getElementById('import-modal').style.display = 'flex';
}

function confirmImport() {
    var data = document.getElementById('import-text').value.trim();
    if (!data) return;
    try {
        var parsed = JSON.parse(atob(data));
        game = deepMerge(game, parsed);
        saveGame();
        location.reload();
    } catch (e) {
        alert('Invalid save data!');
    }
    document.getElementById('import-modal').style.display = 'none';
}

// ==================== GAME LOOP ====================

var lastAttackTime = 0;
var lastRegenTime = 0;
var lastAutoSkillTime = 0;
var regenTickCount = 0;

function gameLoop(timestamp) {
    if (!game.combat.inCombat) {
        requestAnimationFrame(gameLoop);
        return;
    }

    var stats = getPlayerStats();
    var speed = game.settings.gameSpeed || 1;
    var attackInterval = Math.max(150, (1200 - stats.spd * 8)) / speed;

    if (timestamp - lastAttackTime >= attackInterval) {
        lastAttackTime = timestamp;
        if (game.combat.currentEnemy && game.combat.currentEnemy.hp > 0 && game.player.hp > 0) {
            if (timestamp - lastAutoSkillTime >= (3000 / speed)) {
                for (var i = 0; i < ACTIVE_SKILLS.length; i++) {
                    var skill = ACTIVE_SKILLS[i];
                    if (game.skills.active[skill.id] && !combatState.skillCooldowns[skill.id]) {
                        useSkill(skill.id);
                        lastAutoSkillTime = timestamp;
                        break;
                    }
                }
            }
            playerAttack();
        }
    }

    var regenInterval = 5000 / speed;
    if (timestamp - lastRegenTime >= regenInterval) {
        lastRegenTime = timestamp;
        regenTickCount++;
        var hpRegen = Math.floor(stats.maxHp * 0.03);
        if (game.player.hp < stats.maxHp && game.player.hp > 0) {
            game.player.hp = Math.min(stats.maxHp, game.player.hp + hpRegen);
            if (regenTickCount % 2 === 0 && hpRegen > 1) {
                addLog('Regen: +' + hpRegen + ' HP', 'heal');
            }
            updatePlayerUI();
            updateCombatUI();
        }
        if (regenTickCount % 3 === 0) usePotion();
        tickCooldowns();
    }

    requestAnimationFrame(gameLoop);
}

// ==================== INITIALIZATION ====================

function init() {
    loadGame();

    var classModal = document.getElementById('class-modal');
    var savedClass = game.player.className;
    if (savedClass && game.player.level > 1) {
        classModal.style.display = 'none';
    } else {
        document.querySelectorAll('.class-card').forEach(function(card) {
            card.onclick = function() {
                game.player.className = card.getAttribute('data-class');
                classModal.style.display = 'none';
                game.player.hp = getPlayerStats().maxHp;
                spawnEnemy(false);
                updatePlayerUI();
                renderAll();
            };
        });
    }

    document.getElementById('zone-prev').onclick = function() { changeZone(-1); };
    document.getElementById('zone-next').onclick = function() { changeZone(1); };

    document.getElementById('boss-btn').onclick = function() {
        if (game.combat.isBossFight) return;
        spawnEnemy(true);
        addLog('BOSS FIGHT! ' + game.combat.currentEnemy.name + ' appears!', 'boss');
    };

    document.querySelectorAll('.speed-btn').forEach(function(btn) {
        btn.onclick = function() {
            document.querySelectorAll('.speed-btn').forEach(function(b) { b.classList.remove('active'); });
            btn.classList.add('active');
            game.settings.gameSpeed = parseInt(btn.getAttribute('data-speed'));
        };
    });
    var savedSpeed = game.settings.gameSpeed || 1;
    document.querySelectorAll('.speed-btn').forEach(function(btn) {
        btn.classList.remove('active');
        if (parseInt(btn.getAttribute('data-speed')) === savedSpeed) btn.classList.add('active');
    });

    document.querySelectorAll('.stat-btn').forEach(function(btn) {
        btn.onclick = function() {
            var stat = btn.getAttribute('data-stat');
            if (game.player.statPoints > 0) {
                game.player.statPoints--;
                game.player.baseStats[stat]++;
                updatePlayerUI();
            }
        };
    });

    document.querySelectorAll('.tab-btn').forEach(function(btn) {
        btn.onclick = function() {
            document.querySelectorAll('.tab-btn').forEach(function(b) { b.classList.remove('active'); });
            document.querySelectorAll('.tab-content').forEach(function(c) { c.classList.remove('active'); });
            btn.classList.add('active');
            document.getElementById('tab-' + btn.getAttribute('data-tab')).classList.add('active');
        };
    });

    document.getElementById('refresh-shop').onclick = function() {
        if (game.player.gold >= 10) {
            game.player.gold -= 10;
            shopRefresh();
            updatePlayerUI();
        }
    };

    document.querySelectorAll('.buy-btn[data-type]').forEach(function(btn) {
        btn.onclick = function() {
            var type = btn.getAttribute('data-type');
            if (type.startsWith('potion-')) {
                buyPotion(type.replace('potion-', ''));
            } else if (type.startsWith('boost-')) {
                buyStatBoost(type.replace('boost-', ''));
            }
        };
    });

    document.getElementById('sell-all-common').onclick = sellAllCommons;
    document.getElementById('sell-all').onclick = sellAll;
    document.getElementById('sell-selected').onclick = function() {
        var selected = document.querySelectorAll('.inv-item.selected');
        var indices = [];
        selected.forEach(function(el) { indices.push(parseInt(el.getAttribute('data-idx'))); });
        indices.sort(function(a, b) { return b - a; });
        indices.forEach(function(idx) { sellItem(idx); });
    };

    document.getElementById('prestige-btn').onclick = doPrestige;

    document.getElementById('save-btn').onclick = function() { saveGame(); addLog('Game saved!', 'level'); };
    document.getElementById('export-btn').onclick = exportSave;
    document.getElementById('import-btn').onclick = importSave;
    document.getElementById('import-confirm').onclick = confirmImport;
    document.getElementById('import-cancel').onclick = function() {
        document.getElementById('import-modal').style.display = 'none';
    };

    document.getElementById('combat-log').onclick = function() {
        usePotion();
        updatePlayerUI();
        updateCombatUI();
    };

    if (!game.combat.currentEnemy) {
        spawnEnemy(false);
    }

    game.player.hp = Math.min(game.player.hp, getPlayerStats().maxHp);

    renderAll();
    updatePlayerUI();

    requestAnimationFrame(gameLoop);

    setInterval(function() {
        if (game.settings.autoSave) saveGame();
    }, 30000);

    setInterval(checkAchievements, 5000);

    setInterval(function() {
        if (document.getElementById('tab-shop').classList.contains('active')) {
            renderShop();
        }
        updatePlayerUI();
    }, 2000);
}

function renderAll() {
    renderShop();
    renderSkills();
    renderZones();
    renderAchievements();
    renderPrestige();
}

document.addEventListener('DOMContentLoaded', init);
