Minimal Incremental Roguelike — Unified MVP Requirements Document
1. Purpose

Build the smallest viable incremental roguelike playable in browser.

Core fantasy:

Player is a fixed turret at center.

Enemies stream toward it.

Player auto-fires.

Waves escalate exponentially.

Player chooses 2 abilities max and upgrades them.

Endless run.

Deployment target:

Web (desktop + mobile browsers)

Netlify free tier

GitHub → Netlify CI

2. Tech Stack
Runtime

Vanilla HTML + CSS + JavaScript

Single <canvas> element

No runtime framework required

Optional:

Vite for dev/build (outputs static files)

3. Game Overview
Core Loop

Wave starts.

Enemies spawn in bursts over time.

Player auto-fires.

Enemies walk to center.

If enemy touches center → Game Over.

If wave budget is fully spawned AND all enemies are dead → next wave.

Kills accumulate → level-ups pause game.

Choose ability or upgrade.

Resume.

Endless.

4. Player

Fixed at exact screen center.

Cannot move.

Has:

aimAngle

fireIntervalMs

ability list (max 2)

level

totalKills

killsRequiredForNextLevel

alive boolean

Controls
Desktop

Mouse position determines aim direction.
aimAngle = angle(center → mouse)

Mobile

Touch position determines aim direction.
On touchmove → update aimAngle

5. Shooting
Base Behavior

Auto-fires at fireIntervalMs.

Fires projectiles toward aimAngle.

Projectile Model

Projectiles have:

position

velocity

radius

lifetime

Damage is internally 1 per hit.

Removed on hit or out of bounds.

6. Enemies

All enemies:

Spawn at random angle around outer screen perimeter.

Move straight toward center at constant velocity.

On contact with player radius → Game Over.

Enemy Types
Type	HP	Speed
Small	1	Fast
Medium	configurable (default 3)	Medium
Big	configurable (default 8)	Slow

HP and speed editable via control panel.

7. Waves

Waves are defined by a total enemy budget, not time.

Wave ends when:

spawnedThisWave == waveTotalEnemies

AND aliveEnemies == 0

Short breather between waves (configurable).

8. Wave Scaling (Exponential Increasing Rate Rule)

Growth rate increases per wave:

Wave growth percentages:
100%, 105%, 110%, 115%, 120%, ...

Let:

baseWaveCount = configurable
growthBase = 100%
growthStep = 5%

waveCount[1] = baseWaveCount

For wave w → w+1:

growthPct = 1.00 + (w-1)*0.05
waveCount[w+1] = round(waveCount[w] * (1 + growthPct))

This produces accelerating growth.

9. Continuous Burst Spawning System

Enemies spawn as a continuous stream of bursts.

Burst Model

Define:

totalEnemies = waveCount[currentWave]
enemiesLeft = totalEnemies - spawnedThisWave
progress = 1 - (enemiesLeft / totalEnemies)

Burst percentage range adapts over wave progress:

minPct = lerp(0.01, 0.002, progress)
maxPct = lerp(0.03, 0.01, progress)

burstPct = random(minPct, maxPct)
burstCount = clamp(floor(totalEnemies * burstPct), 1, enemiesLeft)

This ensures:

Early wave = larger bursts

Late wave = smaller bursts

Always ≤ enemiesLeft

Always ≥ 1

Burst Timing

Bursts occur at intervals.

baseBurstIntervalMs = configurable
minBurstIntervalMs = configurable

Spawn speed increases each wave using same exponential rule:

spawnSpeedMultiplier grows per wave
burstIntervalMs = max(minBurstIntervalMs, baseBurstIntervalMs / spawnSpeedMultiplier)

This causes:

Later waves = faster bursts

Hard floor prevents infinite spam

10. Enemy Composition Scaling

Enemy type determined at spawn.

pBig starts at 0%.

Each wave:
pBig += 0.1% (configurable)
pBig ≤ pBigMax

pMedium = configurable base (e.g. 25%)
pSmall = 1 - pBig - pMedium

This causes big enemies to slowly emerge over waves.

