export default class AttackState {

    enter() {
        this.lastAttackTime = 0;
    }

    update(delta) {
        const unit = this.owner;
        const target = unit.attackTarget;

        if (!target || target.dead) {
            unit.attackTarget = null;
            this.machine.set('idle');
            return;
        }

        const dist = Phaser.Math.Distance.Between(
            unit.x, unit.y,
            target.x, target.y
        );

        if (dist <= unit.attackRange) {
            const now = unit.scene.time.now;

            if (now - this.lastAttackTime >= unit.attackCooldown) {
                target.takeDamage(unit.damage);
                this.lastAttackTime = now;
            }
        } else {
            unit.moveToward(target.x, target.y, delta);
        }
    }

    exit() {}

}
