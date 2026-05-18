import { RESOURCE } from '../core/Constants.js';

export default class ResourceNode {

    constructor(scene, x, y) {
        this.scene = scene;
        this.amount = RESOURCE.INITIAL_AMOUNT;

        this.sprite = scene.add.circle(
            x, y,
            RESOURCE.RADIUS, RESOURCE.COLOR
        );

        this.text = scene.add.text(x - 20, y - 10, this.amount, {
            fontSize: '16px',
            color: '#000',
        });
    }

    harvest(value) {
        this.amount = Math.max(0, this.amount - value);
        this.text.setText(this.amount);
    }

}
