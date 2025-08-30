function createEnemy(type, x = 0, y = 0) {
    let hp, str;
    switch (type) {
        case 'goblin':
            hp = 50;
            str = 5;
            break;
        case 'archer':
            hp = 40;
            str = 4;
            break;
        case 'mage':
            hp = 30;
            str = 3;
            break;
        case 'brute':
            hp = 80;
            str = 8;
            break;
    }
    return {x, y, type, hp, maxHp: hp, str, status: [], battleX: 0};
}

function drawEnemy(ctx, x, y, type) {
    let color = '#556B2F';
    if (type === 'archer') color = '#228B22';
    if (type === 'mage') color = '#006400';
    if (type === 'brute') color = '#8B4513';
    ctx.fillStyle = color;
    ctx.fillRect(x + 12, y + 4, 8, 8); // head
    ctx.fillRect(x + 8, y + 12, 16, 16); // body
    ctx.fillRect(x + 8, y + 28, 4, 4); // left foot
    ctx.fillRect(x + 20, y + 28, 4, 4); // right foot
}