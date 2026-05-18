import Unit from '../units/Unit.js';
import Enemy from '../units/Enemy.js';
import ResourceNode from '../resources/ResourceNode.js';
import UI from '../ui/UI.js';
import { MAP, UNIT_CONFIG } from '../core/Constants.js';

import CameraManager from '../managers/CameraManager.js';
import UnitManager from '../managers/UnitManager.js';
import BuildingManager from '../managers/BuildingManager.js';
import ResourceManager from '../managers/ResourceManager.js';
import WaveManager from '../managers/WaveManager.js';
import FogManager from '../managers/FogManager.js';
import SaveManager from '../managers/SaveManager.js';
import InputManager from '../managers/InputManager.js';

export default class GameScene extends Phaser.Scene {

    constructor() {
        super('GameScene');
    }

    create() {
        this.add.rectangle(
            MAP.WIDTH / 2, MAP.HEIGHT / 2,
            MAP.WIDTH, MAP.HEIGHT,
            MAP.COLOR
        );

        this.ui = new UI(this);

        this.managers = {
            camera: new CameraManager(this),
            unit: new UnitManager(this),
            building: new BuildingManager(this),
            resource: new ResourceManager(this),
            save: new SaveManager(this),
        };

        this.managers.fog = new FogManager(this);
        this.managers.wave = new WaveManager(this);
        this.managers.input = new InputManager(this);

        const saveData = this.managers.save.loadGame();
        if (saveData) {
            this.managers.wave.wave = saveData.wave;
            this.ui.gold = saveData.gold;
            this.ui.goldText.setText('Gold: ' + saveData.gold);
        }

        this.setupEntities();
        this.gameEnded = false;
    }

    setupEntities() {
        const { unit, building, resource } = this.managers;

        building.createPlayerBase(300, 300);
        building.createEnemyBase(1600, 1600);

        resource.addNode(new ResourceNode(this, 700, 700));

        unit.addUnit(new Unit(this, 350, 450, {
            ...UNIT_CONFIG.worker,
            type: 'worker',
        }));

        for (let i = 0; i < 4; i++) {
            unit.addUnit(new Unit(this, 450 + i * 40, 450, {
                ...UNIT_CONFIG.soldier,
                type: 'soldier',
            }));
        }

        for (let i = 0; i < 5; i++) {
            unit.addEnemy(new Enemy(this, 1400 + i * 40, 1400));
        }
    }

    update(time, delta) {
        if (this.gameEnded) return;

        const { camera, unit, building, fog } = this.managers;

        camera.update(delta);
        unit.update(delta);
        building.update();
        fog.update();
        camera.drawMinimap();

        if (unit.getAliveEnemies().length <= 0) {
            this.endGame('ПОБЕДА');
        }

        if (unit.getAlivePlayerUnits().length <= 0) {
            this.endGame('ПОРАЖЕНИЕ');
        }
    }

    endGame(text) {
        this.gameEnded = true;

        const cam = this.cameras.main;
        const label = this.add.text(
            cam.scrollX + 400,
            cam.scrollY + 300,
            text,
            {
                fontSize: '64px',
                color: '#ffffff',
                backgroundColor: '#000000',
            }
        );

        label.setDepth(999);
    }

}
