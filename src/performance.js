// Performance monitoring and safety systems
import { config } from './config.js';

export class PerformanceMonitor {
  constructor() {
    this.frameTimes = [];
    this.maxFrameTimeMs = config.performance.maxFrameTimeMs;
    this.watchdogFrames = config.performance.watchdogFrames;
    this.throttleActive = false;
    this.throttleStartTime = 0;
  }

  recordFrameTime(frameTime) {
    this.frameTimes.push(frameTime);
    
    // Keep only recent frames
    if (this.frameTimes.length > this.watchdogFrames) {
      this.frameTimes.shift();
    }
    
    // Check if we need to throttle
    if (this.frameTimes.length === this.watchdogFrames) {
      const avgFrameTime = this.frameTimes.reduce((a, b) => a + b, 0) / this.frameTimes.length;
      
      if (avgFrameTime > this.maxFrameTimeMs && !this.throttleActive) {
        this.activateThrottle();
      } else if (this.throttleActive && avgFrameTime <= this.maxFrameTimeMs * 0.8) {
        this.deactivateThrottle();
      }
    }
  }

  activateThrottle() {
    this.throttleActive = true;
    this.throttleStartTime = performance.now();
    console.warn('Performance throttle activated - reducing game intensity');
  }

  deactivateThrottle() {
    this.throttleActive = false;
    console.log('Performance throttle deactivated');
  }

  isThrottleActive() {
    return this.throttleActive;
  }

  getThrottleMultiplier() {
    return this.throttleActive ? 0.5 : 1.0;
  }
}

export class PerformanceCaps {
  constructor() {
    this.maxEnemiesAlive = config.performance.maxEnemiesAlive;
    this.maxProjectilesAlive = config.performance.maxProjectilesAlive;
  }

  canSpawnEnemy(currentEnemies) {
    return currentEnemies < this.maxEnemiesAlive;
  }

  canFireProjectile(currentProjectiles) {
    return currentProjectiles < this.maxProjectilesAlive;
  }
}

// Global instances
export const performanceMonitor = new PerformanceMonitor();
export const performanceCaps = new PerformanceCaps();