export default class DeadState {

    enter() {
        this.owner.destroy();
    }

    update() {}

    exit() {}

}
