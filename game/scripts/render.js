// KEDAI HUJAN — render entry point. Wires state, dialogue, inventory,
// hotspots and sound together, paints each story stage onto the DOM, and
// honours ?shot=cover|stove|radio|win|wrong so screenshots can be taken of
// each real game state.
import { GameState } from './state.js';
import { lineForStage, objectiveForStage, TOASTS } from './dialogue.js';
import { Inventory } from './inventory.js';
import { Hotspots } from './hotspots.js';
import { SoundBank } from './sound.js';

const SHOT_STAGES = {
  cover: 'cold',
  stove: 'stove',
  radio: 'radio',
  win: 'served',
  wrong: 'ruined',
};

const state = new GameState();
const sound = new SoundBank();
const inventory = new Inventory(state);
const hotspots = new Hotspots(state, sound);

const stageElement = document.getElementById('stage');
const speakerElement = document.getElementById('dialogue-speaker');
const lineElement = document.getElementById('dialogue-line');
const objectiveElement = document.getElementById('objective');
const progressElement = document.getElementById('recipe-progress');
const lyricElement = document.getElementById('lyric');
const recipeElement = document.getElementById('recipe-card');
const endCard = document.getElementById('end-card');
const endTitle = document.getElementById('end-title');
const endText = document.getElementById('end-text');
const toastElement = document.getElementById('toast');
const soundToggle = document.getElementById('sound-toggle');
let toastTimer = 0;

export function showToast(message) {
  toastElement.textContent = message;
  toastElement.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastElement.classList.remove('show'), 3600);
}

function applyStage() {
  const stage = state.stage;
  stageElement.dataset.stage = stage;
  const { speaker, line } = lineForStage(stage);
  speakerElement.textContent = speaker;
  lineElement.textContent = line;
  objectiveElement.textContent = objectiveForStage(stage);
  progressElement.textContent = `RECIPE ${state.recipeStep} / 4`;
  // The lyric and recipe cards are clues for the middle of the puzzle; once
  // the end card shows (served or ruined) they only clutter it, so they hide
  // — and the name tags go with them, so the end card never covers a name.
  const endShown = stage === 'served' || stage === 'ruined';
  lyricElement.hidden = endShown || (stage !== 'radio' && stage !== 'tin' && stage !== 'cooking');
  recipeElement.hidden = endShown || (stage !== 'tin' && stage !== 'cooking');
  document.getElementById('name-nara').hidden = endShown;
  document.getElementById('name-darman').hidden = endShown;
  endCard.hidden = stage !== 'served' && stage !== 'ruined';
  if (stage === 'served') {
    endTitle.textContent = 'THAT\u2019S HOME.';
    endText.textContent = 'Darman finishes the bowl, rain on the tin roof, and for a moment the stall is warm again.';
  }
  if (stage === 'ruined') {
    endTitle.textContent = 'TOO HOT. NO MEMORY.';
    endText.textContent = 'The chili went in before the recipe was read. Start the pot again \u2014 and read before you throw.';
  }
  hotspots.render();
  inventory.render();
}

function handleOutcome(outcome) {
  if (outcome === 'stoveLit') showToast(TOASTS.stoveLit);
  else if (outcome === 'radioOn') showToast(TOASTS.radioOn);
  else if (outcome === 'tinOpened') showToast(TOASTS.tinOpened);
  else if (outcome === 'tooColdForRadio') showToast(TOASTS.tooColdForRadio);
  else if (outcome === 'tooEarlyForTin') showToast(TOASTS.tooEarlyForTin);
  else if (outcome === 'selectKeyFirst') showToast(TOASTS.selectKeyFirst);
  else if (outcome === 'potCooking') showToast(TOASTS.potCooking);
  else if (outcome === 'served') showToast(TOASTS.served);
  else if (outcome === 'chili-early') showToast(TOASTS.ruined);
}

// Hotspot clicks flow through here so every outcome shows a toast.
const stoveButton = document.getElementById('hotspot-stove');
const radioButton = document.getElementById('hotspot-radio');
const tinButton = document.getElementById('hotspot-tin');
stoveButton.addEventListener('click', () => handleOutcome(hotspots.onStove()));
radioButton.addEventListener('click', () => handleOutcome(hotspots.onRadio()));
tinButton.addEventListener('click', () => handleOutcome(hotspots.onTin()));
document.getElementById('inv-chili').addEventListener('click', () => {
  // Inventory already applied the chili outcome; surface it as a toast.
  if (state.stage === 'ruined') showToast(TOASTS.ruined);
});
document.getElementById('play-again').addEventListener('click', () => {
  state.resetAll();
  applyStage();
});

soundToggle.addEventListener('click', () => {
  sound.setEnabled(!sound.enabled);
  soundToggle.textContent = sound.enabled ? 'SOUND ON' : 'SOUND OFF';
  soundToggle.setAttribute('aria-pressed', String(sound.enabled));
});

state.onChange(applyStage);

// Screenshot states: jump straight to a real, reachable stage.
const shot = new URLSearchParams(window.location.search).get('shot');
if (shot && SHOT_STAGES[shot]) {
  const target = SHOT_STAGES[shot];
  if (target === 'stove') state.setStage('stove');
  if (target === 'radio') { state.keySpent = false; state.setStage('radio'); }
  if (target === 'served') { state.keySpent = true; state.chiliSpent = true; state.setStage('served'); }
  if (target === 'ruined') { state.ruined = true; state.chiliSpent = true; state.setStage('ruined'); }
}
applyStage();
