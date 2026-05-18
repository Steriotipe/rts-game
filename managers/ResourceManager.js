export default class ResourceManager {

    constructor(scene) {
        this.scene = scene;
        this.nodes = [];
    }

    addNode(node) {
        this.nodes.push(node);
    }

    findAt(x, y) {
        return this.nodes.find(r =>
            Phaser.Math.Distance.Between(
                x, y, r.sprite.x, r.sprite.y
            ) < 50
        ) || null;
    }

    collectResource(amount) {
        this.scene.ui.addGold(amount);
    }

}
