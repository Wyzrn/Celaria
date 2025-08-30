function drawGrass(ctx, x, y, size = 32) {
    ctx.fillStyle = '#228B22';
    ctx.fillRect(x, y, size, size);
    ctx.fillStyle = '#32CD32';
    ctx.fillRect(x + 4, y + 4, 4, 4);
    ctx.fillRect(x + 12, y + 8, 4, 4);
    ctx.fillRect(x + 20, y + 12, 4, 4);
    ctx.fillRect(x + 8, y + 20, 4, 4);
}

function drawWall(ctx, x, y, size = 32) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(x, y, size, size);
    ctx.fillStyle = '#A9A9A9';
    ctx.fillRect(x + 4, y + 4, 8, 8);
    ctx.fillRect(x + 16, y + 16, 8, 8);
    ctx.fillRect(x + 8, y + 24, 4, 4);
}

function drawPlayerSprite(ctx, x, y, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x + 12, y + 4, 8, 8); // head
    ctx.fillRect(x + 8, y + 12, 16, 12); // body
    ctx.fillRect(x + 8, y + 24, 4, 8); // left leg
    ctx.fillRect(x + 20, y + 24, 4, 8); // right leg
}

function drawItem(ctx, item, x, y) {
    ctx.fillStyle = item.color || 'yellow';
    ctx.fillRect(x, y, 32, 32);
    ctx.fillStyle = 'black';
    ctx.font = '12px monospace';
    ctx.fillText(item.name[0], x + 12, y + 20);
}