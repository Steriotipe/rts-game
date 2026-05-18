import Enemy from '../units/Enemy.js';
import { WAVE } from '../core/Constants.js';

export default class WaveManager {

    constructor(scene) {
        this.scene = scene;
        this.wave = 1;

        scene.time.addEvent({
            delay: WAVE.INTERVAL,
            loop: true,
            callback: () => this.spawnWave(),
        });
    }

    spawnWave() {
        const count = WAVE.BASE_COUNT + this.wave;
        const { unit, building } = this.scene.managers;

        for (let i = 0; i < count; i++) {
            const enemy = new Enemy(
                this.scene,
                1500 + Math.random() * 120,
                1500 + Math.random() * 120
            );

            enemy.hp += this.wave * WAVE.HP_SCALING;
            enemy.maxHp = enemy.hp;
            enemy.damage += this.wave * WAVE.DAMAGE_SCALING;

            enemy.commandMove(
                building.playerBase.x,
                building.playerBase.y
            );

            unit.addEnemy(enemy);
        }

        this.wave++;
    }

}
