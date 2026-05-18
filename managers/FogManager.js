import { MAP, FOG } from '../core/Constants.js';

export default class FogManager {

    constructor(scene) {
        this.scene = scene;
        this.fog = scene.add.graphics();
    }

    update() {
        const units = this.scene.managers.unit.playerUnits;

        this.fog.clear();
        this.fog.fillStyle(FOG.COLOR, FOG.ALPHA);
        this.fog.fillRect(0, 0, MAP.WIDTH, MAP.HEIGHT);

        for (const unit of units) {
            if (unit.dead) continue;

            this.fog.fillStyle(FOG.COLOR, 0);
            this.fog.fillCircle(unit.x, unit.y, FOG.VISION_RADIUS);
        }
    }

}
