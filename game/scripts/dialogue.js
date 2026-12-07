// KEDAI HUJAN — every line Darman and Nara say. Darman remembers what you did:
// his lines change with the stove, the song, and the soup. One line per stage,
// so the NPC visibly keeps track of the player's progress.
export const DIALOGUE_LINES = {
  cold: {
    speaker: 'DARMAN',
    line: '\u201COne bowl. Like my wife used to make \u2014 or don\u2019t bother.\u201D',
  },
  stove: {
    speaker: 'DARMAN',
    line: '\u201CCold stove, cold soup. She\u2019d have laughed at you, girl. Now \u2014 that flame. Good.\u201D',
  },
  radio: {
    speaker: 'DARMAN',
    line: '\u201CThat song\u2026 she hummed it while she stirred. Ginger first, the song says. Listen.\u201D',
  },
  tin: {
    speaker: 'NARA',
    line: '\u201CHer recipe, in her own hand. Ginger first, broth till it sings \u2014 chili last.\u201D',
  },
  cooking: {
    speaker: 'NARA',
    line: '\u201CGinger in, broth singing. One chili, last, the way she wrote it. Now serve it.\u201D',
  },
  served: {
    speaker: 'DARMAN',
    line: '\u201CThat\u2019s it. That\u2019s home.\u201D',
  },
  ruined: {
    speaker: 'DARMAN',
    line: '\u201CToo hot. No memory in it. Start the pot again, girl \u2014 and read before you throw.\u201D',
  },
};

export const OBJECTIVES = {
  cold: 'OBJECTIVE \u2014 Light the stove. Darman is waiting.',
  stove: 'OBJECTIVE \u2014 The stove breathes. Now the old radio.',
  radio: 'OBJECTIVE \u2014 The song remembers. Open the recipe tin.',
  tin: 'OBJECTIVE \u2014 Recipe read. Cook: ginger, broth, chili last.',
  cooking: 'OBJECTIVE \u2014 The pot sings. Serve the bowl to Darman.',
  served: 'OBJECTIVE \u2014 Served. That\u2019s home.',
  ruined: 'OBJECTIVE \u2014 Soup ruined. Start the pot again.',
};

export const TOASTS = {
  stoveLit: 'The stove breathes. Steam rises over the cart.',
  radioOn: 'The old radio crackles \u2014 a song Darman knows by heart.',
  tinOpened: 'The tin clicks open. Mama\u2019s recipe, in her own hand.',
  tooColdForRadio: 'Darman shakes his head. \u201CLight the stove first \u2014 a cold song feeds no one.\u201D',
  tooEarlyForTin: 'The tin stays shut. The song hasn\u2019t told you its order yet.',
  needKey: 'Locked tight. The Brass Key in your pack fits this lock.',
  potCooking: 'Ginger in, broth singing. Now the chili \u2014 last.',
  served: 'Darman lifts the spoon. The rain keeps falling, and the stall is warm.',
  ruined: 'The chili went in too early. The soup turns harsh and forgetful.',
  selectKeyFirst: 'Select the Brass Key in your pack, then click the tin.',
};

export function lineForStage(stage) {
  return DIALOGUE_LINES[stage] ?? DIALOGUE_LINES.cold;
}

export function objectiveForStage(stage) {
  return OBJECTIVES[stage] ?? OBJECTIVES.cold;
}
