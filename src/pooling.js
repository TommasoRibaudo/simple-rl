// Object pooling system
export class ObjectPool {
  constructor(createFn, resetFn, initialSize = 100) {
    this.createFn = createFn;
    this.resetFn = resetFn;
    this.pool = [];
    this.activeCount = 0;
    
    // Pre-populate pool
    for (let i = 0; i < initialSize; i++) {
      this.pool.push(createFn());
    }
  }

  acquire() {
    if (this.pool.length > 0) {
      const obj = this.pool.pop();
      this.resetFn(obj);
      this.activeCount++;
      return obj;
    } else {
      // Create new object if pool is empty
      const obj = this.createFn();
      this.activeCount++;
      return obj;
    }
  }

  release(obj) {
    this.resetFn(obj);
    this.pool.push(obj);
    this.activeCount--;
  }

  releaseAll(objects) {
    for (const obj of objects) {
      this.release(obj);
    }
  }
}

// Example pool factories
export function createEnemyPool() {
  return new ObjectPool(
    () => ({ type: 'small', x: 0, y: 0, active: false, hp: 1, radius: 8, speed: 1.0 }),
    (obj) => { obj.active = false; }
  );
}

export function createProjectilePool() {
  return new ObjectPool(
    () => ({ x: 0, y: 0, vx: 0, vy: 0, active: false, radius: 3, age: 0, lifetime: 2000 }),
    (obj) => { obj.active = false; obj.age = 0; }
  );
}

// Global pools
export const enemyPool = createEnemyPool();
export const projectilePool = createProjectilePool();