export default class SaveManager {

    constructor(scene) {
        this.scene = scene;
    }

    saveGame() {
        const data = {
            gold: this.scene.ui.gold,
            wave: this.scene.managers.wave.wave,
        };

        localStorage.setItem('rtsSave', JSON.stringify(data));
        console.log('Game saved! Wave: ' + data.wave);
    }

    loadGame() {
        const save = localStorage.getItem('rtsSave');
        if (!save) return null;
        return JSON.parse(save);
    }

}
