class Player {
    constructor(classType) {
        this.x = 5 * 32;
        this.y = 5 * 32;
        this.level = 1;
        this.exp = 0;
        this.maxExp = 100;
        this.hp = 100;
        this.maxHp = 100;
        this.mana = 100;
        this.maxMana = 100;
        this.statPoints = 0;
        this.hotbar = Array(5).fill(null);
        this.inventory = [];
        this.equipment = {
            helmet: null,
            chestplate: null,
            leggings: null,
            gloves: [null, null],
            boots: [null, null],
            arms: [null, null],
            rings: [null, null, null],
            weapons: {left: null, right: null}
        };
        this.allocated = {
            health: 0,
            mana: 0,
            defense: 0,
            magic: 0,
            strength: 0,
            dexterity: 0
        };
        this.status = [];
        this.evadeGuaranteed = false;
        this.evadeChance = 0;
        this.classType = classType;
        this.skills = classSkills[classType].map(s => ({...s, unlocked: this.level >= s.unlockLevel, currentCd: 0}));
        switch (classType) {
            case 'warrior':
                this.str = 10;
                this.int = 5;
                this.dex = 5;
                this.color = 'red';
                this.inventory.push({...items.sword}, {...items.leatherHelmet}, {...items.leatherChestplate}, {...items.leatherLeggings}, {...items.leatherBoots});
                break;
            case 'mage':
                this.str = 5;
                this.int = 10;
                this.dex = 5;
                this.color = 'blue';
                this.inventory.push({...items.woodenStaff}, {...items.basicCloak}, {...items.leatherBoots}, {...items.leatherPants}, {...items.copperRing}, {...items.potion});
                break;
            case 'rogue':
                this.str = 5;
                this.int = 5;
                this.dex = 10;
                this.color = 'green';
                this.inventory.push({...items.dagger}, {...items.basicRogueCloak}, {...items.leatherBoots}, {...items.leatherPants}, {...items.copperRing});
                break;
        }
        this.updateStats();
        this.battleX = 100;
    }

    updateStats() {
        this.maxHp = 100 + 5 * this.allocated.health;
        this.maxMana = 100 + 5 * this.allocated.mana;
        this.defense = 2 * this.allocated.defense;
        this.int += this.allocated.magic;
        this.str += this.allocated.strength;
        this.dex += this.allocated.dexterity;
        this.hp = Math.min(this.hp, this.maxHp);
        this.mana = Math.min(this.mana, this.maxMana);
    }

    levelUp() {
        this.level++;
        this.maxExp = Math.floor(this.maxExp * 1.5);
        this.statPoints++;
        this.skills.forEach(s => s.unlocked = this.level >= s.unlockLevel);
        this.updateStats();
    }

    equip(item, slotType, subSlot = null) {
        if (item.type !== slotType) return false;
        if (slotType === 'ring') this.int += item.bonus || 0;
        // other bonuses
        if (subSlot !== null) {
            if (this.equipment[slotType][subSlot] !== null) return false;
            this.equipment[slotType][subSlot] = item;
        } else if (slotType === 'weapons') {
            if (item.handed === '2-handed') {
                if (this.equipment.weapons.left || this.equipment.weapons.right) return false;
                this.equipment.weapons.left = item;
                this.equipment.weapons.right = {blocked: true};
            } else {
                if (!this.equipment.weapons.left) {
                    this.equipment.weapons.left = item;
                } else if (!this.equipment.weapons.right || !this.equipment.weapons.right.blocked) {
                    this.equipment.weapons.right = item;
                } else {
                    return false;
                }
            }
        } else {
            if (this.equipment[slotType]) return false;
            this.equipment[slotType] = item;
        }
        return true;
    }

    unequip(slotType, subSlot = null) {
        let item;
        if (slotType === 'ring') this.int -= item.bonus || 0;
        if (subSlot !== null) {
            item = this.equipment[slotType][subSlot];
            this.equipment[slotType][subSlot] = null;
        } else if (slotType === 'weapons') {
            if (subSlot === 'left') {
                item = this.equipment.weapons.left;
                this.equipment.weapons.left = null;
                if (this.equipment.weapons.right && this.equipment.weapons.right.blocked) {
                    this.equipment.weapons.right = null;
                }
            } else {
                item = this.equipment.weapons.right;
                this.equipment.weapons.right = null;
            }
        } else {
            item = this.equipment[slotType];
            this.equipment[slotType] = null;
        }
        if (item && !item.blocked) this.inventory.push(item);
    }
}