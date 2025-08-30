const items = {
    sword: {name: 'Sword', type: 'weapon', handed: '1-handed', damage: 10, color: 'silver'},
    dagger: {name: 'Dagger', type: 'weapon', handed: '1-handed', damage: 8, color: 'silver'},
    woodenStaff: {name: 'Wooden Staff', type: 'weapon', handed: '2-handed', damage: 5, color: 'brown'},
    leatherHelmet: {name: 'Leather Helmet', type: 'helmet', defense: 2, color: 'brown'},
    leatherChestplate: {name: 'Leather Chestplate', type: 'chestplate', defense: 3, color: 'brown'},
    leatherLeggings: {name: 'Leather Leggings', type: 'leggings', defense: 2, color: 'brown'},
    leatherBoots: {name: 'Leather Boots', type: 'boots', defense: 1, color: 'brown'},
    basicCloak: {name: 'Basic Cloak', type: 'chestplate', defense: 1, color: 'gray'},
    basicRogueCloak: {name: 'Basic Rogue Cloak', type: 'chestplate', defense: 1, color: 'black'},
    leatherPants: {name: 'Leather Pants', type: 'leggings', defense: 1, color: 'brown'},
    copperRing: {name: 'Copper Ring', type: 'ring', bonus: 1, color: 'orange'},
    potion: {name: 'Potion', type: 'consumable', effect: (p) => { p.hp = Math.min(p.maxHp, p.hp + 30); }, color: 'red'},

    goblinDagger: {name: 'Goblin Dagger', type: 'weapon', handed: '1-handed', damage: 6, color: 'green'},
    goblinBoots: {name: 'Goblin Boots', type: 'boots', defense: 1, color: 'green'},
    goblinBow: {name: 'Goblin Bow', type: 'weapon', handed: '2-handed', damage: 7, color: 'green'},
    goblinCap: {name: 'Goblin Cap', type: 'helmet', defense: 1, color: 'green'},
    goblinCloak: {name: 'Goblin Cloak', type: 'chestplate', defense: 1, color: 'green'},
    goblinStaff: {name: 'Goblin Staff', type: 'weapon', handed: '2-handed', damage: 4, color: 'green'},
    goblinGreatsword: {name: 'Goblin Greatsword', type: 'weapon', handed: '2-handed', damage: 12, color: 'green'},
    goblinChestplate: {name: 'Goblin Chestplate', type: 'chestplate', defense: 4, color: 'green'},
    goblinLeggings: {name: 'Goblin Leggings', type: 'leggings', defense: 3, color: 'green'}
};

const starter = { // not used, moved to player
};

const enemyDrops = {
    goblin: ['goblinDagger', 'goblinBoots'],
    archer: ['goblinBow', 'goblinCap'],
    mage: ['goblinCloak', 'goblinStaff'],
    brute: ['goblinGreatsword', 'goblinChestplate', 'goblinLeggings']
};