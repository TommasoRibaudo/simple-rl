// Player system
import { projectileManager } from './projectiles.js';

export class Player {
  constructor() {
    this.x = 0;
    this.y = 0;
    this.radius = 16;
    this.aimAngle = 0;
    this.fireIntervalMs = 260;
    this.fireTimer = 0;
    this.abilities = [];
    this.level = 1;
    this.totalKills = 0;
    this.killsRequired = 10;
    this.alive = true;
  }

  update(deltaTime, aimAngle) {
    this.aimAngle = aimAngle;
    this.fireTimer += deltaTime;
    
    // Auto-fire logic
    if (this.fireTimer >= this.fireIntervalMs) {
      this.fireTimer = 0;
      this.fire();
    }
  }

  fire() {
    // Spawn projectile in aim direction
    projectileManager.spawnProjectile(this.x, this.y, this.aimAngle);
  }

  render(ctx) {
    // Draw player at center
    ctx.fillStyle = '#f00';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw aim direction
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(
      this.x + Math.cos(this.aimAngle) * 30,
      this.y + Math.sin(this.aimAngle) * 30
    );
    ctx.stroke();
  }
}

export const player = new Player();