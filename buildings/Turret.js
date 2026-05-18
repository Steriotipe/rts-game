import Building from './Building.js';
import { BUILDING_CONFIG } from '../core/Constants.js';

export default class Turret extends Building {

    constructor(scene, x, y) {
        const config = BUILDING_CONFIG.turret;
        super(scene, x, y, config);

        this.damage = config.damage;
        this.range = config.range;
        this.fireRate = config.fireRate;
        this.lastShot = 0;

        this.sprite = scene.add.circle(
            x, y,
            config.radius, config.color
        );
    }

    update(enemies) {
        if (this.dead) return;

        const now = this.scene.time.now;
        if (now - this.lastShot < this.fireRate) return;

        let closest = null;
        let closestDist = Infinity;

        for (const enemy of enemies) {
            if (enemy.dead) continue;

            const dist = Phaser.Math.Distance.Between(
                this.sprite.x, this.sprite.y,
                enemy.x, enemy.y
            );

            if (dist < this.range && dist < closestDist) {
                closest = enemy;
                closestDist = dist;
            }
        }

        if (closest) {
            closest.takeDamage(this.damage);
            this.lastShot = now;
        }
    }

}
