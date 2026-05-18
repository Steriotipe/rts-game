export default class MoveState {

    enter() {}

    update(delta) {
        const unit = this.owner;

        if (!unit.moveTarget) {
            this.machine.set('idle');
            return;
        }

        const arrived = unit.moveToward(
            unit.moveTarget.x,
            unit.moveTarget.y,
            delta
        );

        if (arrived) {
            unit.moveTarget = null;
            this.machine.set('idle');
        }
    }

    exit() {}

}
