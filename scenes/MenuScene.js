export default class MenuScene extends Phaser.Scene {

    constructor() {
        super('MenuScene');
    }

    create() {

        this.add.text(
            400,
            200,
            'RTS GAME',
            {
                fontSize: '64px',
                color: '#ffffff'
            }
        );

        const play = this.add.text(
            400,
            400,
            'PLAY',
            {
                fontSize: '48px',
                backgroundColor: '#4444ff',
                color: '#ffffff',
                padding: 20,
                align: 'center'
            }
        );

        play.setOrigin(0.5);
        play.setInteractive({ useHandCursor: true });

        play.on('pointerover', () => {
            play.setScale(1.1);
        });

        play.on('pointerout', () => {
            play.setScale(1);
        });

        play.on('pointerdown', () => {
            console.log('Переход на GameScene');
            this.scene.start('GameScene');
        });

    }

}
