# Implementation Tasks

## Phase 1: Project Setup & Foundation

- [ ] 1.1 Create GitHub repository and connect to Netlify
  - [x] 1.1.1 Create new GitHub repository
  - [x] 1.1.2 Connect repository to Netlify
  - [x] 1.1.3 Configure Netlify build settings (build command: npm run build, publish directory: dist/)
  - [x] 1.1.4 Verify successful initial deployment

- [x] 1.2 Set up project structure and base files
  - [x] 1.2.1 Create base directory structure with all required files
  - [x] 1.2.2 Implement HTML file with canvas element
  - [x] 1.2.3 Implement CSS for basic styling
  - [x] 1.2.4 Set up devicePixelRatio scaling for canvas
  - [x] 1.2.5 Implement resize handler

## Phase 2: Core Engine Systems

- [ ] 2.1 Implement game state machine
  - [ ] 2.1.1 Define states: BOOT, RUNNING, WAVE_BREAK, LEVEL_UP, GAME_OVER
  - [ ] 2.1.2 Implement state transitions
  - [ ] 2.1.3 Ensure updates stop in LEVEL_UP and GAME_OVER states

- [ ] 2.2 Implement main game loop
  - [ ] 2.2.1 Set up requestAnimationFrame loop
  - [ ] 2.2.2 Implement delta time measurement
  - [ ] 2.2.3 Integrate performance watchdog hook
  - [ ] 2.2.4 Call update/render only in RUNNING state

- [ ] 2.3 Implement input abstraction system
  - [ ] 2.3.1 Create unified input model { x, y }
  - [ ] 2.3.2 Implement mouse input listener
  - [ ] 2.3.3 Implement touch input listener
  - [ ] 2.3.4 Create getAimAngle() helper function
  - [ ] 2.3.5 Ensure no system directly references input devices

## Phase 3: Core Gameplay Systems

- [ ] 3.1 Implement player system
  - [ ] 3.1.1 Fix player at canvas center
  - [ ] 3.1.2 Implement aimAngle tracking from input
  - [ ] 3.1.3 Implement auto-fire timer
  - [ ] 3.1.4 Track player stats: level, totalKills, killsRequired
  - [ ] 3.1.5 Implement abilities array (max 2)

- [ ] 3.2 Implement projectile system
  - [ ] 3.2.1 Create projectile object pool
  - [ ] 3.2.2 Define projectile properties: position, velocity, radius, lifetime
  - [ ] 3.2.3 Implement projectile movement update
  - [ ] 3.2.4 Implement lifetime-based removal
  - [ ] 3.2.5 Remove projectiles on out-of-bounds
  - [ ] 3.2.6 Remove projectiles on collision

- [ ] 3.3 Implement enemy system
  - [ ] 3.3.1 Create enemy object pool
  - [ ] 3.3.2 Implement enemy spawning at random angles off-screen
  - [ ] 3.3.3 Implement movement toward center
  - [ ] 3.3.4 Create 3 enemy types: small, medium, big
  - [ ] 3.3.5 Implement HP handling for enemies
  - [ ] 3.3.6 Trigger GAME_OVER on enemy-player contact

## Phase 4: Wave System & Scaling

- [ ] 4.1 Implement wave system
  - [ ] 4.1.1 Track wave state: currentWave, totalEnemies, spawnedThisWave, aliveEnemies
  - [ ] 4.1.2 Implement wave end condition (spawnedThisWave == totalEnemies AND aliveEnemies == 0)
  - [ ] 4.1.3 Implement WAVE_BREAK delay between waves

- [ ] 4.2 Implement exponential increasing-rate wave scaling
  - [ ] 4.2.1 Implement growth formula: growthRate = waveGrowthBase + (waveIndex - 1) * waveGrowthStep
  - [ ] 4.2.2 Implement nextWaveCount calculation: round(prevWaveCount * (1 + growthRate))
  - [ ] 4.2.3 Verify accelerating growth pattern
  - [ ] 4.2.4 Cap enemy count growth when performance caps are hit

- [ ] 4.3 Implement continuous burst spawning
  - [ ] 4.3.1 Implement progress-based burst scaling: progress = 1 - (enemiesLeft / totalEnemies)
  - [ ] 4.3.2 Implement dynamic burstPct calculation with lerp
  - [ ] 4.3.3 Implement spawn speed multiplier per wave
  - [ ] 4.3.4 Implement min burst interval clamp

- [ ] 4.4 Implement enemy composition scaling
  - [ ] 4.4.1 Implement probability model: pSmall, pMedium, pBig
  - [ ] 4.4.2 Increase pBig per wave with pBigIncreasePerWave
  - [ ] 4.4.3 Clamp pBig to pBigMax

## Phase 5: Leveling & Abilities System

- [ ] 5.1 Implement leveling system
  - [ ] 5.1.1 Track kills and implement kill counting
  - [ ] 5.1.2 Implement exponential increasing-rate scaling for kills required
  - [ ] 5.1.3 Trigger LEVEL_UP state when kills >= killsRequired
  - [ ] 5.1.4 Queue multiple level-ups for sequential processing

- [ ] 5.2 Implement LEVEL_UP pause handling
  - [ ] 5.2.1 Freeze movement during LEVEL_UP
  - [ ] 5.2.2 Freeze spawning during LEVEL_UP
  - [ ] 5.2.3 Freeze collision during LEVEL_UP
  - [ ] 5.2.4 Resume cleanly after ability selection

