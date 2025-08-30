let animPhase = null;
let animFrame = 0;
let animMax = 10;
let animTarget = null;
let animVfx = null;

function updateAnim() {
    if (animPhase) {
        animFrame++;
        if (animFrame >= animMax) {
            if (animPhase === 'move_to') {
                animPhase = 'attack_vfx';
                animFrame = 0;
                animMax = 5;
            } else if (animPhase === 'attack_vfx') {
                animPhase = 'move_back';
                animFrame = 0;
                animMax = 10;
            } else if (animPhase === 'move_back') {
                animPhase = null;
            }
            // for projectile, at end, hit
        }
    }
}

function drawBattle() {
    updateAnim();
    ctx.fillStyle = '#F4A460';
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    let playerX = 100;
    if (animPhase === 'move_to' || animPhase === 'attack_vfx') {
        playerX += (animTarget.battleX - 50 - playerX) * (animFrame / animMax);
    } else if (animPhase === 'move_back') {
        playerX += (100 - (animTarget.battleX - 50)) * (animFrame / animMax);
    }
    drawPlayerSprite(ctx, playerX, 200, player.color);
    battleEnemies.forEach((e, i) => {
        e.battleX = 400 + i * 80;
        drawEnemy(ctx, e.battleX, 200, e.type);
        // HP bars
        ctx.fillStyle = 'red';
        ctx.fillRect(e.battleX - 20, 160, 40, 10);
        ctx.fillStyle = 'green';
        ctx.fillRect(e.battleX - 20, 160, (e.hp / e.maxHp) * 40, 10);
        ctx.fillStyle = 'black';
        ctx.font = '10px monospace';
        ctx.fillText(`${e.hp}/${e.maxHp}`, e.battleX - 20, 170);
    });
    // Player HP
    ctx.fillStyle = 'red';
    ctx.fillRect(80, 160, 120, 20);
    ctx.fillStyle = 'green';
    ctx.fillRect(80, 160, (player.hp / player.maxHp) * 120, 20);
    ctx.fillStyle = 'black';
    ctx.font = '12px monospace';
    ctx.fillText(`HP: ${player.hp}/${player.maxHp}`, 85, 175);
    // Abilities at top
    const unlocked = player.skills.filter(s => s.unlocked);
    unlocked.forEach((skill, i) => {
        const x = 20 + i * 100;
        ctx.fillStyle = '#FFD700';
        ctx.fillRect(x, 20, 80, 40);
        ctx.strokeStyle = 'black';
        ctx.strokeRect(x, 20, 80, 40);
        ctx.fillStyle = 'black';
        ctx.font = '12px monospace';
        ctx.fillText(skill.name, x + 5, 40);
        if (skill.currentCd > 0) {
            ctx.fillStyle = 'rgba(0,0,0,0.5)';
            const h = (skill.currentCd / skill.cooldown) * 40;
            ctx.fillRect(x, 20 + (40 - h), 80, h);
            ctx.fillStyle = 'white';
            ctx.fillText(skill.currentCd, x + 35, 45);
        }
    });
    if (battleTurnIndex === 0 && battleSub === 'main') {
        ctx.fillStyle = '#FFD700';
        ctx.fillRect(100, 400, 100, 40);
        ctx.strokeRect(100, 400, 100, 40);
        ctx.fillStyle = 'black';
        ctx.font = '16px monospace';
        ctx.fillText('Attack', 110, 425);
        ctx.fillStyle = '#FFD700';
        ctx.fillRect(220, 400, 100, 40);
        ctx.strokeRect(220, 400, 100, 40);
        ctx.fillStyle = 'black';
        ctx.fillText('Magic', 235, 425);
        ctx.fillStyle = '#FFD700';
        ctx.fillRect(340, 400, 100, 40);
        ctx.strokeRect(340, 400, 100, 40);
        ctx.fillStyle = 'black';
        ctx.fillText('Item', 360, 425);
        ctx.fillStyle = '#FFD700';
        ctx.fillRect(460, 400, 100, 40);
        ctx.strokeRect(460, 400, 100, 40);
        ctx.fillStyle = 'black';
        ctx.fillText('Flee', 485, 425);
    } else if (battleSub === 'magic') {
        ctx.fillStyle = '#D2B48C';
        ctx.fillRect(100, 100, 440, 280);
        ctx.strokeRect(100, 100, 440, 280);
        ctx.fillStyle = 'black';
        ctx.font = '16px monospace';
        ctx.fillText('Magic Skills', 110, 130);
        player.skills.filter(s => s.unlocked).forEach((skill, i) => {
            ctx.fillText(skill.name, 110, 160 + i * 30);
        });
        ctx.fillStyle = '#FFD700';
        ctx.fillRect(420, 340, 100, 30);
        ctx.strokeRect(420, 340, 100, 30);
        ctx.fillStyle = 'black';
        ctx.fillText('Back', 440, 360);
    } else if (battleSub === 'items') {
        ctx.fillStyle = '#D2B48C';
        ctx.fillRect(100, 100, 440, 280);
        ctx.strokeRect(100, 100, 440, 280);
        ctx.fillStyle = 'black';
        ctx.font = '16px monospace';
        ctx.fillText('Items', 110, 130);
        player.inventory.filter(item => item.type === 'consumable').forEach((item, i) => {
            ctx.fillText(item.name, 110, 160 + i * 30);
        });
        ctx.fillStyle = '#FFD700';
        ctx.fillRect(420, 340, 100, 30);
        ctx.strokeRect(420, 340, 100, 30);
        ctx.fillStyle = 'black';
        ctx.fillText('Back', 440, 360);
    } else if (battleSub === 'target') {
        ctx.fillStyle = 'white';
        ctx.fillText('Select target', 250, 100);
    }
    // Draw VFX
    if (animPhase === 'attack_vfx') {
        drawVfx(ctx, animVfx, playerX, 200, animTarget.battleX, 200, animFrame / animMax);
    }
}

