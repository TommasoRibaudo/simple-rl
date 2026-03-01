// Ability system
import { config } from './config.js';

export const AbilityType = {
  MACHINE_GUN: 'machineGun',
  SHOTGUN: 'shotgun',
  BAZOOKA: 'bazooka'
};

export class Ability {
  constructor(type, tier = 1) {
    this.type = type;
    this.tier = tier;
  }

  getUpgradeMultiplier() {
    const abilityConfig = config.abilities[this.type];
    const growthRate = abilityConfig.growthBase + (this.tier - 1) * abilityConfig.growthStep;
    return 1 + growthRate;
  }

  upgrade() {
    this.tier++;
    console.log(`${this.type} upgraded to tier ${this.tier}`);
  }
}

export class AbilityManager {
  constructor() {
    this.abilities = [];
    this.maxAbilities = 2;
  }

  addAbility(type) {
    if (this.abilities.length >= this.maxAbilities) {
      console.warn('Cannot add more than 2 abilities');
      return false;
    }
    
    if (this.abilities.some(a => a.type === type)) {
      console.warn(`Ability ${type} already owned`);
      return false;
    }
    
    const ability = new Ability(type);
    this.abilities.push(ability);
    console.log(`Added ability: ${type}`);
    return true;
  }

  upgradeAbility(type) {
    const ability = this.abilities.find(a => a.type === type);
    if (ability) {
      ability.upgrade();
      return true;
    }
    return false;
  }

  getAbility(type) {
    return this.abilities.find(a => a.type === type);
  }
}

export const abilityManager = new AbilityManager();