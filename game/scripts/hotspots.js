// KEDAI HUJAN — the three usable hotspots. Each one is a real button over the
// painted scene: a dashed amber glow, a name label, and a hint on hover, with a
// pointer cursor that says what answers back. Each hotspot does one story job.
export const HOTSPOT_LABELS = {
  stove: {
    cold: ['THE COLD STOVE', 'click to light it'],
    stove: ['THE LIT STOVE', 'the pot is warming'],
    radio: ['THE LIT STOVE', 'the pot is warming'],
    tin: ['THE SIMMERING POT', 'click to cook the soup'],
    cooking: ['THE SINGING POT', 'click to serve Darman'],
    served: ['THE EMPTY POT', 'soup served'],
    ruined: ['THE RUINED POT', 'click to start again'],
  },
  radio: {
    cold: ['THE OLD RADIO', 'click to listen'],
    stove: ['THE OLD RADIO', 'click to listen'],
    radio: ['THE OLD RADIO', 'playing her song'],
    tin: ['THE OLD RADIO', 'playing her song'],
    cooking: ['THE OLD RADIO', 'playing her song'],
    served: ['THE OLD RADIO', 'playing her song'],
    ruined: ['THE OLD RADIO', 'silent again'],
  },
  tin: {
    cold: ['LOCKED RECIPE TIN', 'needs the Brass Key'],
    stove: ['LOCKED RECIPE TIN', 'needs the Brass Key'],
    radio: ['LOCKED RECIPE TIN', 'needs the Brass Key'],
    tin: ['MAMA\u2019S RECIPE', 'read it: chili last'],
    cooking: ['MAMA\u2019S RECIPE', 'read it: chili last'],
    served: ['MAMA\u2019S RECIPE', 'read it: chili last'],
    ruined: ['LOCKED RECIPE TIN', 'needs the Brass Key'],
  },
};

export class Hotspots {
  constructor(state, sound) {
    this.state = state;
    this.sound = sound;
    this.stoveButton = document.getElementById('hotspot-stove');
    this.radioButton = document.getElementById('hotspot-radio');
    this.tinButton = document.getElementById('hotspot-tin');
    // Clicks are bound once, in render.js, so each outcome is reported exactly once.
  }

  onStove() {
    const stage = this.state.stage;
    if (stage === 'cold') {
      this.state.lightStove();
      this.sound.playChime();
      return 'stoveLit';
    }
    if (stage === 'tin') {
      this.state.cookPot();
      this.sound.playChime();
      return 'potCooking';
    }
    if (stage === 'cooking') {
      this.state.serveBowl();
      this.sound.playServed();
      return 'served';
    }
    if (stage === 'ruined') {
      this.state.restartPot();
      return 'restarted';
    }
    return 'nothing';
  }

  onRadio() {
    const result = this.state.playRadio();
    if (result === 'too-cold') return 'tooColdForRadio';
    if (result === 'playing') {
      this.sound.playJingle();
      return 'radioOn';
    }
    return 'nothing';
  }

  onTin() {
    const stage = this.state.stage;
    if (stage === 'cold' || stage === 'stove') return 'tooEarlyForTin';
    if (stage === 'radio') {
      if (this.state.selectedItem !== 'key') return 'selectKeyFirst';
      this.state.openTin();
      this.sound.playChime();
      return 'tinOpened';
    }
    return 'nothing';
  }

  // Labels, hints and used/locked marks follow the story stage.
  render() {
    const stage = this.state.stage;
    this.renderHotspot(this.stoveButton, 'stove', stage);
    this.renderHotspot(this.radioButton, 'radio', stage);
    this.renderHotspot(this.tinButton, 'tin', stage);
  }

  renderHotspot(button, name, stage) {
    const [label, hint] = HOTSPOT_LABELS[name][stage] ?? HOTSPOT_LABELS[name].cold;
    button.querySelector('.hotspot-label').textContent = label;
    button.querySelector('.hotspot-hint').textContent = hint;
    const used =
      (name === 'stove' && stage !== 'cold' && stage !== 'ruined') ||
      (name === 'radio' && ['radio', 'tin', 'cooking', 'served'].includes(stage)) ||
      (name === 'tin' && ['tin', 'cooking', 'served'].includes(stage));
    button.classList.toggle('used', used);
    button.classList.toggle('locked', name === 'tin' && (stage === 'cold' || stage === 'stove'));
  }
}