function drawPostBattle() {
    ctx.fillStyle = '#D2B48C';
    ctx.fillRect(100, 100, 440, 280);
    ctx.strokeRect(100, 100, 440, 280);
    ctx.fillStyle = 'black';
    ctx.font = '20px monospace';
    ctx.fillText('Victory!', 250, 130);
    ctx.font = '16px monospace';
    ctx.fillText('XP Gained: ' + postBattleRewards.xp, 110, 160);
    ctx.fillText('Items:', 110, 190);
    postBattleRewards.items.forEach((item, i) => {
        ctx.fillText(item.name, 110, 220 + i * 30);
    });
    ctx.fillStyle = '#FFD700';
    ctx.fillRect(250, 340, 140, 40);
    ctx.strokeRect(250, 340, 140, 40);
    ctx.fillStyle = 'black';
    ctx.fillText('Continue', 270, 365);
}

function drawVfx(ctx, type, sx, sy, tx, ty, progress) {
    ctx.strokeStyle = 'red';
    ctx.lineWidth = 2;
    if (type === 'slash') {
        ctx.beginPath();
        ctx.moveTo(sx + 16, sy + 16);
        ctx.lineTo(tx + 16, ty + 16);
        ctx.stroke();
    } else if (type === 'fireball') {
        const px = sx + (tx - sx) * progress;
        const py = sy + (ty - sy) * progress;
        ctx.fillStyle = 'orange';
        ctx.beginPath();
        ctx.arc(px + 16, py + 16, 10, 0, Math.PI * 2);
        ctx.fill();
    } // add more for other types, simple lines or circles
}

function applyStatus(entity, type, turns, damage = 0) {
    let data = {damage};
    if (type === 'trapped') data.trappedTurns = 0;
    if (type === 'evade') {
        entity.evadeGuaranteed = true;
        entity.evadeChance = 0.3;
        return; // special
    } if (type === 'shout') data.bonus = 0.1;
    entity.status.push({type, turns, data});
}

function processStatus(entity) {
    entity.status = entity.status.filter(s => s.turns > 0);
    entity.status.forEach(s => {
        if (['burn', 'bleed'].includes(s.type)) {
            entity.hp -= s.data.damage;
            addFloatingText('-' + s.data.damage + ' ' + s.type, entity.battleX, 180, 'orange');
        } else if (s.type === 'trapped') {
            s.data.trappedTurns++;
            if (s.data.trappedTurns >= 3) {
                entity.hp -= 5;
                addFloatingText('-5 drown', entity.battleX, 180, 'blue');
            }
            s.turns--;
            if (s.turns === 0) {
                if (Math.random() < 0.5) s.turns = 1;
            }
        } else if (s.type === 'shout') {
            s.turns--;
        }
        // other
    });
}

function hasSkipStatus(entity) {
    return entity.status.some(s => ['paralyze', 'stun', 'frozen', 'trapped'].includes(s.type));
}

function hasConfuse(entity) {
    return entity.status.some(s => s.type === 'confuse');
}

function processDodge(player) {
    if (player.evadeGuaranteed) {
        player.evadeGuaranteed = false;
        return true;
    } else if (Math.random() < player.evadeChance) {
        player.evadeChance -= 0.1;
        if (player.evadeChance <= 0) {
            player.evadeChance = 0;
        }
        return true;
    }
    return false;
}

function basicAttackFn(p, t) {
    let dmg = p.str;
    if (p.status.some(s => s.type === 'shout')) dmg *= 1.1;
    t.hp -= dmg;
    addFloatingText('-' + dmg, t.battleX, 200);
}

