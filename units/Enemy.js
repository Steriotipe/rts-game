import Unit from './Unit.js';
import { UNIT_CONFIG } from '../core/Constants.js';

export default class Enemy extends Unit {

    constructor(scene, x, y) {
        super(scene, x, y, {
            ...UNIT_CONFIG.enemy,
            type: 'enemy',
        });
    }

}
