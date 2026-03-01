// Main game module
import { gameState } from './state.js';
import { GameState } from './config.js';
import { player } from './player.js';
import { enemyManager } from './enemies.js';
import { projectileManager } from './projectiles.js';
import { waveSystem } from './waves.js';
import { performanceMonitor } from './performance.js';
import { getAimAngle } from './input.js';

export class Game {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.lastTime = 0;
    this.running = false;
    this.dpr = 1;
  }

  init(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.dpr = window.devicePixelRatio || 1;
    this.running = true;
    this.lastTime = performance.now();
    
    // Apply DPR scaling to context
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    
    // Start the game loop
    this.gameLoop();
  }

  gameLoop(currentTime) {
    if (!this.running) return;
    
    // Calculate delta time
    const deltaTime = currentTime - this.lastTime;
    this.lastTime = currentTime;
    
    // Record frame time for performance monitoring
    performanceMonitor.recordFrameTime(deltaTime);
    
    // Only update if game is running
    if (gameState.isState(GameState.RUNNING)) {
      this.update(deltaTime);
    }
    
    // Always render (even when paused)
    this.render();
    
    // Continue the game loop
    if (this.running) {
      requestAnimationFrame((time) => this.gameLoop(time));
    }
  }

  update(deltaTime) {
    // Update player aim
    const aimAngle = getAimAngle(player.x, player.y);
    player.update(deltaTime, aimAngle);
    
    // Update enemies
    enemyManager.update(deltaTime, player.x, player.y);
    
    // Update projectiles
    projectileManager.update(deltaTime);
    
    // Update wave system
    waveSystem.update(deltaTime);
    
    // Check collisions (simplified for now)
    this.checkCollisions();
  }

  checkCollisions() {
    // Simple collision check between projectiles and enemies
    // This will be replaced with spatial grid implementation later
    for (const projectile of projectileManager.projectiles) {
      if (!projectile.active) continue;
      
      for (const enemy of enemyManager.enemies) {
        if (!enemy.active) continue;
        
        const dx = projectile.x - enemy.x;
        const dy = projectile.y - enemy.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < projectile.radius + enemy.radius) {
          // Collision detected
          projectile.active = false;
          enemy.active = false;
          console.log('Hit!');
        }
      }
    }
    
    // Check enemy-player collision
    for (const enemy of enemyManager.enemies) {
      if (!enemy.active) continue;
      
      const dx = enemy.x - player.x;
      const dy = enemy.y - player.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance < enemy.radius + player.radius) {
        // Game over
        gameState.setState(GameState.GAME_OVER);
        console.log('Game Over! Enemy reached player.');
      }
    }
  }

  render() {
    // Clear canvas
    this.ctx.fillStyle = '#111';
    this.ctx.fillRect(0, 0, this.canvas.width / this.dpr, this.canvas.height / this.dpr);
    
    // Render game objects
    player.render(this.ctx);
    enemyManager.render(this.ctx);
    projectileManager.render(this.ctx);
    
    // Render UI elements based on game state
    this.renderUI();
  }

  renderUI() {
    const ctx = this.ctx;
    const canvasWidth = this.canvas.width / this.dpr;
    
    // Draw game state text
    ctx.fillStyle = '#fff';
    ctx.font = '16px monospace';
    ctx.textAlign = 'left';
    
    // Top-left stats
    ctx.fillText(`Wave: ${waveSystem.currentWave}`, 10, 30);
    ctx.fillText(`Enemies: ${enemyManager.enemies.filter(e => e.active).length}`, 10, 55);
    ctx.fillText(`Projectiles: ${projectileManager.projectiles.filter(p => p.active).length}`, 10, 80);
    
    // Game state indicator
    ctx.textAlign = 'center';
    ctx.fillStyle = gameState.isState(GameState.RUNNING) ? '#0f0' : '#f00';
    ctx.fillText(`State: ${gameState.currentState}`, canvasWidth / 2, 30);
    
    // Performance indicator
    if (performanceMonitor.isThrottleActive()) {
      ctx.fillStyle = '#ff0';
      ctx.fillText('PERFORMANCE THROTTLE ACTIVE', canvasWidth / 2, 55);
    }
  }

  start() {
    this.running = true;
    this.lastTime = performance.now();
    this.gameLoop(this.lastTime);
  }

  stop() {
    this.running = false;
  }
}

// Export singleton instance
export const game = new Game();