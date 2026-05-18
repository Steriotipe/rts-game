import Unit from '../units/Unit.js';
import Enemy from '../units/Enemy.js';
import Base from '../buildings/Base.js';
import Barracks from '../buildings/Barracks.js';
import Turret from '../buildings/Turret.js';
import ResourceNode from '../resources/ResourceNode.js';
import UI from '../ui/UI.js';

export default class GameScene extends Phaser.Scene {

    constructor() {
        super('GameScene');
    }

    preload() {
        // Звуки отключены (файлы не созданы)
    }

    create() {

        console.log('GameScene создана!');

        this.input.mouse.disableContextMenu();

        // Инициализация переменных
        this.wave = 1;
        this.savedGold = 0;

        // Загрузка сохранения
        this.loadGame();

        // Карта
        this.add.rectangle(1000, 1000, 2000, 2000, 0x355e3b);

        // Камера
        this.cameras.main.setBounds(0, 0, 2000, 2000);

        // UI
        this.ui = new UI(this);
        
        // Восстановление золота
        if (this.savedGold > 0) {
            this.ui.gold = this.savedGold;
            this.ui.goldText.setText('Gold: ' + this.savedGold);
        }

        // Ресурсы
        this.resources = [];

        this.resources.push(
            new ResourceNode(this, 700, 700)
        );

        // Здания
        this.barracks = [];
        this.turrets = [];

        // Базы
        this.playerBase = new Base(this, 300, 300);

        this.enemyBase = new Base(
            this,
            1600,
            1600,
            0xaa0000
        );

        // Игрок
        this.units = [];

        this.units.push(
            new Unit(
                this,
                350,
                450,
                0x00ffff,
                'worker'
            )
        );

        for (let i = 0; i < 4; i++) {

            this.units.push(
                new Unit(
                    this,
                    450 + i * 40,
                    450
                )
            );

        }

        // Враги
        this.enemies = [];

        for (let i = 0; i < 5; i++) {

            this.enemies.push(
                new Enemy(
                    this,
                    1400 + i * 40,
                    1400
                )
            );

        }

        // Выделение
        this.selectedUnits = [];

        // Состояние игры
        this.gameEnded = false;

        // Волны
        this.wave = 1;

        // Туман войны
        this.fog = this.add.graphics();

        // Миникарта
        this.minimap = this.add.graphics();

        this.minimap.setScrollFactor(0);
        this.minimap.setDepth(1000);

        // Управление
        this.keys = this.input.keyboard.addKeys({
            up: 'W',
            down: 'S',
            left: 'A',
            right: 'D'
        });

        // Мобильные контролы
        this.input.addPointer(3);

        // Мышь
        this.input.on('pointerdown', (pointer) => {

            console.log('Клик по координатам:', pointer.worldX, pointer.worldY);

            // ЛКМ
            if (pointer.leftButtonDown()) {

                console.log('ЛКМ');

                this.selectUnits(pointer);

            }

            // ПКМ
            if (pointer.rightButtonDown()) {

                console.log('ПКМ');

                const resource = this.findResourceAt(
                    pointer.worldX,
                    pointer.worldY
                );

                if (resource) {

                    this.selectedUnits.forEach(unit => {

                        if (unit.type === 'worker') {

                            unit.harvest(resource);

                            unit.moveTo(
                                resource.sprite.x,
                                resource.sprite.y
                            );

                        }

                    });

                    return;

                }

                const enemy = this.findEnemyAt(
                    pointer.worldX,
                    pointer.worldY
                );

                if (enemy) {

                    this.attackEnemy(enemy);

                } else {

                    this.moveSelectedUnits(pointer);

                }

            }

        });

        // Производство юнитов
        this.input.keyboard.on('keydown-ONE', () => {

            if (this.barracks.length <= 0) return;

            if (this.ui.spendGold(100)) {

                const barracks = this.barracks[0];

                const unit = new Unit(
                    this,
                    barracks.sprite.x + 80,
                    barracks.sprite.y,
                    0x00ff00
                );

                this.units.push(unit);

            }

        });

        // Строительство казармы
        this.input.keyboard.on('keydown-B', () => {

            if (this.ui.spendGold(300)) {

                const barracks = new Barracks(
                    this,
                    this.playerBase.sprite.x + 250,
                    this.playerBase.sprite.y
                );

                this.barracks.push(barracks);

            }

        });

        // Строительство турели
        this.input.keyboard.on('keydown-T', () => {

            if (this.ui.spendGold(200)) {

                const turret = new Turret(
                    this,
                    this.playerBase.sprite.x + 150,
                    this.playerBase.sprite.y + 150
                );

                this.turrets.push(turret);

            }

        });

        // Сохранение
        this.input.keyboard.on('keydown-F5', () => {

            this.saveGame();

        });

        // AI волны
        this.time.addEvent({
            delay: 5000,
            loop: true,
            callback: () => {

                this.spawnEnemyWave();

            }
        });

    }

    selectUnits(pointer) {

        this.selectedUnits = [];

        this.units.forEach(unit => {

            unit.setSelected(false);

            if (
                !unit.dead &&
                unit.contains(
                    pointer.worldX,
                    pointer.worldY
                )
            ) {

                unit.setSelected(true);

                this.selectedUnits.push(unit);

            }

        });

    }

    moveSelectedUnits(pointer) {

        this.selectedUnits.forEach((unit, index) => {

            if (unit.dead) return;

            const offsetX = (index % 3) * 40;
            const offsetY = Math.floor(index / 3) * 40;

            unit.target = null;

            unit.moveTo(
                pointer.worldX + offsetX,
                pointer.worldY + offsetY
            );

        });

    }

