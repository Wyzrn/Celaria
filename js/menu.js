const clouds = [
    { x: 100, y: 100, size: 60 },
    { x: 200, y: 150, size: 50 },
    { x: 400, y: 120, size: 70 },
    { x: 500, y: 200, size: 40 }
];

function updateMenu() {
    clouds.forEach(c => {
        c.x += 0.2;
        if (c.x > GAME_WIDTH + c.size) c.x = -c.size;
    });
}

function drawMenu() {
    ctx.fillStyle = '#87CEEB';
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    clouds.forEach(c => {
        drawCloud(ctx, c.x, c.y, c.size);
    });
    ctx.font = '40px monospace';
    ctx.fillStyle = 'navy';
    ctx.shadowColor = 'white';
    ctx.shadowBlur = 5;
    ctx.fillText('Fantasia Adventure', 100, 200);
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#FFD700';
    ctx.fillRect(220, 250, 200, 50);
    ctx.strokeStyle = 'black';
    ctx.strokeRect(220, 250, 200, 50);
    ctx.fillStyle = 'black';
    ctx.font = '24px monospace';
    ctx.fillText('Play', 290, 280);
    ctx.fillStyle = '#FFD700';
    ctx.fillRect(220, 320, 200, 50);
    ctx.strokeRect(220, 320, 200, 50);
    ctx.fillStyle = 'black';
    ctx.fillText('Settings', 260, 350);
}

function drawCloud(ctx, x, y, size) {
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(x, y, size / 2, 0, Math.PI * 2);
    ctx.arc(x + size / 3, y - size / 4, size / 3, 0, Math.PI * 2);
    ctx.arc(x + size / 2, y, size / 3, 0, Math.PI * 2);
    ctx.arc(x + size / 3, y + size / 4, size / 3, 0, Math.PI * 2);
    ctx.fill();
}

function drawSettings() {
    ctx.fillStyle = '#87CEEB';
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    ctx.font = '30px monospace';
    ctx.fillStyle = 'navy';
    ctx.fillText('Settings', 250, 200);
    ctx.fillStyle = '#FFD700';
    ctx.fillRect(250, 250, 140, 40);
    ctx.strokeStyle = 'black';
    ctx.strokeRect(250, 250, 140, 40);
    ctx.fillStyle = 'black';
    ctx.fillText('Back', 280, 275);
}

function drawClassSelect() {
    ctx.fillStyle = '#87CEEB';
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    ctx.font = '30px monospace';
    ctx.fillStyle = 'navy';
    ctx.fillText('Choose Class', 220, 200);
    ctx.fillStyle = '#FFD700';
    ctx.fillRect(100, 250, 140, 40);
    ctx.strokeStyle = 'black';
    ctx.strokeRect(100, 250, 140, 40);
    ctx.fillStyle = 'black';
    ctx.fillText('Warrior', 120, 275);
    ctx.fillStyle = '#FFD700';
    ctx.fillRect(250, 250, 140, 40);
    ctx.strokeRect(250, 250, 140, 40);
    ctx.fillStyle = 'black';
    ctx.fillText('Mage', 280, 275);
    ctx.fillStyle = '#FFD700';
    ctx.fillRect(400, 250, 140, 40);
    ctx.strokeRect(400, 250, 140, 40);
    ctx.fillStyle = 'black';
    ctx.fillText('Rogue', 420, 275);
}