const tileSize = 32;
const map = Array.from({ length: 15 }, () => Array(20).fill(0));
for (let x = 0; x < 20; x++) {
    map[0][x] = 1;
    map[14][x] = 1;
}
for (let y = 0; y < 15; y++) {
    map[y][0] = 1;
    map[y][19] = 1;
}
// Add some inner walls
map[5][5] = 1;
map[5][6] = 1;
map[10][10] = 1;

let enemies = [
    createEnemy('goblin', 8 * tileSize, 8 * tileSize),
    createEnemy('archer', 10 * tileSize, 10 * tileSize),
    createEnemy('mage', 12 * tileSize, 5 * tileSize),
    createEnemy('brute', 6 * tileSize, 10 * tileSize)
];

const dialogue = [
    "You wake up in a strange forest.",
    "This is the world of Fantasia, filled with magic and danger.",
    "Your journey begins now."
];

function drawMap() {
    for (let y = 0; y < 15; y++) {
        for (let x = 0; x < 20; x++) {
            if (map[y][x] === 0) {
                drawGrass(ctx, x * tileSize, y * tileSize);
            } else {
                drawWall(ctx, x * tileSize, y * tileSize);
            }
        }
    }
}

function drawEnemies() {
    enemies.forEach(e => {
        drawEnemy(ctx, e.x, e.y, e.type);
    });
}

function drawPlayer() {
    drawPlayerSprite(ctx, player.x, player.y, player.color);
}

function drawDialogue() {
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    ctx.fillStyle = 'white';
    ctx.font = '20px monospace';
    ctx.fillText(dialogue[dialogueIndex], 50, 240);
}

function drawGameMenu(tab) {
    ctx.fillStyle = '#D2B48C';
    ctx.fillRect(50, 50, 540, 380);
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 2;
    ctx.strokeRect(50, 50, 540, 380);
    ctx.font = '20px monospace';
    ctx.fillStyle = 'black';
    ctx.fillText('Inventory', 60, 80);
    ctx.fillText('Skills', 200, 80);
    ctx.fillText('Stats', 300, 80);
    if (tab === 'inventory') {
        drawInventory();
    } else if (tab === 'skills') {
        drawSkillTree();
    } else if (tab === 'stats') {
        drawStats();
    }
}

function drawWorldUI() {
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.fillRect(0, 0, GAME_WIDTH, 40);
    ctx.fillStyle = 'white';
    ctx.font = '16px monospace';
    ctx.fillText(`Level: ${player.level}`, 10, 25);
    ctx.fillStyle = 'gray';
    ctx.fillRect(100, 10, 200, 20);
    ctx.fillStyle = 'green';
    ctx.fillRect(100, 10, (player.exp / player.maxExp) * 200, 20);
}