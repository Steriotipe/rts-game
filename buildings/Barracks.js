import Building from './Building.js';
import { BUILDING_CONFIG } from '../core/Constants.js';

export default class Barracks extends Building {

    constructor(scene, x, y) {
        const config = BUILDING_CONFIG.barracks;
        super(scene, x, y, config);

        this.sprite = scene.add.rectangle(
            x, y,
            config.width, config.height,
            config.color
        );

        this.label = scene.add.text(x - 30, y - 10, 'BARRACKS', {
            fontSize: '14px',
            color: '#fff',
        });
    }

    destroy() {
        super.destroy();
        if (this.label) this.label.destroy();
    }

}