11. Leveling System

Level starts at 1.

Level-up when totalKills ≥ killsRequiredForNextLevel.

Kill requirement scaling uses same exponential increasing rule.

baseKillsToLevel2 = configurable

killsRequired[2] = baseKillsToLevel2

For level L → L+1:

growthPct = 1.00 + (L-2)*0.05
killsRequired[L+1] = round(killsRequired[L] * (1 + growthPct))

12. Abilities

Player can own maximum 2 abilities.

On level-up:

If player owns <2 abilities → choose 1 of 3.

If player owns 2 → choose upgrade of owned ones only.

No swapping allowed.

Game pauses during selection.

13. Ability Definitions
Machine Gun

Effect: reduce fireIntervalMs.

Scaling:
fireIntervalMs = max(minFireIntervalMs,
fireIntervalMs / (1 + growthPctForUpgrade))

minFireIntervalMs required (configurable).

Shotgun

Each firing event spawns multiple pellets.

Stats:

pelletCount

spreadAngle

Upgrade:
pelletCount *= (1 + growthPct)
spreadAngle *= (1 + growthPct)

Each pellet:

separate projectile

separate collision

each hit deals 1 damage

Bazooka

Projectile explodes on impact.

Explosion:

radius increases per upgrade

deals normal projectile damage (1) to all enemies inside radius

no falloff required

14. Level-Up State Handling

When level-up triggers:

Game state → LEVEL_UP

Everything stops:

Enemy movement

Projectile movement

Spawn timers

Collision checks

On ability selection:

Resume exactly where paused.

If multiple level-ups triggered:

Queue and process sequentially.

15. Performance Requirements (Critical)

This game must be highly efficient.

Required Optimizations
1. Object Pooling

No per-frame allocations.

Pool:

Enemies

Projectiles

Explosions (if used)

Use swap-remove deletion in arrays.

2. Spatial Partitioning

Implement uniform grid (hash grid).

Cell size ≈ 2× max entity radius.

Process:

Insert enemies into grid.

Projectiles query nearby cells only.

Avoid full O(n*m) collision.

Target practical complexity ≈ O(n).

3. Hard Caps

Must include:

maxEnemiesAlive

maxProjectilesAlive

If cap reached:

Pause spawning

Skip firing event

4. Watchdog Safety Throttle

If frame time > maxFrameTimeMs
for X consecutive frames:

Temporarily:

halve burstPct range

increase burstIntervalMs

Protects mobile browsers from meltdown.

5. Rendering

Single canvas

Shape-only drawing

Avoid excessive context state switching

No heavy effects

16. Control Panel (Balancing Interface)

Toggleable overlay.

Editable fields:

Wave:

baseWaveCount

baseBurstIntervalMs

minBurstIntervalMs

Scaling:

growthBase

growthStep

Composition:

pMediumBase

pBigStart

pBigIncreasePerWave

pBigMax

Enemy:

HP + speed per type

Abilities:

baseFireIntervalMs

minFireIntervalMs

basePelletCount

baseSpread

baseExplosionRadius

Performance:

maxEnemiesAlive

maxProjectilesAlive

maxFrameTimeMs

Restart button required to apply changes.

Optional:
Export/Import JSON config.

17. Game States

BOOT
RUNNING
WAVE_BREAK
LEVEL_UP
GAME_OVER

18. Deployment (Netlify)
GitHub CI

Push to main triggers deploy.

Netlify connected to repo.

If using Vite:

Build command: npm run build

Publish: dist/

Domain

Default .netlify.app domain.

19. Acceptance Criteria

Game is complete when:

Player fixed at center.

Aiming works on desktop + mobile.

Projectiles spawn and move.

3 enemy types exist.

Continuous burst spawning works.

Wave scaling uses increasing-rate rule.

Leveling scaling uses same rule.

Ability selection and upgrade works.

Game pauses correctly on level-up.

Spatial grid collision implemented.

Object pooling used.

Hard caps prevent meltdown.

Control panel adjusts core parameters.

Deploys successfully to Netlify.