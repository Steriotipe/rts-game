export default class Turret {

    constructor(scene, x, y) {

        this.scene = scene;

        this.damage = 15;

        this.range = 250;

        this.lastShot = 0;

        this.sprite = scene.add.circle(
            x,
            y,
            30,
            0x999999
        );

    }

    update(enemies) {

        const now = this.scene.time.now;

        enemies.forEach(enemy => {

            if (enemy.dead) return;

            const dist = Phaser.Math.Distance.Between(
                this.sprite.x,
                this.sprite.y,
                enemy.sprite.x,
                enemy.sprite.y
            );

            if (
                dist < this.range &&
                now - this.lastShot > 800
            ) {

                enemy.hp -= this.damage;

                this.lastShot = now;

                if (enemy.hp <= 0) {
                    enemy.destroy();
                }

            }

        });

    }

}
