export default class StateMachine {

    constructor(owner) {
        this.owner = owner;
        this.states = new Map();
        this.current = null;
        this.currentName = null;
    }

    add(name, state) {
        state.machine = this;
        state.owner = this.owner;
        this.states.set(name, state);
        return this;
    }

    set(name) {
        if (this.currentName === name) return;

        if (this.current && this.current.exit) {
            this.current.exit();
        }

        this.currentName = name;
        this.current = this.states.get(name);

        if (this.current && this.current.enter) {
            this.current.enter();
        }
    }

    update(delta) {
        if (this.current && this.current.update) {
            this.current.update(delta);
        }
    }

    is(name) {
        return this.currentName === name;
    }

}
