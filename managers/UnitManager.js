import { FORMATION } from '../core/Constants.js';

export default class UnitManager {

    constructor(scene) {
        this.scene = scene;
        this.playerUnits = [];
        this.enemies = [];
        this.selected = [];
    }

    addUnit(unit) {
        this.playerUnits.push(unit);
    }

    addEnemy(enemy) {
        this.enemies.push(enemy);
    }

    update(delta) {
        for (let i = 0; i < this.playerUnits.length; i++) {
            if (!this.playerUnits[i].dead) {
                this.playerUnits[i].update(delta);
            }
        }

        for (let i = 0; i < this.enemies.length; i++) {
            if (!this.enemies[i].dead) {
                this.enemies[i].update(delta);
            }
        }

        this.playerUnits = this.playerUnits.filter(u => !u.dead);
        this.enemies = this.enemies.filter(e => !e.dead);
    }

    selectAt(worldX, worldY) {
        this.selected = [];

        for (const unit of this.playerUnits) {
            unit.setSelected(false);

            if (!unit.dead && unit.contains(worldX, worldY)) {
                unit.setSelected(true);
                this.selected.push(unit);
            }
        }
    }

    moveSelectedTo(worldX, worldY) {
        for (let i = 0; i < this.selected.length; i++) {
            const unit = this.selected[i];
            if (unit.dead) continue;

            const col = i % FORMATION.COLUMNS;
            const row = Math.floor(i / FORMATION.COLUMNS);

            unit.commandMove(
                worldX + col * FORMATION.SPACING,
                worldY + row * FORMATION.SPACING
            );
        }
    }

    attackWithSelected(target) {
        for (const unit of this.selected) {
            if (!unit.dead) {
                unit.commandAttack(target);
            }
        }
    }

    harvestWithSelected(resource) {
        for (const unit of this.selected) {
            if (!unit.dead && unit.type === 'worker') {
                unit.commandHarvest(resource);
            }
        }
    }

    findEnemyAt(x, y) {
        return this.enemies.find(e => !e.dead && e.contains(x, y)) || null;
    }

    getAlivePlayerUnits() {
        return this.playerUnits.filter(u => !u.dead);
    }

    getAliveEnemies() {
        return this.enemies.filter(e => !e.dead);
    }

}