- [ ] 5.3 Implement ability system core
  - [ ] 5.3.1 Enforce max 2 abilities rule
  - [ ] 5.3.2 Prevent duplicate abilities
  - [ ] 5.3.3 Implement ability tier system (starts at 1)
  - [ ] 5.3.4 Offer new abilities when <2 abilities owned
  - [ ] 5.3.5 Offer upgrades only when 2 abilities owned

- [ ] 5.4 Implement Machine Gun ability
  - [ ] 5.4.1 Reduce fireIntervalMs per tier
  - [ ] 5.4.2 Clamp to minFireIntervalMs
  - [ ] 5.4.3 Apply exponential tier scaling

- [ ] 5.5 Implement Shotgun ability
  - [ ] 5.5.1 Spawn multiple pellets per shot
  - [ ] 5.5.2 Apply spread angle to pellets
  - [ ] 5.5.3 Ensure pellets are independent projectiles
  - [ ] 5.5.4 Scale pelletCount and spread with tier

- [ ] 5.6 Implement Bazooka ability
  - [ ] 5.6.1 Create explosion on impact
  - [ ] 5.6.2 Scale explosion radius with tier
  - [ ] 5.6.3 Deal 1 damage to all enemies in radius
  - [ ] 5.6.4 No falloff damage implementation

## Phase 6: Performance Systems (Critical)

- [ ] 6.1 Implement object pooling
  - [ ] 6.1.1 Create generic pool manager
  - [ ] 6.1.2 Create enemy pool
  - [ ] 6.1.3 Create projectile pool
  - [ ] 6.1.4 Create explosion pool
  - [ ] 6.1.5 Use swap-remove for deletion
  - [ ] 6.1.6 Ensure no per-frame allocations

- [ ] 6.2 Implement spatial hash grid collision system
  - [ ] 6.2.1 Implement uniform grid with cell size ≈ 2× max radius
  - [ ] 6.2.2 Insert enemies into grid each frame
  - [ ] 6.2.3 Projectiles query 3×3 neighborhood
  - [ ] 6.2.4 Clear grid each frame
  - [ ] 6.2.5 Target O(n) complexity

- [ ] 6.3 Implement hard performance caps
  - [ ] 6.3.1 Enforce maxEnemiesAlive cap
  - [ ] 6.3.2 Enforce maxProjectilesAlive cap
  - [ ] 6.3.3 Pause spawning when enemy cap reached
  - [ ] 6.3.4 Skip firing when projectile cap reached

- [ ] 6.4 Implement watchdog safety throttle
  - [ ] 6.4.1 Track frame time
  - [ ] 6.4.2 If frameTime > maxFrameTimeMs for X consecutive frames:
    - [ ] 6.4.2.1 Halve burstPct range
    - [ ] 6.4.2.2 Increase burstIntervalMs
  - [ ] 6.4.3 Implement auto-recovery when stable

## Phase 7: Rendering System

- [ ] 7.1 Implement rendering rules
  - [ ] 7.1.1 Use single canvas only
  - [ ] 7.1.2 Use primitive shapes only (circles, rectangles)
  - [ ] 7.1.3 Avoid gradients and shadows
  - [ ] 7.1.4 Minimize context state changes
  - [ ] 7.1.5 Apply devicePixelRatio scaling correctly

## Phase 8: Control Panel & UI

- [ ] 8.1 Implement control panel overlay UI
  - [ ] 8.1.1 Create toggleable panel
  - [ ] 8.1.2 Implement editable config fields for all categories:
    - [ ] 8.1.2.1 Wave settings
    - [ ] 8.1.2.2 Spawn settings
    - [ ] 8.1.2.3 Composition settings
    - [ ] 8.1.2.4 Enemy settings
    - [ ] 8.1.2.5 Ability settings
    - [ ] 8.1.2.6 Performance settings
  - [ ] 8.1.3 Add Restart button
  - [ ] 8.1.4* Optional: Implement JSON import/export

## Phase 9: Restart & Reset Flow

- [ ] 9.1 Implement GAME_OVER → BOOT reset flow
  - [ ] 9.1.1 Reset wave number
  - [ ] 9.1.2 Reset spawn multipliers
  - [ ] 9.1.3 Reset player stats
  - [ ] 9.1.4 Reset abilities
  - [ ] 9.1.5 Reset pools
  - [ ] 9.1.6 Reset kill counters
  - [ ] 9.1.7 Persist config values

## Phase 10: Final Validation & Deployment

- [ ] 10.1 Validate core gameplay functionality
  - [ ] 10.1.1 Player fixed at center
  - [ ] 10.1.2 Desktop + mobile aiming works
  - [ ] 10.1.3 3 enemy types exist and function
  - [ ] 10.1.4 Continuous burst spawning works
  - [ ] 10.1.5 Increasing-rate scaling verified

- [ ] 10.2 Validate progression systems
  - [ ] 10.2.1 Infinite waves supported
  - [ ] 10.2.2 Leveling pauses game correctly
  - [ ] 10.2.3 Ability tiers work as designed

- [ ] 10.3 Validate performance systems
  - [ ] 10.3.1 Spatial grid collision working
  - [ ] 10.3.2 Object pooling verified
  - [ ] 10.3.3 Hard caps enforced
  - [ ] 10.3.4 Watchdog implemented

- [ ] 10.4 Validate UI and deployment
  - [ ] 10.4.1 Control panel functional
  - [ ] 10.4.2 Game deploys successfully to Netlify
  - [ ] 10.4.3 Final smoke test on desktop and mobile