import Building from './Building.js';
import { BUILDING_CONFIG } from '../core/Constants.js';

export default class Base extends Building {

    constructor(scene, x, y, color) {
        const config = BUILDING_CONFIG.base;
        super(scene, x, y, config);

        this.sprite = scene.add.rectangle(
            x, y,
            config.width, config.height,
            color || config.color
        );
    }

}
