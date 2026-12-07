// KEDAI HUJAN — the pack strip. Two objects, both visible from the cover:
// the Brass Key opens the recipe tin; the Dried Chili finishes the soup, last.
export const ITEMS = {
  key: { name: 'BRASS KEY', slot: 1, opens: 'tin' },
  chili: { name: 'DRIED CHILI', slot: 2, finishes: 'soup' },
};

export class Inventory {
  constructor(state) {
    this.state = state;
    this.keySlot = document.getElementById('inv-key');
    this.chiliSlot = document.getElementById('inv-chili');
    this.bindSlots();
  }

  bindSlots() {
    this.keySlot.addEventListener('click', () => this.selectItem('key'));
    this.chiliSlot.addEventListener('click', () => this.selectItem('chili'));
  }

  // Clicking a slot selects it; clicking the chili is also how it gets thrown
  // into the pot, so the wrong order is a real, visible mistake.
  selectItem(item) {
    if (item === 'chili' && !this.state.chiliSpent && this.state.stage !== 'served') {
      const result = this.state.addChiliEarly();
      if (result === 'ruined') return 'chili-early';
      if (result === 'too-late') return 'chili-ok';
    }
    this.state.selectedItem = this.state.selectedItem === item ? null : item;
    this.render();
    return this.state.selectedItem;
  }

  get selected() { return this.state.selectedItem; }

  render() {
    const { keySpent, chiliSpent, selectedItem } = this.state;
    this.keySlot.classList.toggle('selected', selectedItem === 'key');
    this.chiliSlot.classList.toggle('selected', selectedItem === 'chili');
    this.keySlot.classList.toggle('spent', keySpent);
    this.chiliSlot.classList.toggle('spent', chiliSpent);
    this.keySlot.setAttribute('aria-pressed', String(selectedItem === 'key'));
    this.chiliSlot.setAttribute('aria-pressed', String(selectedItem === 'chili'));
  }
}
