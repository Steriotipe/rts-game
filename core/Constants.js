export const MAP = {
    WIDTH: 2000,
    HEIGHT: 2000,
    COLOR: 0x355e3b,
};

export const CAMERA = {
    SPEED: 720,
};

export const UNIT_TYPES = {
    WORKER: 'worker',
    SOLDIER: 'soldier',
    ENEMY: 'enemy',
};

export const UNIT_CONFIG = {
    worker: {
        speed: 150,
        hp: 100,
        damage: 10,
        attackRange: 80,
        attackCooldown: 700,
        harvestRange: 60,
        harvestCooldown: 1000,
        harvestAmount: 10,
        color: 0x00ffff,
        radius: 16,
        selectionRadius: 22,
    },
    soldier: {
        speed: 240,
        hp: 100,
        damage: 10,
        attackRange: 80,
        attackCooldown: 700,
        color: 0x00ff00,
        radius: 16,
        selectionRadius: 22,
    },
    enemy: {
        speed: 210,
        hp: 100,
        damage: 10,
        attackRange: 80,
        attackCooldown: 700,
        color: 0xff0000,
        radius: 16,
        selectionRadius: 22,
    },
};

export const BUILDING_CONFIG = {
    base: {
        hp: 500,
        width: 120,
        height: 120,
        color: 0x4444ff,
    },
    barracks: {
        hp: 300,
        width: 100,
        height: 100,
        color: 0x8888ff,
        cost: 300,
    },
    turret: {
        hp: 200,
        damage: 15,
        range: 250,
        fireRate: 800,
        radius: 30,
        color: 0x999999,
        cost: 200,
    },
};

export const RESOURCE = {
    INITIAL_AMOUNT: 1000,
    COLOR: 0xffd700,
    RADIUS: 40,
};

export const ECONOMY = {
    STARTING_GOLD: 500,
    UNIT_COST: 100,
};

export const WAVE = {
    INTERVAL: 5000,
    BASE_COUNT: 2,
    HP_SCALING: 20,
    DAMAGE_SCALING: 2,
};

export const FORMATION = {
    COLUMNS: 3,
    SPACING: 40,
};

export const MINIMAP = {
    X: 20,
    Y: 500,
    WIDTH: 200,
    HEIGHT: 200,
    SCALE: 0.1,
    DOT_RADIUS: 3,
    BG_COLOR: 0x111111,
    PLAYER_COLOR: 0x00ff00,
    ENEMY_COLOR: 0xff0000,
};

export const FOG = {
    COLOR: 0x000000,
    ALPHA: 0.7,
    VISION_RADIUS: 150,
};
