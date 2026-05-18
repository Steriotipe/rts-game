export default class InputManager {

    constructor(scene) {
        this.scene = scene;
        this.setupMouse();
        this.setupKeyboard();
    }

    setupMouse() {
        this.scene.input.mouse.disableContextMenu();
        this.scene.input.addPointer(3);

        this.scene.input.on('pointerdown', (pointer) => {
            if (pointer.leftButtonDown()) {
                this.onLeftClick(pointer);
            }

            if (pointer.rightButtonDown()) {
                this.onRightClick(pointer);
            }
        });
    }

    onLeftClick(pointer) {
        this.scene.managers.unit.selectAt(
            pointer.worldX,
            pointer.worldY
        );
    }

    onRightClick(pointer) {
        const { unit, resource } = this.scene.managers;

        const res = resource.findAt(pointer.worldX, pointer.worldY);
        if (res) {
            unit.harvestWithSelected(res);
            return;
        }

        const enemy = unit.findEnemyAt(pointer.worldX, pointer.worldY);
        if (enemy) {
            unit.attackWithSelected(enemy);
            return;
        }

        unit.moveSelectedTo(pointer.worldX, pointer.worldY);
    }

    setupKeyboard() {
        const kb = this.scene.input.keyboard;

        kb.on('keydown-ONE', () => {
            this.scene.managers.building.spawnUnitFromBarracks();
        });

        kb.on('keydown-B', () => {
            this.scene.managers.building.buildBarracks();
        });

        kb.on('keydown-T', () => {
            this.scene.managers.building.buildTurret();
        });

        kb.on('keydown-F5', () => {
            this.scene.managers.save.saveGame();
        });
    }

}
