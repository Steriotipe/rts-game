export default class UI {

    constructor(scene) {

        this.scene = scene;

        this.gold = 500;

        this.goldText = scene.add.text(
            20,
            20,
            'Gold: ' + this.gold,
            {
                fontSize: '24px',
                color: '#ffffff'
            }
        );

        this.goldText.setScrollFactor(0);

    }

    addGold(value) {

        this.gold += value;

        this.goldText.setText(
            'Gold: ' + this.gold
        );

    }

    spendGold(value) {

        if (this.gold >= value) {

            this.gold -= value;

            this.goldText.setText(
                'Gold: ' + this.gold
            );

            return true;

        }

        return false;

    }

}
