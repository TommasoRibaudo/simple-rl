// Main entry point for the game
import { game } from './game.js';
import { player } from './player.js';
import { gameState } from './state.js';
import { GameState } from './config.js';
import { ui } from './ui.js';
import { updateInputFromMouse, updateInputFromTouch } from './input.js';

console.log('Minimal Incremental Roguelike starting...');

// Get canvas and context
const canvas = document.getElementById('gameCanvas');

// Set initial canvas size with devicePixelRatio scaling
function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    
    // Set display size (css pixels)
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
    
    // Set actual size in memory (scaled for device pixel ratio)
    canvas.width = Math.floor(rect.width * dpr);
    canvas.height = Math.floor(rect.height * dpr);
    
    console.log(`Canvas resized: ${canvas.width}x${canvas.height} (dpr: ${dpr})`);
    
    // Update player position to center
    if (player) {
        player.x = canvas.width / (2 * dpr);
        player.y = canvas.height / (2 * dpr);
    }
}

// Initialize game
function initGame() {
    // Initial resize
    resizeCanvas();
    
    // Set up event listeners
    window.addEventListener('resize', resizeCanvas);
    canvas.addEventListener('mousemove', (e) => updateInputFromMouse(e, canvas));
    canvas.addEventListener('touchmove', (e) => updateInputFromTouch(e, canvas), { passive: false });
    canvas.addEventListener('touchstart', (e) => updateInputFromTouch(e, canvas), { passive: false });
    
    // Remove loading message
    document.getElementById('loading').style.display = 'none';
    
    // Initialize UI
    ui.init();
    
    // Initialize game
    game.init(canvas);
    
    // Start in RUNNING state
    gameState.setState(GameState.RUNNING);
    
    console.log('Game initialized successfully');
}

// Start game when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGame);
} else {
    initGame();
}

// Export for debugging
window.game = game;
window.player = player;
window.gameState = gameState;