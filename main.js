import GameScene from './scenes/GameScene.js';
import MenuScene from './scenes/MenuScene.js';

const config = {
    type: Phaser.AUTO,

    width: window.innerWidth,
    height: window.innerHeight,

    parent: 'game',

    backgroundColor: '#222',

    scene: [MenuScene, GameScene]
};

new Phaser.Game(config);
