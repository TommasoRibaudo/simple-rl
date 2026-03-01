// Spatial hash grid for collision detection
export class CollisionGrid {
  constructor(cellSize = 64) {
    this.cellSize = cellSize;
    this.grid = new Map();
  }

  getCellKey(x, y) {
    const cellX = Math.floor(x / this.cellSize);
    const cellY = Math.floor(y / this.cellSize);
    return `${cellX},${cellY}`;
  }

  insert(entity) {
    const key = this.getCellKey(entity.x, entity.y);
    if (!this.grid.has(key)) {
      this.grid.set(key, []);
    }
    this.grid.get(key).push(entity);
  }

  queryNearby(x, y, radius) {
    const results = [];
    const startCellX = Math.floor((x - radius) / this.cellSize);
    const startCellY = Math.floor((y - radius) / this.cellSize);
    const endCellX = Math.floor((x + radius) / this.cellSize);
    const endCellY = Math.floor((y + radius) / this.cellSize);
    
    for (let cellX = startCellX; cellX <= endCellX; cellX++) {
      for (let cellY = startCellY; cellY <= endCellY; cellY++) {
        const key = `${cellX},${cellY}`;
        const entities = this.grid.get(key);
        if (entities) {
          results.push(...entities);
        }
      }
    }
    
    return results;
  }

  clear() {
    this.grid.clear();
  }
}

export const collisionGrid = new CollisionGrid();