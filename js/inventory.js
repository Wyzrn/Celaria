const slotPositions = {
    helmet: {x: 100, y: 100},
    chestplate: {x: 100, y: 140},
    leggings: {x: 100, y: 180},
    gloves0: {x: 60, y: 140},
    gloves1: {x: 140, y: 140},
    boots0: {x: 80, y: 220},
    boots1: {x: 120, y: 220},
    arms0: {x: 60, y: 120},
    arms1: {x: 140, y: 120},
    rings0: {x: 200, y: 140},
    rings1: {x: 200, y: 170},
    rings2: {x: 200, y: 200},
    weaponsLeft: {x: 240, y: 140},
    weaponsRight: {x: 240, y: 180}
};

function drawInventory() {
    ctx.fillStyle = 'black';
    ctx.font = '16px monospace';
    ctx.fillText('Equipment', 60, 110);
    drawPlayerSprite(ctx, 350, 120, player.color);
    // Draw slots
    Object.keys(slotPositions).forEach(key => {
        const pos = slotPositions[key];
        ctx.fillStyle = '#A9A9A9';
        ctx.fillRect(pos.x, pos.y, 32, 32);
        ctx.strokeStyle = 'black';
        ctx.strokeRect(pos.x, pos.y, 32, 32);
        let item;
        if (key.startsWith('gloves')) item = player.equipment.gloves[parseInt(key.slice(-1))];
        else if (key.startsWith('boots')) item = player.equipment.boots[parseInt(key.slice(-1))];
        else if (key.startsWith('arms')) item = player.equipment.arms[parseInt(key.slice(-1))];
        else if (key.startsWith('rings')) item = player.equipment.rings[parseInt(key.slice(-1))];
        else if (key === 'weaponsLeft') item = player.equipment.weapons.left;
        else if (key === 'weaponsRight') item = player.equipment.weapons.right;
        else item = player.equipment[key];
        if (item && !item.blocked) {
            drawItem(ctx, item, pos.x, pos.y);
        } else if (item && item.blocked) {
            ctx.fillStyle = 'rgba(0,0,0,0.5)';
            ctx.fillRect(pos.x, pos.y, 32, 32);
        }
    });
    // Border
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(50, 250);
    ctx.lineTo(590, 250);
    ctx.stroke();
    // Inventory box
    ctx.fillStyle = 'black';
    ctx.fillText('Inventory', 60, 270);
    ctx.strokeRect(50, 280, 540, 150);
    ctx.save();
    ctx.beginPath();
    ctx.rect(50, 280, 540, 150);
    ctx.clip();
    player.inventory.forEach((item, i) => {
        const y = 300 + i * 20 - inventoryScroll;
        if (y >= 280 && y <= 430) {
            ctx.fillStyle = 'black';
            ctx.fillText(item.name, 60, y);
        }
    });
    ctx.restore();
}