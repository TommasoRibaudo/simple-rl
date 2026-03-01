// Enemy system
export class Enemy {
  constructor(type, x, y) {
    this.type = type;
    this.x = x;
    this.y = y;
    this.active = true;
    this.hp = 1;
    this.radius = 8;
    this.speed = 1.0;
  }

  update(deltaTime, targetX, targetY) {
    // Move toward target (player)
    const dx = targetX - this.x;
    const dy = targetY - this.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    if (distance > 0) {
      this.x += (dx / distance) * this.speed;
      this.y += (dy / distance) * this.speed;
    }
  }

  render(ctx) {
    ctx.fillStyle = this.getColor();
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
  }

  getColor() {
    switch (this.type) {
      case 'small': return '#0f0';
      case 'medium': return '#ff0';
      case 'big': return '#f00';
      default: return '#fff';
    }
  }
}

export class EnemyManager {
  constructor() {
    this.enemies = [];
  }

  spawnEnemy(type, x, y) {
    const enemy = new Enemy(type, x, y);
    this.enemies.push(enemy);
    return enemy;
  }

  update(deltaTime, targetX, targetY) {
    for (const enemy of this.enemies) {
      if (enemy.active) {
        enemy.update(deltaTime, targetX, targetY);
      }
    }
  }

  render(ctx) {
    for (const enemy of this.enemies) {
      if (enemy.active) {
        enemy.render(ctx);
      }
    }
  }
}

export const enemyManager = new EnemyManager();