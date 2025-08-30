function drawSkillTree() {
    ctx.fillStyle = 'black';
    ctx.font = '16px monospace';
    ctx.fillText('Skill Tree', 60, 110);
    player.skills.forEach((skill, i) => {
        ctx.fillStyle = skill.unlocked ? 'green' : 'gray';
        ctx.fillText(skill.name + ' (Level ' + skill.unlockLevel + ')', 60, 140 + i * 50);
        ctx.fillText(skill.desc, 60, 160 + i * 50);
    });
}

function drawStats() {
    ctx.fillStyle = 'black';
    ctx.font = '16px monospace';
    ctx.fillText('Stats (Points: ' + player.statPoints + ')', 60, 110);
    const statList = [
        {name: 'Health', alloc: player.allocated.health, inc: '+5 max HP'},
        {name: 'Mana', alloc: player.allocated.mana, inc: '+5 max Mana'},
        {name: 'Defense', alloc: player.allocated.defense, inc: '+2% resistance'},
        {name: 'Magic Power', alloc: player.allocated.magic, inc: '+1 int'},
        {name: 'Strength', alloc: player.allocated.strength, inc: '+1 str'},
        {name: 'Dexterity', alloc: player.allocated.dexterity, inc: '+1 dex'}
    ];
    statList.forEach((stat, i) => {
        ctx.fillText(`${stat.name}: ${stat.alloc} ${stat.inc}`, 60, 140 + i * 30);
    });
}