/* =============================================
   SCAM WIZARDS – Dice Logic
   dice.js
   ============================================= */

const Dice = (() => {

  function d(sides) {
    return Math.floor(Math.random() * sides) + 1;
  }

  /* ── TASK ROLL (2d6 + stats) ─────────────────
     bonus  > 0 → roll extra dice, keep highest 2
     penalty > 0 → roll extra dice, keep lowest 2
     net = bonus - penalty                        */
  function taskRoll(stat1, stat2, modifier, bonus, penalty) {
    stat1    = parseInt(stat1)    || 0;
    stat2    = parseInt(stat2)    || 0;
    modifier = parseInt(modifier) || 0;
    bonus    = parseInt(bonus)    || 0;
    penalty  = parseInt(penalty)  || 0;

    const net      = bonus - penalty;
    const numDice  = 2 + Math.abs(net);
    const allDice  = Array.from({ length: numDice }, () => d(6));
    const sorted   = [...allDice].sort((a, b) => a - b);

    let keptIdx, discardedIdx;
    if (net > 0) {
      // keep highest 2
      keptIdx      = allDice.map((v, i) => i).sort((a, b) => allDice[b] - allDice[a]).slice(0, 2);
    } else if (net < 0) {
      // keep lowest 2
      keptIdx      = allDice.map((v, i) => i).sort((a, b) => allDice[a] - allDice[b]).slice(0, 2);
    } else {
      keptIdx = [0, 1];
    }
    discardedIdx = allDice.map((_, i) => i).filter(i => !keptIdx.includes(i));

    const keptVals   = keptIdx.map(i => allDice[i]);
    const diceTotal  = keptVals[0] + keptVals[1];
    const statTotal  = stat1 + stat2 + modifier;
    const total      = diceTotal + statTotal;

    const isDoubles  = keptVals[0] === keptVals[1];
    const isCrit     = keptVals[0] === 6 && keptVals[1] === 6;
    const isCalamity = keptVals[0] === 1 && keptVals[1] === 1;

    return {
      type: 'task',
      allDice,
      keptIdx,
      discardedIdx,
      keptVals,
      diceTotal,
      statTotal,
      total,
      isDoubles,
      isCrit,
      isCalamity
    };
  }

  /* ── DAMAGE / ARMOR ROLL (Nd6, count 4+) ──── */
  function damageRoll(numDice, flatMod) {
    numDice = Math.max(1, parseInt(numDice) || 1);
    flatMod = parseInt(flatMod) || 0;

    const dice   = Array.from({ length: numDice }, () => d(6));
    const hits   = dice.filter(v => v >= 4).length;
    const total  = Math.max(0, hits + flatMod);

    return { type: 'damage', dice, hits, flatMod, total };
  }

  /* ── QUICK DICE ──────────────────────────────
     Roll N dice of given sides, return raw array */
  function quickRoll(count, sides) {
    count = Math.max(1, parseInt(count) || 1);
    sides = parseInt(sides) || 6;
    const dice  = Array.from({ length: count }, () => d(sides));
    const total = dice.reduce((a, b) => a + b, 0);
    return { type: 'quick', dice, sides, count, total };
  }

  /* ── HISTORY ─────────────────────────────────*/
  const history = [];
  const MAX_HISTORY = 12;

  function addHistory(label, summary) {
    history.unshift({ label, summary, ts: Date.now() });
    if (history.length > MAX_HISTORY) history.pop();
  }

  function getHistory() { return history; }

  /* ── DIFFICULTY TABLE ───────────────────────*/
  const DIFFICULTIES = [
    { name: 'Easy',      target: 8,  mod: '+1' },
    { name: 'Moderate',  target: 9,  mod: '±0' },
    { name: 'Tricky',    target: 10, mod: '−1' },
    { name: 'Hard',      target: 11, mod: '−2' },
    { name: 'Tough',     target: 13, mod: '−4' },
    { name: 'Demanding', target: 15, mod: '−6' },
  ];

  function getDifficulties() { return DIFFICULTIES; }

  /* ── RENDER HELPERS ──────────────────────────*/

  function renderTaskResult(result, target) {
    const { allDice, keptIdx, discardedIdx, total, isDoubles, isCrit, isCalamity, statTotal } = result;

    // dice faces
    let facesHtml = '';
    allDice.forEach((val, i) => {
      const kept      = keptIdx.includes(i);
      const discarded = discardedIdx.includes(i);
      const cls = discarded ? 'die die-discarded' : 'die die-kept';
      facesHtml += `<div class="${cls}">${val}</div>`;
    });

    // outcome
    let outcomeHtml = '';
    const over = total - target;

    if (isCrit) {
      outcomeHtml = `<div class="result-badge result-crit">⚡ CRITICAL HIT (12)</div>`;
    } else if (isCalamity) {
      outcomeHtml = `<div class="result-badge result-calamity">💀 CALAMITY (2)</div>`;
    } else if (target === 0) {
      outcomeHtml = `<div class="result-badge result-hit">No Target Set</div>`;
    } else if (total >= target) {
      outcomeHtml = `<div class="result-badge result-hit">HIT</div>
                     <div class="result-over">Over: +${over}</div>`;
    } else {
      outcomeHtml = `<div class="result-badge result-miss">MISS</div>
                     <div class="result-under">Under: ${over}</div>`;
    }

    if (isDoubles && !isCrit && !isCalamity) {
      outcomeHtml += `<div style="font-size:0.78rem;color:#c8c860;margin-top:4px;">Doubles — Lucky/Unlucky Break!</div>`;
    }

    const vsText = target > 0
      ? `Dice: ${result.keptVals.join('+')} = ${result.diceTotal}  +  Stats: ${statTotal} = <strong>${total}</strong>  (target ${target}+)`
      : `Dice: ${result.keptVals.join('+')} = ${result.diceTotal}  +  Stats: ${statTotal} = <strong>${total}</strong>`;

    return `
      <div class="dice-faces">${facesHtml}</div>
      <div class="result-total">${total}</div>
      <div class="result-vs">${vsText}</div>
      ${outcomeHtml}
    `;
  }

  function renderDamageResult(result) {
    const { dice, hits, flatMod, total } = result;

    let facesHtml = dice.map(v =>
      `<div class="die ${v >= 4 ? 'die-success' : 'die-fail'}">${v}</div>`
    ).join('');

    const modStr = flatMod > 0 ? ` + ${flatMod}` : flatMod < 0 ? ` − ${Math.abs(flatMod)}` : '';

    return `
      <div class="dice-faces">${facesHtml}</div>
      <div class="result-total">${total}</div>
      <div class="result-vs">${hits} hits (4+)${modStr} = <strong>${total} damage</strong></div>
      <div style="font-size:0.75rem;color:#6a8a6a;margin-top:4px;">Green = 4+ (hit) · Red = 1–3 (miss)</div>
    `;
  }

  function renderQuickResult(result) {
    const { dice, sides, total } = result;
    let facesHtml = dice.map(v =>
      `<div class="die die-kept">${v}</div>`
    ).join('');
    const sumStr = dice.length > 1 ? ` (${dice.join(' + ')})` : '';
    return `
      <div class="dice-faces">${facesHtml}</div>
      <div class="result-total">${total}</div>
      <div class="result-vs">d${sides}${sumStr} = <strong>${total}</strong></div>
    `;
  }

  return {
    taskRoll,
    damageRoll,
    quickRoll,
    addHistory,
    getHistory,
    getDifficulties,
    renderTaskResult,
    renderDamageResult,
    renderQuickResult
  };

})();
