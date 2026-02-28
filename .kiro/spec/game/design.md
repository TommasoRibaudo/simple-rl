Minimal Incremental Roguelike
Unified MVP Requirements & Technical Design Document
1. Purpose

Build the smallest viable incremental roguelike playable in browser.

Core Fantasy

Player is a fixed turret at center.

Enemies stream toward it.

Player auto-fires.

Waves escalate exponentially.

Player selects up to 2 abilities and upgrades them.

Endless progression.

Highly performance-safe for mobile browsers.

2. Deployment Target

Web (desktop + mobile browsers)

Static hosting

Netlify free tier

GitHub → Netlify CI

If using Vite:

Build: npm run build

Publish directory: dist/

3. Tech Stack

Vanilla HTML + CSS + JavaScript

Single <canvas> element

Optional: Vite for bundling

No frameworks required.

4. Architecture Overview
Folder Structure
/
  index.html
  style.css
  /src
    config.js
    state.js
    game.js
    player.js
    enemies.js
    projectiles.js
    waves.js
    abilities.js
    levelSystem.js
    collisionGrid.js
    pooling.js
    performance.js
    ui.js
5. Coordinate System & Rendering
Simulation Space

Simulation uses CSS pixels.

Canvas internally scaled using devicePixelRatio.

Setup rule:

canvas.width = cssWidth * dpr
canvas.height = cssHeight * dpr
ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

Rendering:

Single canvas

No gradients

No shadows

Only primitive shapes

Minimal state changes

6. Input Abstraction

Mouse and touch feed a unified input model:

input = { x, y }

function getAimAngle(cx, cy) {
  return Math.atan2(input.y - cy, input.x - cx)
}

Game systems never reference mouse/touch directly.

7. Game States
States
BOOT
RUNNING
WAVE_BREAK
LEVEL_UP
GAME_OVER
Full Transition List
BOOT → RUNNING
RUNNING → LEVEL_UP
LEVEL_UP → RUNNING
RUNNING → WAVE_BREAK
WAVE_BREAK → RUNNING
RUNNING → GAME_OVER
GAME_OVER → BOOT
8. Core Game Loop
requestAnimationFrame(mainLoop)

Per frame:

Measure delta time

Run performance watchdog

If RUNNING → update systems

Render

No updates occur in LEVEL_UP or GAME_OVER.

9. Player System
Properties
x, y
radius
aimAngle
fireIntervalMs
fireTimer
abilities (max 2)
level
totalKills
killsRequired
alive
Behavior

Fixed at center

Auto-fires

Aim controlled via input abstraction

10. Projectile System
Properties
active
x, y
vx, vy
radius
lifetime

Damage = 1

Removed on:

Collision

Out of bounds

Lifetime expiration

Projectiles use object pooling.

11. Enemy System
Properties
active
type
x, y
vx, vy
hp
radius

Spawn:

Random angle

Positioned outside screen perimeter

Move straight toward center

If enemy touches player → GAME_OVER.

12. Wave System
Wave Ends When
spawnedThisWave == totalEnemies
AND enemiesAlive == 0

Then:

Enter WAVE_BREAK

After delay → next wave

13. Wave Scaling (Corrected Increasing-Rate Model)
Growth Formula
growthRate = waveGrowthBase + (waveIndex - 1) * waveGrowthStep
nextWaveCount = round(prevWaveCount * (1 + growthRate))
Recommended Defaults
baseWaveCount = 25
waveGrowthBase = 0.10
waveGrowthStep = 0.02

Produces accelerating exponential growth.

14. Infinite Scaling Rule

Game supports infinite waves.

However performance caps exist:

maxEnemiesAlive
maxProjectilesAlive
Scaling Policy

If count scaling is constrained by caps:

Freeze enemy count growth

Continue scaling via:

Enemy HP multiplier

Enemy speed multiplier

Big enemy probability

Spawn pressure (until min interval)

This ensures infinite progression without browser meltdown.