    findEnemyAt(x, y) {

        return this.enemies.find(enemy => {

            if (enemy.dead) return false;

            return enemy.contains(x, y);

        });

    }

    findResourceAt(x, y) {

        return this.resources.find(resource => {

            return Phaser.Math.Distance.Between(
                x,
                y,
                resource.sprite.x,
                resource.sprite.y
            ) < 50;

        });

    }

    attackEnemy(enemy) {

        this.selectedUnits.forEach(unit => {

            if (!unit.dead) {

                unit.target = enemy;

                unit.moveTo(
                    enemy.sprite.x,
                    enemy.sprite.y
                );

            }

        });

    }

    spawnEnemyWave() {

        const count = 2 + this.wave;

        for (let i = 0; i < count; i++) {

            const enemy = new Enemy(
                this,
                1500 + Math.random() * 120,
                1500 + Math.random() * 120
            );

            enemy.hp += this.wave * 20;
            enemy.damage += this.wave * 2;

            enemy.moveTo(
                this.playerBase.sprite.x,
                this.playerBase.sprite.y
            );

            this.enemies.push(enemy);

        }

        this.wave++;

    }

    update() {

        if (this.gameEnded) return;

        const speed = 12;

        // Камера
        if (this.keys.left.isDown) {
            this.cameras.main.scrollX -= speed;
        }

        if (this.keys.right.isDown) {
            this.cameras.main.scrollX += speed;
        }

        if (this.keys.up.isDown) {
            this.cameras.main.scrollY -= speed;
        }

        if (this.keys.down.isDown) {
            this.cameras.main.scrollY += speed;
        }

        // Юниты
        this.units.forEach(unit => {

            if (!unit.dead) {
                unit.update();
            }

            if (
                unit.type === 'worker' &&
                unit.target &&
                unit.target.amount > 0
            ) {

                const dist = Phaser.Math.Distance.Between(
                    unit.sprite.x,
                    unit.sprite.y,
                    unit.target.sprite.x,
                    unit.target.sprite.y
                );

                if (dist < 60) {

                    if (!unit.lastHarvest) {
                        unit.lastHarvest = 0;
                    }

                    const now = this.time.now;

                    if (now - unit.lastHarvest > 1000) {

                        unit.target.harvest(10);

                        this.ui.addGold(10);

                        unit.lastHarvest = now;

                    }

                }

            }

        });

        // Враги
        this.enemies.forEach(enemy => {

            if (!enemy.dead) {
                enemy.update();
            }

        });

        // Турели
        this.turrets.forEach(turret => {

            turret.update(this.enemies);

        });

        // Проверка победы/поражения
        const aliveEnemies =
            this.enemies.filter(e => !e.dead);

        const aliveUnits =
            this.units.filter(u => !u.dead);

        if (aliveEnemies.length <= 0) {

            this.endGame('ПОБЕДА');

        }

        if (aliveUnits.length <= 0) {

            this.endGame('ПОРАЖЕНИЕ');

        }

        // Миникарта
        this.drawMinimap();

        // Туман войны
        this.drawFog();

        // Очистка мёртвых персонажей
        this.units =
            this.units.filter(u => !u.dead);

        this.enemies =
            this.enemies.filter(e => !e.dead);

    }

    endGame(text) {

        this.gameEnded = true;

        const label = this.add.text(
            this.cameras.main.scrollX + 400,
            this.cameras.main.scrollY + 300,
            text,
            {
                fontSize: '64px',
                color: '#ffffff',
                backgroundColor: '#000000'
            }
        );

        label.setDepth(999);

    }

    drawMinimap() {

        this.minimap.clear();

        const mapScale = 0.1;

        const miniX = 20;
        const miniY = 500;

        // фон
        this.minimap.fillStyle(0x111111);
        this.minimap.fillRect(
            miniX,
            miniY,
            200,
            200
        );

        // игрок
        this.minimap.fillStyle(0x00ff00);

        this.units.forEach(unit => {

            if (unit.dead) return;

            this.minimap.fillCircle(
                miniX + unit.sprite.x * mapScale,
                miniY + unit.sprite.y * mapScale,
                3
            );

        });

        // враги
        this.minimap.fillStyle(0xff0000);

        this.enemies.forEach(enemy => {

            if (enemy.dead) return;

            this.minimap.fillCircle(
                miniX + enemy.sprite.x * mapScale,
                miniY + enemy.sprite.y * mapScale,
                3
            );

        });

    }

    drawFog() {

        this.fog.clear();

        this.fog.fillStyle(0x000000, 0.7);

        this.fog.fillRect(0, 0, 2000, 2000);

        this.units.forEach(unit => {

            if (unit.dead) return;

            this.fog.fillStyle(0x000000, 0);

            this.fog.fillCircle(
                unit.sprite.x,
                unit.sprite.y,
                150
            );

        });

    }

    saveGame() {

        const data = {

            gold: this.ui.gold,
            wave: this.wave

        };

        localStorage.setItem(
            'rtsSave',
            JSON.stringify(data)
        );

        console.log('Игра сохранена! Волна: ' + this.wave);

    }

    loadGame() {

        const save =
            localStorage.getItem('rtsSave');

        if (!save) return;

        const data = JSON.parse(save);

        this.wave = data.wave;
        this.savedGold = data.gold;

        console.log('Игра загружена! Волна: ' + this.wave);

    }

}
