// Projectile system
export class Projectile {
  constructor(x, y, angle, speed = 5) {
    this.x = x;
    this.y = y;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.radius = 3;
    this.active = true;
    this.lifetime = 2000; // ms
    this.age = 0;
  }

  update(deltaTime) {
    this.x += this.vx;
    this.y += this.vy;
    this.age += deltaTime;
    
    if (this.age >= this.lifetime) {
      this.active = false;
    }
  }

  render(ctx) {
    ctx.fillStyle = '#0af';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

export class ProjectileManager {
  constructor() {
    this.projectiles = [];
  }

  spawnProjectile(x, y, angle) {
    const projectile = new Projectile(x, y, angle);
    this.projectiles.push(projectile);
    return projectile;
  }

  update(deltaTime) {
    for (const projectile of this.projectiles) {
      if (projectile.active) {
        projectile.update(deltaTime);
      }
    }
    
    // Remove inactive projectiles
    this.projectiles = this.projectiles.filter(p => p.active);
  }

  render(ctx) {
    for (const projectile of this.projectiles) {
      if (projectile.active) {
        projectile.render(ctx);
      }
    }
  }
}

export const projectileManager = new ProjectileManager();