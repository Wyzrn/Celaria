const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
ctx.imageSmoothingEnabled = false;

const GAME_WIDTH = 640;
const GAME_HEIGHT = 480;
let scale = 1;

function resize() {
    scale = Math.min(window.innerWidth / GAME_WIDTH, window.innerHeight / GAME_HEIGHT);
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

let currentState = 'menu';
let player = null;
let dialogueIndex = 0;
let showMenu = false;
let menuTab = 'inventory';
let battleEnemies = [];
let battleTurnIndex = 0;
let battleSub = 'main';
let selectedAction = null;
let postBattleRewards = null;
let dragging = null;
let inventoryScroll = 0;
let floatingTexts = [];

canvas.addEventListener('click', (e) => {
    const gx = e.clientX / scale;
    const gy = e.clientY / scale;
    handleClick(gx, gy);
});

canvas.addEventListener('mousedown', (e) => {
    const gx = e.clientX / scale;
    const gy = e.clientY / scale;
    if (showMenu && menuTab === 'skills') {
        player.skills.forEach((skill, i) => {
            if (skill.unlocked && gx > 110 && gx < 400 && gy > 160 + i * 50 && gy < 200 + i * 50) {
                dragging = {type: 'skill', name: skill.name, ox: gx, oy: gy};
            }
        });
    }
});

canvas.addEventListener('mousemove', (e) => {
    if (dragging) {
        dragging.mx = e.clientX / scale;
        dragging.my = e.clientY / scale;
    }
});

canvas.addEventListener('mouseup', (e) => {
    if (dragging && dragging.type === 'skill') {
        const gx = e.clientX / scale;
        const gy = e.clientY / scale;
        for (let h = 0; h < 5; h++) {
            const hx = GAME_WIDTH / 2 - 100 + h * 40;
            const hy = GAME_HEIGHT - 40;
            if (gx > hx && gx < hx + 32 && gy > hy && gy < hy + 32) {
                player.hotbar[h] = dragging.name;
            }
        }
    }
    dragging = null;
});

canvas.addEventListener('wheel', (e) => {
    if (currentState === 'game' && showMenu && menuTab === 'inventory') {
        inventoryScroll += e.deltaY > 0 ? 20 : -20;
        inventoryScroll = Math.max(0, Math.min(inventoryScroll, Math.max(0, player.inventory.length * 20 - 150)));
        e.preventDefault();
    }
});

document.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase();
    if (currentState === 'game') {
        if (showMenu) {
            if (key === 'i' || key === 'k' || key === 'p') showMenu = false;
        } else {
            let dx = 0, dy = 0;
            if (key === 'w') dy = -1;
            if (key === 's') dy = 1;
            if (key === 'a') dx = -1;
            if (key === 'd') dx = 1;
            if (dx || dy) {
                const tx = player.x / 32 + dx;
                const ty = player.y / 32 + dy;
                if (tx >= 0 && tx < 20 && ty >= 0 && ty < 15 && map[ty][tx] === 0) {
                    const enemyThere = enemies.find(e => e.x / 32 === tx && e.y / 32 === ty);
                    if (enemyThere) {
                        battleEnemies = [enemyThere];
                        while (battleEnemies.length < 3 && Math.random() < 0.3) {
                            const newType = ['goblin', 'archer', 'mage', 'brute'][Math.floor(Math.random() * 4)];
                            battleEnemies.push(createEnemy(newType));
                        }
                        currentState = 'battle';
                        battleTurnIndex = 0;
                        battleSub = 'main';
                        floatingTexts = [];
                    } else {
                        player.x = tx * 32;
                        player.y = ty * 32;
                    }
                }
            }
            if (key === 'i') {
                showMenu = true;
                menuTab = 'inventory';
            }
            if (key === 'k') {
                showMenu = true;
                menuTab = 'skills';
            }
            if (key === 'p') {
                showMenu = true;
                menuTab = 'stats';
            }
            if (key >= '1' && key <= '5') {
                const slot = parseInt(key) - 1;
                const skillName = player.hotbar[slot];
                if (skillName && currentState === 'battle' && battleTurnIndex === 0 && battleSub === 'main') {
                    const skill = player.skills.find(s => s.name === skillName);
                    if (skill && skill.unlocked && player.mana >= skill.cost && skill.currentCd === 0) {
                        selectedAction = {fn: (t) => {
                            skill.effect(player, t);
                            player.mana -= skill.cost;
                            skill.currentCd = skill.cooldown;
                            addFloatingText('-' + skill.cost, player.battleX, 180, 'blue');
                        }, vfx: skill.vfx, target: skill.target};
                        if (skill.target === 'self') {
                            selectedAction.fn(player);
                            nextTurn();
                        } else {
                            battleSub = 'target';
                        }
                    }
                }
            }
        }
    }
});