15. Continuous Burst Spawning
Wave Progress
progress = 1 - (enemiesLeft / totalEnemies)
Burst Size
minPct = lerp(0.01, 0.002, progress)
maxPct = lerp(0.03, 0.01, progress)

burstPct = random(minPct, maxPct)
burstCount = clamp(floor(totalEnemies * burstPct), 1, enemiesLeft)

Early wave → larger bursts
Late wave → smaller bursts

Spawn Speed Scaling
spawnGrowthRate = spawnGrowthBase + (waveIndex - 1) * spawnGrowthStep
spawnSpeedMultiplier *= (1 + spawnGrowthRate)

burstInterval = max(
  minBurstIntervalMs,
  baseBurstIntervalMs / spawnSpeedMultiplier
)
16. Enemy Composition Scaling
pBig = min(
  pBigStart + waveIndex * pBigIncreasePerWave,
  pBigMax
)

pSmall = 1 - pMediumBase - pBig

Defaults:

pMediumBase = 0.25
pBigStart = 0.00
pBigIncreasePerWave = 0.001
pBigMax = 0.12
17. Leveling System
Kill Scaling Formula
growthRate = levelGrowthBase + (level - 1) * levelGrowthStep
nextKillsRequired = round(prevKillsRequired * (1 + growthRate))

Defaults:

levelGrowthBase = 0.15
levelGrowthStep = 0.03
Level-Up Flow

When:

totalKills >= killsRequired

Then:

Increment level

Queue level-up

State → LEVEL_UP

Pause all movement, spawning, collision

On selection:

LEVEL_UP → RUNNING

Multiple level-ups are processed sequentially.

18. Ability System
Rules

Max 2 abilities

No duplicates

Each ability has tiers

Tier starts at 1

If:

<2 abilities → offer new abilities

2 abilities → offer upgrades only

19. Ability Tier Scaling Model
tierGrowthRate = abilityGrowthBase + (tier - 1) * abilityGrowthStep
upgradeMultiplier = (1 + tierGrowthRate)
Machine Gun
fireIntervalMs = max(
  minFireIntervalMs,
  fireIntervalMs / upgradeMultiplier
)
Shotgun
pelletCount = round(basePelletCount * upgradeMultiplier)
spreadAngle = baseSpreadAngle * upgradeMultiplier

Each pellet:

Independent projectile

Independent collision

Damage = 1

Bazooka
explosionRadius = baseExplosionRadius * upgradeMultiplier

Deals 1 damage to all enemies inside radius.

No falloff.

20. Collision System

Uniform hash grid.

Rules

Rebuilt every frame

Only enemies inserted

Projectiles query 3×3 neighborhood

Grid cleared each frame

Target complexity: O(n)

21. Object Pooling

Pools required:

Enemies

Projectiles

Explosions

No per-frame allocations.

Removal via swap-remove.

22. Hard Caps

If:

aliveEnemies >= maxEnemiesAlive

→ Pause spawning.

If:

activeProjectiles >= maxProjectilesAlive

→ Skip firing event.

23. Watchdog Safety Throttle

If:

frameTime > maxFrameTimeMs
for watchdogFrames consecutive frames

Then temporarily:

Halve burstPct range

Increase burstIntervalMs

Auto-recovers when stable.

24. Control Panel Config Schema
const config = {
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
}

Restart required to apply changes.

Optional: JSON import/export.

25. Restart Flow

On GAME_OVER → BOOT:

Reset:

Wave number

Spawn multipliers

Player stats

Abilities

Pools

Kill counters

Persist:

Config values

No meta-progression in MVP.

26. Acceptance Criteria

Game is complete when:

Player fixed at center

Desktop + mobile aiming works

3 enemy types exist

Burst spawning works

Scaling uses corrected increasing-rate model

Infinite waves supported

Leveling works

Ability tier system works

Pause on level-up works

Spatial grid implemented

Object pooling implemented

Hard caps enforced

Watchdog implemented

Control panel works

Deploys successfully to Netlify