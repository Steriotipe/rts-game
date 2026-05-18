export default class Barracks {

    constructor(scene, x, y) {

        this.scene = scene;

        this.hp = 300;

        this.sprite = scene.add.rectangle(
            x,
            y,
            100,
            100,
            0x8888ff
        );

        this.label = scene.add.text(
            x - 30,
            y - 10,
            'BARRACKS',
            {
                fontSize: '14px',
                color: '#fff'
            }
        );

    }

}
