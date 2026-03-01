// Leveling system
export class LevelSystem {
  constructor() {
    this.level = 1;
    this.totalKills = 0;
    this.killsRequired = 10;
    this.levelGrowthBase = 0.15;
    this.levelGrowthStep = 0.03;
  }

  addKills(count) {
    this.totalKills += count;
    
    // Check for level up
    while (this.totalKills >= this.killsRequired) {
      this.levelUp();
    }
  }

  levelUp() {
    this.level++;
    
    // Calculate next kills required using exponential increasing-rate model
    const growthRate = this.levelGrowthBase + (this.level - 2) * this.levelGrowthStep;
    this.killsRequired = Math.round(this.killsRequired * (1 + growthRate));
    
    console.log(`Level up! Now level ${this.level}, next level at ${this.killsRequired} kills`);
    
    // Return true to indicate level up occurred
    return true;
  }

  getProgress() {
    if (this.level === 1) {
      return this.totalKills / this.killsRequired;
    }
    return 0; // Will be calculated based on previous level's requirements
  }
}

export const levelSystem = new LevelSystem();