function handleClick(gx, gy) {
    if (currentState === 'menu') {
        if (gx > 220 && gx < 420 && gy > 250 && gy < 300) {
            playClick();
            currentState = 'dialogue';
        } else if (gx > 220 && gx < 420 && gy > 320 && gy < 370) {
            playClick();
            currentState = 'settings';
        }
    } else if (currentState === 'settings') {
        if (gx > 250 && gx < 390 && gy > 250 && gy < 290) {
            playClick();
            currentState = 'menu';
        }
    } else if (currentState === 'dialogue') {
        playClick();
        dialogueIndex++;
        if (dialogueIndex >= dialogue.length) {
            dialogueIndex = 0;
            currentState = 'classselect';
        }
    } else if (currentState === 'classselect') {
        let classType;
        if (gx > 100 && gx < 240 && gy > 250 && gy < 290) {
            classType = 'warrior';
        } else if (gx > 250 && gx < 390 && gy > 250 && gy < 290) {
            classType = 'mage';
        } else if (gx > 400 && gx < 540 && gy > 250 && gy < 290) {
            classType = 'rogue';
        }
        if (classType) {
            playClick();
            player = new Player(classType);
            currentState = 'game';
        }
    } else if (currentState === 'game' && showMenu) {
        if (gx > 50 && gx < 190 && gy > 50 && gy < 90) {
            menuTab = 'inventory';
        } else if (gx > 190 && gx < 290 && gy > 50 && gy < 90) {
            menuTab = 'skills';
        } else if (gx > 290 && gx < 390 && gy > 50 && gy < 90) {
            menuTab = 'stats';
        }
        if (menuTab === 'inventory') {
            // Click inventory item
            player.inventory.forEach((item, i) => {
                const y = 300 + i * 20 - inventoryScroll;
                if (gx > 60 && gx < 300 && y >= 280 && y <= 430 && gy > y - 20 && gy < y) {
                    tryEquip(i);
                }
            });
            // Click equipped slot
            Object.keys(slotPositions).forEach(key => {
                const pos = slotPositions[key];
                if (gx > pos.x && gx < pos.x + 32 && gy > pos.y && gy < pos.y + 32) {
                    tryUnequip(key);
                }
            });
        } else if (menuTab === 'skills') {
            player.skills.forEach((skill, i) => {
                if (gx > 60 && gx < 350 && gy > 120 + i * 50 && gy < 140 + i * 50 && !skill.unlocked && player.skillPoints >= skill.cost) {
                    skill.unlocked = true;
                    player.skillPoints -= skill.cost;
                }
            });
        } else if (menuTab === 'stats') {
            const statKeys = ['health', 'mana', 'defense', 'magic', 'strength', 'dexterity'];
            statKeys.forEach((key, i) => {
                if (gx > 300 && gx < 400 && gy > 120 + i * 30 && gy < 140 + i * 30 && player.statPoints > 0) {
                    player.allocated[key]++;
                    player.statPoints--;
                    player.updateStats();
                }
            });
        }
    } else if (currentState === 'battle' && battleTurn === 'player') {
        if (battleSub === 'main') {
            if (gx > 100 && gx < 200 && gy > 400 && gy < 440) { // Attack
                basicAttack();
            } else if (gx > 220 && gx < 320 && gy > 400 && gy < 440) { // Magic
                battleSub = 'magic';
            } else if (gx > 340 && gx < 440 && gy > 400 && gy < 440) { // Item
                battleSub = 'items';
            } else if (gx > 460 && gx < 560 && gy > 400 && gy < 440) { // Flee
                currentState = 'game';
            }
            // Click top abilities
            const unlocked = player.skills.filter(s => s.unlocked);
            unlocked.forEach((skill, i) => {
                const x = 20 + i * 100;
                if (gx > x && gx < x + 80 && gy > 20 && gy < 60 && skill.currentCd === 0 && player.mana >= skill.cost) {
                    player.mana -= skill.cost;
                    skill.effect(player, battleEnemy);
                    skill.currentCd = skill.cooldown;
                    checkBattleEnd();
                }
            });
        } else if (battleSub === 'magic') {
            player.skills.filter(s => s.unlocked).forEach((skill, i) => {
                if (gx > 110 && gx < 400 && gy > 140 + i * 30 && gy < 170 + i * 30 && player.mana >= skill.cost && skill.currentCd === 0) {
                    player.mana -= skill.cost;
                    skill.effect(player, battleEnemy);
                    skill.currentCd = skill.cooldown;
                    checkBattleEnd();
                }
            });
            if (gx > 420 && gx < 520 && gy > 340 && gy < 370) {
                battleSub = 'main';
            }
        } else if (battleSub === 'items') {
            player.inventory.filter(item => item.type === 'consumable').forEach((item, i) => {
                if (gx > 110 && gx < 400 && gy > 140 + i * 30 && gy < 170 + i * 30) {
                    item.effect(player);
                    player.inventory = player.inventory.filter(it => it !== item);
                    checkBattleEnd();
                }
            });
            if (gx > 420 && gx < 520 && gy > 340 && gy < 370) {
                battleSub = 'main';
            }
        }
    }
}

function basicAttack() {
    battleEnemy.hp -= player.str;
    checkBattleEnd();
}

function tryEquip(index) {
    const item = player.inventory[index];
    if (!item) return;
    let equipped = false;
    switch (item.type) {
        case 'helmet':
            if (!player.equipment.helmet) {
                player.equipment.helmet = item;
                equipped = true;
            }
            break;
        case 'chestplate':
            if (!player.equipment.chestplate) {
                player.equipment.chestplate = item;
                equipped = true;
            }
            break;
        case 'leggings':
            if (!player.equipment.leggings) {
                player.equipment.leggings = item;
                equipped = true;
            }
            break;
        case 'gloves':
            const freeGlove = player.equipment.gloves.findIndex(g => !g);
            if (freeGlove !== -1) {
                player.equipment.gloves[freeGlove] = item;
                equipped = true;
            }
            break;
        case 'boots':
            const freeBoot = player.equipment.boots.findIndex(b => !b);
            if (freeBoot !== -1) {
                player.equipment.boots[freeBoot] = item;
                equipped = true;
            }
            break;
        case 'arms':
            const freeArm = player.equipment.arms.findIndex(a => !a);
            if (freeArm !== -1) {
                player.equipment.arms[freeArm] = item;
                equipped = true;
            }
            break;
        case 'ring':
            const freeRing = player.equipment.rings.findIndex(r => !r);
            if (freeRing !== -1) {
                player.equipment.rings[freeRing] = item;
                equipped = true;
            }
            break;
        case 'weapon':
            if (item.handed === '2-handed') {
                if (!player.equipment.weapons.left && !player.equipment.weapons.right) {
                    player.equipment.weapons.left = item;
                    player.equipment.weapons.right = {blocked: true};
                    equipped = true;
                }
            } else {
                if (!player.equipment.weapons.left) {
                    player.equipment.weapons.left = item;
                    equipped = true;
                } else if (!player.equipment.weapons.right || !player.equipment.weapons.right.blocked) {
                    player.equipment.weapons.right = item;
                    equipped = true;
                }
            }
            break;
    }
    if (equipped) {
        player.inventory.splice(index, 1);
    }
}