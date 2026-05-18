import Unit from './Unit.js';

export default class Enemy extends Unit {

    constructor(scene, x, y) {

        super(scene, x, y, 0xff0000, 'enemy');
        
        // Враги немного быстрее
        this.speed = 3.5;

    }

}
