const classSkills = {
    warrior: [
        { name: 'Heavy Slash', unlockLevel: 2, cost: 10, desc: '10 base damage', effect: (p, t) => { let dmg = 10 + p.str; t.hp -= dmg; addFloatingText('-' + dmg, t.battleX, 200); }, cooldown: 2, vfx: 'slash', target: 'enemy' },
        { name: 'Thrust', unlockLevel: 5, cost: 15, desc: '10 damage, bleed for 2 turns', effect: (p, t) => { let dmg = 10 + p.str; t.hp -= dmg; addFloatingText('-' + dmg, t.battleX, 200); applyStatus(t, 'bleed', 2, 3); }, cooldown: 3, vfx: 'thrust', target: 'enemy' },
        { name: 'Spin Slash', unlockLevel: 8, cost: 20, desc: '15 base damage', effect: (p, t) => { let dmg = 15 + p.str; t.hp -= dmg; addFloatingText('-' + dmg, t.battleX, 200); }, cooldown: 4, vfx: 'spin', target: 'enemy' },
        { name: 'Shout', unlockLevel: 10, cost: 10, desc: '+10% damage for 3 turns', effect: (p, t) => { applyStatus(p, 'shout', 3, 0.1); }, cooldown: 5, vfx: 'shout', target: 'self' },
        { name: 'Jump Attack', unlockLevel: 15, cost: 25, desc: '25 base damage', effect: (p, t) => { let dmg = 25 + p.str; t.hp -= dmg; addFloatingText('-' + dmg, t.battleX, 200); }, cooldown: 6, vfx: 'jump', target: 'enemy' }
    ],
    mage: [
        { name: 'Fireball', unlockLevel: 1, cost: 10, desc: '5 damage + burn for 2 turns', effect: (p, t) => { let dmg = 5 + p.int; t.hp -= dmg; addFloatingText('-' + dmg, t.battleX, 200); applyStatus(t, 'burn', 2, 2); }, cooldown: 2, vfx: 'fireball', target: 'enemy' },
        { name: 'Magic Missile', unlockLevel: 2, cost: 15, desc: '3 missiles, 2 damage each', effect: (p, t) => { for (let i = 0; i < 3; i++) { let dmg = 2 + p.int / 5; t.hp -= dmg; addFloatingText('-' + dmg, t.battleX, 200 + i * 20); } }, cooldown: 3, vfx: 'missile', target: 'enemy' },
        { name: 'Shock', unlockLevel: 5, cost: 20, desc: '10 damage, 25% paralyze for 2 turns', effect: (p, t) => { let dmg = 10 + p.int; t.hp -= dmg; addFloatingText('-' + dmg, t.battleX, 200); if (Math.random() < 0.25) applyStatus(t, 'paralyze', 2); }, cooldown: 4, vfx: 'shock', target: 'enemy' },
        { name: 'Rock Throw', unlockLevel: 8, cost: 25, desc: '5 rocks, 3 damage each, 10% bleed', effect: (p, t) => { for (let i = 0; i < 5; i++) { let dmg = 3 + p.int / 5; t.hp -= dmg; addFloatingText('-' + dmg, t.battleX, 200 + i * 20); if (Math.random() < 0.1) applyStatus(t, 'bleed', 2, 3); } }, cooldown: 5, vfx: 'rock', target: 'enemy' },
        { name: 'Water Prison', unlockLevel: 10, cost: 30, desc: '60% trap for 2 turns, extend chance', effect: (p, t) => { if (Math.random() < 0.6) applyStatus(t, 'trapped', 2); }, cooldown: 6, vfx: 'water', target: 'enemy' },
        { name: 'Magic Rain', unlockLevel: 15, cost: 35, desc: '25 damage', effect: (p, t) => { let dmg = 25 + p.int; t.hp -= dmg; addFloatingText('-' + dmg, t.battleX, 200); }, cooldown: 7, vfx: 'rain', target: 'enemy' }
    ],
    rogue: [
        { name: 'Backstab', unlockLevel: 2, cost: 10, desc: '5 damage, 50% crit x2', effect: (p, t) => { let dmg = 5 + p.dex; if (Math.random() < 0.5) dmg *= 2; t.hp -= dmg; addFloatingText('-' + dmg, t.battleX, 200); }, cooldown: 2, vfx: 'backstab', target: 'enemy' },
        { name: 'Evade', unlockLevel: 5, cost: 15, desc: 'Dodge next, then 30% decreasing', effect: (p, t) => { applyStatus(p, 'evade', 0, {guaranteed: true, chance: 0.3}); }, cooldown: 5, vfx: 'evade', target: 'self' },
        { name: 'Rapid Slash', unlockLevel: 8, cost: 20, desc: '12 damage, 80% bleed 2 turns', effect: (p, t) => { let dmg = 12 + p.dex; t.hp -= dmg; addFloatingText('-' + dmg, t.battleX, 200); if (Math.random() < 0.8) applyStatus(t, 'bleed', 2, 3); }, cooldown: 4, vfx: 'rapid', target: 'enemy' },
        { name: 'Foul Mouth', unlockLevel: 10, cost: 10, desc: '60% confuse enemy', effect: (p, t) => { if (Math.random() < 0.6) applyStatus(t, 'confuse', 1); }, cooldown: 6, vfx: 'foul', target: 'enemy' },
        { name: 'Impale', unlockLevel: 15, cost: 25, desc: '25 damage, 50% crit or bleed', effect: (p, t) => { let dmg = 25 + p.dex; if (Math.random() < 0.5) dmg *= 1.5; t.hp -= dmg; addFloatingText('-' + dmg, t.battleX, 200); if (Math.random() < 0.5) applyStatus(t, 'bleed', 2, 5); }, cooldown: 7, vfx: 'impale', target: 'enemy' }
    ]
};