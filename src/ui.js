// User interface system
export class UI {
  constructor() {
    this.elements = {};
    this.controlPanelVisible = false;
  }

  init() {
    // Create UI elements
    this.createStatsDisplay();
    this.createControlPanel();
    this.createGameOverScreen();
  }

  createStatsDisplay() {
    // Stats display will be created here
    // Shows wave, level, kills, etc.
  }

  createControlPanel() {
    // Control panel for game balancing
    // Will contain editable config fields
  }

  createGameOverScreen() {
    // Game over screen
  }

  updateStats(wave, level, kills, killsRequired) {
    // Update displayed stats
    console.log(`Wave: ${wave}, Level: ${level}, Kills: ${kills}/${killsRequired}`);
  }

  showControlPanel() {
    this.controlPanelVisible = true;
    console.log('Control panel shown');
  }

  hideControlPanel() {
    this.controlPanelVisible = false;
    console.log('Control panel hidden');
  }

  toggleControlPanel() {
    this.controlPanelVisible = !this.controlPanelVisible;
    console.log(`Control panel ${this.controlPanelVisible ? 'shown' : 'hidden'}`);
  }

  showGameOver() {
    console.log('Game Over!');
  }
}

export const ui = new UI();