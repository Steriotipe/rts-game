import { MAP, CAMERA, MINIMAP } from '../core/Constants.js';

export default class CameraManager {

    constructor(scene) {
        this.scene = scene;

        this.keys = scene.input.keyboard.addKeys({
            up: 'W',
            down: 'S',
            left: 'A',
            right: 'D',
        });

        scene.cameras.main.setBounds(0, 0, MAP.WIDTH, MAP.HEIGHT);

        this.minimap = scene.add.graphics();
        this.minimap.setScrollFactor(0);
        this.minimap.setDepth(1000);
    }

    update(delta) {
        const speed = CAMERA.SPEED * delta / 1000;
        const cam = this.scene.cameras.main;

        if (this.keys.left.isDown) cam.scrollX -= speed;
        if (this.keys.right.isDown) cam.scrollX += speed;
        if (this.keys.up.isDown) cam.scrollY -= speed;
        if (this.keys.down.isDown) cam.scrollY += speed;
    }

    drawMinimap() {
        const { unit } = this.scene.managers;

        this.minimap.clear();

        this.minimap.fillStyle(MINIMAP.BG_COLOR);
        this.minimap.fillRect(
            MINIMAP.X, MINIMAP.Y,
            MINIMAP.WIDTH, MINIMAP.HEIGHT
        );

        this.minimap.fillStyle(MINIMAP.PLAYER_COLOR);

        for (const u of unit.playerUnits) {
            if (u.dead) continue;

            this.minimap.fillCircle(
                MINIMAP.X + u.x * MINIMAP.SCALE,
                MINIMAP.Y + u.y * MINIMAP.SCALE,
                MINIMAP.DOT_RADIUS
            );
        }

        this.minimap.fillStyle(MINIMAP.ENEMY_COLOR);

        for (const e of unit.enemies) {
            if (e.dead) continue;

            this.minimap.fillCircle(
                MINIMAP.X + e.x * MINIMAP.SCALE,
                MINIMAP.Y + e.y * MINIMAP.SCALE,
                MINIMAP.DOT_RADIUS
            );
        }
    }

}
