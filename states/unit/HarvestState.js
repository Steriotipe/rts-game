export default class HarvestState {

    enter() {
        this.lastHarvestTime = 0;
    }

    update(delta) {
        const unit = this.owner;
        const resource = unit.harvestTarget;

        if (!resource || resource.amount <= 0) {
            unit.harvestTarget = null;
            this.machine.set('idle');
            return;
        }

        const dist = Phaser.Math.Distance.Between(
            unit.x, unit.y,
            resource.sprite.x, resource.sprite.y
        );

        if (dist <= unit.harvestRange) {
            const now = unit.scene.time.now;

            if (now - this.lastHarvestTime >= unit.harvestCooldown) {
                resource.harvest(unit.harvestAmount);
                unit.scene.managers.resource.collectResource(unit.harvestAmount);
                this.lastHarvestTime = now;
            }
        } else {
            unit.moveToward(resource.sprite.x, resource.sprite.y, delta);
        }
    }

    exit() {}

}
