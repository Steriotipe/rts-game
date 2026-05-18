import BaseEntity from '../entities/BaseEntity.js';
import StateMachine from '../core/StateMachine.js';
import IdleState from '../states/unit/IdleState.js';
import MoveState from '../states/unit/MoveState.js';
import AttackState from '../states/unit/AttackState.js';
import HarvestState from '../states/unit/HarvestState.js';
import DeadState from '../states/unit/DeadState.js';

export default class Unit extends BaseEntity {

    constructor(scene, x, y, config) {
        super(scene);

        this.type = config.type || 'soldier';
        this.speed = config.speed;
        this.hp = config.hp;
        this.maxHp = config.hp;
        this.damage = config.damage;
        this.attackRange = config.attackRange;
        this.attackCooldown = config.attackCooldown;
        this.harvestRange = config.harvestRange || 0;
        this.harvestCooldown = config.harvestCooldown || 0;
        this.harvestAmount = config.harvestAmount || 0;

        this.selected = false;
        this.moveTarget = null;
        this.attackTarget = null;
        this.harvestTarget = null;

        this.sprite = scene.add.circle(x, y, config.radius, config.color);

        this.selectionRing = scene.add.circle(
            x, y, config.selectionRadius
        );
        this.selectionRing.setStrokeStyle(2, 0xffff00);
        this.selectionRing.visible = false;

        this.hpText = scene.add.text(x - 10, y - 40, this.hp, {
            fontSize: '14px',
            color: '#ffffff',
        });

        this.fsm = new StateMachine(this);
        this.fsm
            .add('idle', new IdleState())
            .add('move', new MoveState())
            .add('attack', new AttackState())
            .add('harvest', new HarvestState())
            .add('dead', new DeadState());
        this.fsm.set('idle');
    }

    update(delta) {
        if (this.dead) return;

        this.fsm.update(delta);
        this.updateVisuals();
    }

    updateVisuals() {
        this.selectionRing.x = this.x;
        this.selectionRing.y = this.y;
        this.hpText.x = this.x - 10;
        this.hpText.y = this.y - 40;
        this.hpText.setText(this.hp);
    }

    moveToward(tx, ty, delta) {
        const dx = tx - this.x;
        const dy = ty - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 5) return true;

        const angle = Math.atan2(dy, dx);
        const step = this.speed * delta / 1000;

        this.x += Math.cos(angle) * step;
        this.y += Math.sin(angle) * step;

        return false;
    }

    commandMove(x, y) {
        this.moveTarget = { x, y };
        this.attackTarget = null;
        this.harvestTarget = null;
        this.fsm.set('move');
    }

    commandAttack(target) {
        this.attackTarget = target;
        this.moveTarget = null;
        this.harvestTarget = null;
        this.fsm.set('attack');
    }

    commandHarvest(resource) {
        if (this.type !== 'worker') return;

        this.harvestTarget = resource;
        this.attackTarget = null;
        this.moveTarget = null;
        this.fsm.set('harvest');
    }

    setSelected(value) {
        this.selected = value;
        this.selectionRing.visible = value;
    }

    takeDamage(amount) {
        if (this.dead) return;

        this.hp -= amount;

        if (this.hp <= 0) {
            this.hp = 0;
            this.fsm.set('dead');
        }
    }

    destroy() {
        if (this.dead) return;
        this.dead = true;

        if (this.sprite) this.sprite.destroy();
        if (this.selectionRing) this.selectionRing.destroy();
        if (this.hpText) this.hpText.destroy();
    }

}
