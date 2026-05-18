export default class Building {

    constructor(scene, x, y, config) {
        this.scene = scene;
        this.hp = config.hp;
        this.maxHp = config.hp;
        this.dead = false;
    }

    get x() { return this.sprite.x; }
    get y() { return this.sprite.y; }

    takeDamage(amount) {
        this.hp -= amount;

        if (this.hp <= 0) {
            this.hp = 0;
            this.destroy();
        }
    }

    destroy() {
        if (this.dead) return;
        this.dead = true;
        if (this.sprite) this.sprite.destroy();
    }

}
