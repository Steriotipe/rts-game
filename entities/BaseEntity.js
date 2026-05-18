export default class BaseEntity {

    constructor(scene) {
        this.scene = scene;
        this.sprite = null;
        this.dead = false;
    }

    get x() { return this.sprite.x; }
    get y() { return this.sprite.y; }

    set x(val) { this.sprite.x = val; }
    set y(val) { this.sprite.y = val; }

    contains(px, py) {
        return Phaser.Math.Distance.Between(px, py, this.x, this.y) < 20;
    }

    destroy() {
        if (this.dead) return;
        this.dead = true;
        if (this.sprite) this.sprite.destroy();
    }

}
