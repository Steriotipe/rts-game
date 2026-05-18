export default class ResourceNode {

    constructor(scene, x, y) {

        this.scene = scene;

        this.amount = 1000;

        this.sprite = scene.add.circle(
            x,
            y,
            40,
            0xffd700
        );

        this.text = scene.add.text(
            x - 20,
            y - 10,
            this.amount,
            {
                fontSize: '16px',
                color: '#000'
            }
        );

    }

    harvest(value) {

        this.amount -= value;

        if (this.amount < 0) {
            this.amount = 0;
        }

        this.text.setText(this.amount);

    }

}
