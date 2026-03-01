// Wave system
import { config } from './config.js';

export class WaveSystem {
  constructor() {
    this.currentWave = 1;
    this.totalEnemies = config.wave.baseWaveCount;
    this.spawnedThisWave = 0;
    this.aliveEnemies = 0;
    this.waveBreakTimer = 0;
    this.burstTimer = 0;
  }

  getNextWaveCount() {
    const growthRate = config.wave.waveGrowthBase + (this.currentWave - 1) * config.wave.waveGrowthStep;
    return Math.round(this.totalEnemies * (1 + growthRate));
  }

  startNextWave() {
    this.currentWave++;
    this.totalEnemies = this.getNextWaveCount();
    this.spawnedThisWave = 0;
    this.aliveEnemies = 0;
    this.waveBreakTimer = 0;
    this.burstTimer = 0;
    
    console.log(`Starting wave ${this.currentWave} with ${this.totalEnemies} enemies`);
  }

  update(deltaTime) {
    // Wave logic will be implemented here
    // Handle burst spawning, wave transitions, etc.
  }

  isWaveComplete() {
    return this.spawnedThisWave >= this.totalEnemies && this.aliveEnemies === 0;
  }
}

export const waveSystem = new WaveSystem();