function addFloatingText(text, x, y, color = 'red') {
    floatingTexts.push({text, x, y, dy: 1, timer: 30, color});
}

function updateFloatingTexts() {
    floatingTexts = floatingTexts.filter(ft => ft.timer > 0);
    floatingTexts.forEach(ft => {
        ft.y -= ft.dy;
        ft.timer--;
    });
}

function nextTurn() {
    battleTurnIndex++;
    if (battleTurnIndex > battleEnemies.length) {
        battleTurnIndex = 0;
        player.skills.forEach(s => { if (s.currentCd > 0) s.currentCd--; });
    }
    if (battleTurnIndex > 0) {
        setTimeout(enemyTurn, 1000);
    }
}

function enemyTurn() {
    const enemy = battleEnemies[battleTurnIndex - 1];
    if (enemy.hp > 0) {
        processStatus(enemy);
        let skip = hasSkipStatus(enemy);
        if (skip) {
            addFloatingText('Skipped', enemy.battleX, 200, 'gray');
        } else if (hasConfuse(enemy) ) {
            enemy.hp -= enemy.str / 2;
            addFloatingText('Confused', enemy.battleX, 200, 'purple');
            addFloatingText('-' + (enemy.str / 2), enemy.battleX, 220, 'red');
        } else {
            let damage = enemy.str;
            const resistance = player.defense / 100;
            damage = Math.max(1, damage - damage * resistance);
            if (processDodge(player)) {
                addFloatingText('Dodged', player.battleX, 200, 'green');
            } else {
                player.hp -= damage;
                addFloatingText('-' + damage, player.battleX, 200, 'red');
            }
        }
        if (player.hp <= 0) {
            player.hp = 1;
            currentState = 'game';
            return;
        }
    }
    nextTurn();
}

function checkBattleEnd() {
    if (battleEnemies.every(e => e.hp <= 0)) {
        let xp = 0;
        let items = [];
        battleEnemies.forEach(e => {
            xp += 50; // base, can adjust per type
            if (Math.random() < 0.1) {
                const drop = enemyDrops[e.type][Math.floor(Math.random() * enemyDrops[e.type].length)];
                items.push({...items[drop]});
            }
        });
        postBattleRewards = {xp, items};
        currentState = 'postbattle';
    } else {
        nextTurn();
    }
}

function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.scale(scale, scale);

    if (currentState === 'menu') {
        updateMenu();
        drawMenu();
    } else if (currentState === 'settings') {
        drawSettings();
    } else if (currentState === 'dialogue') {
        drawDialogue();
    } else if (currentState === 'classselect') {
        drawClassSelect();
    } else if (currentState === 'game') {
        drawMap();
        drawEnemies();
        drawPlayer();
        drawHotbar();
        drawWorldUI();
        if (showMenu) drawGameMenu(menuTab);
    } else if (currentState === 'battle') {
        drawBattle();
    } else if (currentState === 'postbattle') {
        drawPostBattle();
    }

    if (dragging) {
        ctx.font = '16px monospace';
        ctx.fillStyle = 'blue';
        ctx.fillText(dragging.name, dragging.mx, dragging.my);
    }

    updateFloatingTexts();
    floatingTexts.forEach(ft => {
        ctx.fillStyle = ft.color;
        ctx.font = '16px monospace';
        ctx.fillText(ft.text, ft.x, ft.y);
    });

    ctx.restore();
    requestAnimationFrame(gameLoop);
}

playBGM();
gameLoop();