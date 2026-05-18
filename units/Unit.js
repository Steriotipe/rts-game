export default class Unit {

    constructor(
        scene,
        x,
        y,
        color = 0x00ff00,
        type = 'soldier'
    ) {

        this.scene = scene;

        this.type = type;

        this.hp = 100;
        this.damage = 10;

        this.selected = false;

        this.target = null;

        this.moveTarget = null;

        // Скорость движения зависит от типа
        if (type === 'worker') {
            this.speed = 2.5; // Рабочие медленнее
        } else {
            this.speed = 4; // Солдаты быстрее
        }

        this.sprite = scene.add.circle(x, y, 16, color);

        this.selectionRing = scene.add.circle(x, y, 22);

        this.selectionRing.setStrokeStyle(2, 0xffff00);

        this.selectionRing.visible = false;

        // HP text
        this.hpText = scene.add.text(
            x - 10,
            y - 40,
            this.hp,
            {
                fontSize: '14px',
                color: '#ffffff'
            }
        );

    }

    update() {

        this.selectionRing.x = this.sprite.x;
        this.selectionRing.y = this.sprite.y;

        this.hpText.x = this.sprite.x - 10;
        this.hpText.y = this.sprite.y - 40;

        this.hpText.setText(this.hp);

        // Движение к целевой точке
        if (this.moveTarget) {

            const dx = this.moveTarget.x - this.sprite.x;
            const dy = this.moveTarget.y - this.sprite.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 10) {
                // Достигли целевой точки
                this.moveTarget = null;
            } else {
                // Движемся к целевой точке
                const angle = Math.atan2(dy, dx);
                this.sprite.x += Math.cos(angle) * this.speed;
                this.sprite.y += Math.sin(angle) * this.speed;
            }

        }

        // Атака
        if (this.target && this.target.dead) {
            this.target = null;
        }

        if (this.target) {

            const dist = Phaser.Math.Distance.Between(
                this.sprite.x,
                this.sprite.y,
                this.target.sprite.x,
                this.target.sprite.y
            );

            if (dist < 80) {

                this.attack(this.target);

            } else {

                // Движемся к врагу
                this.moveTo(
                    this.target.sprite.x,
                    this.target.sprite.y
                );

            }

        }

    }

    attack(target) {

        if (!target.lastHitTime) {
            target.lastHitTime = 0;
        }

        const now = this.scene.time.now;

        if (now - target.lastHitTime > 700) {

            target.hp -= this.damage;

            target.lastHitTime = now;

            if (target.hp <= 0) {
                target.destroy();
            }

        }

    }

    moveTo(x, y) {

        this.moveTarget = { x, y };

    }

    setSelected(value) {

        this.selected = value;

        this.selectionRing.visible = value;

    }

    contains(x, y) {

        return Phaser.Math.Distance.Between(
            x,
            y,
            this.sprite.x,
            this.sprite.y
        ) < 20;

    }

    destroy() {

        this.sprite.destroy();
        this.selectionRing.destroy();
        this.hpText.destroy();

        this.dead = true;

    }

    harvest(resource) {

        if (this.type !== 'worker') return;

        this.target = resource;

    }

}