function drawHotbar() {
    const startX = GAME_WIDTH / 2 - 100;
    for (let i = 0; i < 5; i++) {
        ctx.fillStyle = '#A9A9A9';
        ctx.fillRect(startX + i * 40, GAME_HEIGHT - 40, 32, 32);
        ctx.strokeStyle = 'black';
        ctx.strokeRect(startX + i * 40, GAME_HEIGHT - 40, 32, 32);
        if (player.hotbar[i]) {
            ctx.fillStyle = 'black';
            ctx.font = '10px monospace';
            ctx.fillText(player.hotbar[i].slice(0,3), startX + i * 40 + 5, GAME_HEIGHT - 15);
        }
    }
}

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
            player.inventory.forEach((item, i) => {
                const y = 300 + i * 20 - inventoryScroll;
                if (gx > 60 && gx < 300 && gy > y - 20 && gy < y && y >= 280 && y <= 430) {
                    tryEquip(i);
                }
            });
            Object.keys(slotPositions).forEach(key => {
                const pos = slotPositions[key];
                if (gx > pos.x && gx < pos.x + 32 && gy > pos.y && gy < pos.y + 32) {
                    tryUnequip(key);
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
    } else if (currentState === 'battle' && battleTurnIndex === 0) {
        if (battleSub === 'main') {
            if (gx > 100 && gx < 200 && gy > 400 && gy < 440) { // Attack
                selectedAction = {fn: (t) => { basicAttackFn(player, t); }, vfx: player.classType === 'mage' ? 'bolt' : 'slash', target: 'enemy'};
                battleSub = 'target';
            } else if (gx > 220 && gx < 320 && gy > 400 && gy < 440) { // Magic
                battleSub = 'magic';
            } else if (gx > 340 && gx < 440 && gy > 400 && gy < 440) { // Item
                battleSub = 'items';
            } else if (gx > 460 && gx < 560 && gy > 400 && gy < 440) { // Flee
                currentState = 'game';
            }
            // Top abilities
            const unlocked = player.skills.filter(s => s.unlocked);
            unlocked.forEach((skill, i) => {
                const x = 20 + i * 100;
                if (gx > x && gx < x + 80 && gy > 20 && gy < 60 && skill.currentCd === 0 && player.mana >= skill.cost) {
                    selectedAction = {fn: (t) => {
                        skill.effect(player, t);
                        player.mana -= skill.cost;
                        skill.currentCd = skill.cooldown;
                        addFloatingText('-' + skill.cost, player.battleX, 180, 'blue');
                    }, vfx: skill.vfx, target: skill.target};
                    if (skill.target === 'self') {
                        selectedAction.fn(player);
                        checkBattleEnd();
                    } else {
                        battleSub = 'target';
                    }
                }
            });
        } else if (battleSub === 'magic') {
            player.skills.filter(s => s.unlocked).forEach((skill, i) => {
                if (gx > 110 && gx < 400 && gy > 130 + i * 30 && gy < 160 + i * 30 && player.mana >= skill.cost && skill.currentCd === 0) {
                    selectedAction = {fn: (t) => {
                        skill.effect(player, t);
                        player.mana -= skill.cost;
                        skill.currentCd = skill.cooldown;
                        addFloatingText('-' + skill.cost, player.battleX, 180, 'blue');
                    }, vfx: skill.vfx, target: skill.target};
                    if (skill.target === 'self') {
                        selectedAction.fn(player);
                        checkBattleEnd();
                    } else {
                        battleSub = 'target';
                    }
                }
            });
            if (gx > 420 && gx < 520 && gy > 340 && gy < 370) {
                battleSub = 'main';
            }
        } else if (battleSub === 'items') {
            player.inventory.filter(item => item.type === 'consumable').forEach((item, i) => {
                if (gx > 110 && gx < 400 && gy > 130 + i * 30 && gy < 160 + i * 30) {
                    item.effect(player);
                    player.inventory = player.inventory.filter(it => it !== item);
                    checkBattleEnd();
                }
            });
            if (gx > 420 && gx < 520 && gy > 340 && gy < 370) {
                battleSub = 'main';
            }
        } else if (battleSub === 'target') {
            battleEnemies.forEach(e => {
                if (gx > e.battleX && gx < e.battleX + 32 && gy > 200 && gy < 232 && e.hp > 0) {
                    if (player.classType !== 'mage' && selectedAction.vfx === 'slash') {
                        animPhase = 'move_to';
                        animFrame = 0;
                        animMax = 10;
                        animTarget = e;
                        animVfx = selectedAction.vfx;
                    }
                    selectedAction.fn(e);
                    battleSub = 'main';
                    checkBattleEnd();
                }
            });
        }
    } else if (currentState === 'postbattle') {
        if (gx > 250 && gx < 390 && gy > 340 && gy < 380) {
            player.exp += postBattleRewards.xp;
            while (player.exp >= player.maxExp) {
                player.exp -= player.maxExp;
                player.levelUp();
            }
            postBattleRewards.items.forEach(item => player.inventory.push(item));
            currentState = 'game';
        }
    }
}