import Base from '../buildings/Base.js';
import Barracks from '../buildings/Barracks.js';
import Turret from '../buildings/Turret.js';
import Unit from '../units/Unit.js';
import { BUILDING_CONFIG, ECONOMY, UNIT_CONFIG } from '../core/Constants.js';

export default class BuildingManager {

    constructor(scene) {
        this.scene = scene;
        this.playerBase = null;
        this.enemyBase = null;
        this.barracks = [];
        this.turrets = [];
    }

    createPlayerBase(x, y) {
        this.playerBase = new Base(this.scene, x, y);
    }

    createEnemyBase(x, y) {
        this.enemyBase = new Base(this.scene, x, y, 0xaa0000);
    }

    buildBarracks() {
        if (!this.scene.ui.spendGold(BUILDING_CONFIG.barracks.cost)) return;

        const base = this.playerBase;
        const barracks = new Barracks(
            this.scene,
            base.x + 250,
            base.y
        );

        this.barracks.push(barracks);
    }

    buildTurret() {
        if (!this.scene.ui.spendGold(BUILDING_CONFIG.turret.cost)) return;

        const base = this.playerBase;
        const turret = new Turret(
            this.scene,
            base.x + 150,
            base.y + 150
        );

        this.turrets.push(turret);
    }

    spawnUnitFromBarracks() {
        if (this.barracks.length <= 0) return;
        if (!this.scene.ui.spendGold(ECONOMY.UNIT_COST)) return;

        const barracks = this.barracks[0];
        const unit = new Unit(
            this.scene,
            barracks.x + 80,
            barracks.y,
            { ...UNIT_CONFIG.soldier, type: 'soldier' }
        );

        this.scene.managers.unit.addUnit(unit);
    }

    update() {
        const enemies = this.scene.managers.unit.enemies;

        for (const turret of this.turrets) {
            turret.update(enemies);
        }
    }

}
