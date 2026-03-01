// Game configuration
export const config = {
  wave: {
    baseWaveCount: 25,
    waveGrowthBase: 0.10,
    waveGrowthStep: 0.02,
    waveBreakMs: 1200
  },
  spawn: {
    baseBurstIntervalMs: 700,
    minBurstIntervalMs: 140,
    spawnGrowthBase: 0.08,
    spawnGrowthStep: 0.015
  },
  composition: {
    pMediumBase: 0.25,
    pBigStart: 0.0,
    pBigIncreasePerWave: 0.001,
    pBigMax: 0.12
  },
  enemies: {
    small:  { hp: 1, speed: 1.9, radius: 8 },
    medium: { hp: 3, speed: 1.3, radius: 12 },
    big:    { hp: 8, speed: 0.9, radius: 18 }
  },
  player: {
    radius: 16,
    baseFireIntervalMs: 260,
    minFireIntervalMs: 70
  },
  abilities: {
    machineGun: { growthBase: 0.12, growthStep: 0.03 },
    shotgun: { basePelletCount: 3, baseSpreadAngle: 0.22, growthBase: 0.18, growthStep: 0.04 },
    bazooka: { baseExplosionRadius: 44, growthBase: 0.18, growthStep: 0.04 }
  },
  performance: {
    maxEnemiesAlive: 260,
    maxProjectilesAlive: 420,
    maxFrameTimeMs: 24,
    watchdogFrames: 10
  }
};

// Game states
export const GameState = {
  BOOT: 'BOOT',
  RUNNING: 'RUNNING',
  WAVE_BREAK: 'WAVE_BREAK',
  LEVEL_UP: 'LEVEL_UP',
  GAME_OVER: 'GAME_OVER'
};