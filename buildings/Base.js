export default class Base {

    constructor(scene, x, y, color = 0x4444ff) {

        this.scene = scene;

        this.hp = 500;

        this.sprite = scene.add.rectangle(
            x,
            y,
            120,
            120,
            color
        );

    }

}
