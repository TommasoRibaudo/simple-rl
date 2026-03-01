// Game state management
import { GameState } from './config.js';

export class GameStateManager {
  constructor() {
    this.currentState = GameState.BOOT;
    this.previousState = null;
  }

  setState(newState) {
    if (this.currentState !== newState) {
      this.previousState = this.currentState;
      this.currentState = newState;
      console.log(`Game state changed: ${this.previousState} -> ${this.currentState}`);
      
      // Trigger state change events
      this.onStateChange?.(this.currentState, this.previousState);
    }
  }

  isState(state) {
    return this.currentState === state;
  }

  isRunning() {
    return this.currentState === GameState.RUNNING;
  }

  isPaused() {
    return this.currentState === GameState.LEVEL_UP || 
           this.currentState === GameState.GAME_OVER;
  }

  // Callback for state changes
  onStateChange = null;
}

// Global game state instance
export const gameState = new GameStateManager();