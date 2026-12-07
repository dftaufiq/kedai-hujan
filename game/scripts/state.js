// KEDAI HUJAN — the story state machine. One puzzle chain, driven by memory:
// light the stove -> hear the song -> open the tin with the key -> cook in the
// song's order, chili last -> serve. Chili too early ruins the soup.
export const STAGES = ['cold', 'stove', 'radio', 'tin', 'cooking', 'served', 'ruined'];

export const STAGE_ORDER = { cold: 0, stove: 1, radio: 2, tin: 3, cooking: 4, served: 5, ruined: 0 };

export class GameState {
  constructor() {
    this.stage = 'cold';
    this.selectedItem = null;
    this.keySpent = false;
    this.chiliSpent = false;
    this.ruined = false;
    this.listeners = new Set();
  }

  onChange(listener) { this.listeners.add(listener); }

  setStage(stage) {
    this.stage = stage;
    for (const listener of this.listeners) listener(this);
  }

  // The stove lights only from the cold stall. Lighting it is step one.
  lightStove() {
    if (this.stage !== 'cold') return 'already-lit';
    this.setStage('stove');
    return 'lit';
  }

  // The radio only sings once the stove is warm; a cold song feeds no one.
  playRadio() {
    if (this.stage === 'cold') return 'too-cold';
    if (this.stage !== 'stove') return 'already-played';
    this.setStage('radio');
    return 'playing';
  }

  // The tin opens only with the Brass Key, and only after the song is heard.
  openTin() {
    if (this.stage === 'cold' || this.stage === 'stove') return 'too-early';
    if (this.stage !== 'radio') return 'already-open';
    this.keySpent = true;
    this.setStage('tin');
    return 'opened';
  }

  // Cooking reads the recipe: chili goes in last, after the tin is open.
  cookPot() {
    if (this.stage !== 'tin') return 'not-ready';
    this.setStage('cooking');
    return 'cooking';
  }

  // Serving a properly cooked pot wins the game.
  serveBowl() {
    if (this.stage !== 'cooking') return 'not-ready';
    this.chiliSpent = true;
    this.setStage('served');
    return 'served';
  }

  // Chili thrown in before the recipe is read burns the memory out of the soup.
  addChiliEarly() {
    if (this.stage === 'tin' || this.stage === 'cooking' || this.stage === 'served') return 'too-late';
    if (this.ruined) return 'already-ruined';
    this.ruined = true;
    this.chiliSpent = true;
    this.setStage('ruined');
    return 'ruined';
  }

  // Start the pot again after a ruined soup.
  restartPot() {
    this.ruined = false;
    this.chiliSpent = false;
    this.setStage('cold');
  }

  resetAll() {
    this.stage = 'cold';
    this.selectedItem = null;
    this.keySpent = false;
    this.chiliSpent = false;
    this.ruined = false;
    for (const listener of this.listeners) listener(this);
  }

  // The recipe has 4 steps (stove, song, tin, cook-then-serve); serving
  // completes step 4, so the pill never reads past 4 (served is not a 5th step).
  get recipeStep() {
    return Math.min(STAGE_ORDER[this.stage] ?? 0, 4);
  }

  get isWon() { return this.stage === 'served'; }
}
