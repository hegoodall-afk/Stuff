/* =============================================
   SCAM WIZARDS – Character Sheet
   character.js
   ============================================= */

const Character = (() => {

  const STORAGE_KEY = 'scamwizards-character';

  const DEFAULT = {
    name: 'New Character',
    race: '',
    origin: '',
    // Qualities
    might: 0, daring: 0, savvy: 0, flair: 0,
    // Combat Abilities
    melee: 0, ranged: 0, defense: 0, movement: 0,
    // Magic Combat Abilities (start at -1 = not learned)
    sorcery: -1, resonance: -1, clarity: -1,
    // Vitals — max
    lifeMax: 10, fateMax: 3, composureMax: 3, advantageMax: 3, flowMax: 5,
    // Vitals — current
    lifeCurrent: 10, fateCurrent: 3, composureCurrent: 3,
    advantageCurrent: 3, flowCurrent: 5,
    // Careers: [{ name, rank }]
    careers: [],
    // Domains: [{ name, rank }]
    domains: [],
    // Weapons: [{ name, graze, hit, telling }]
    weapons: [],
    // Armor: [{ name, dice }]
    armor: [],
    // Text
    boons: '', flaws: '', notes: ''
  };

  let data = {};

  /* ── PERSISTENCE ─────────────────────────── */
  function load() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      data = saved ? Object.assign({}, DEFAULT, JSON.parse(saved)) : { ...DEFAULT };
    } catch(e) {
      data = { ...DEFAULT };
    }
    return data;
  }

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function get() { return data; }

  function set(key, value) {
    data[key] = value;
    save();
  }

  /* ── VITAL ADJUSTMENTS ───────────────────── */
  function adjustVital(vital, delta) {
    const maxKey = vital + 'Max';
    const curKey = vital + 'Current';
    const newVal = Math.max(0, Math.min(data[maxKey], data[curKey] + delta));
    data[curKey] = newVal;
    save();
    return newVal;
  }

  function setVitalMax(vital, newMax) {
    const maxKey = vital + 'Max';
    const curKey = vital + 'Current';
    data[maxKey] = Math.max(1, newMax);
    data[curKey] = Math.min(data[curKey], data[maxKey]);
    save();
  }

  /* ── CAREER MANAGEMENT ───────────────────── */
  function addCareer(name, rank) {
    data.careers.push({ name: name || 'New Career', rank: parseInt(rank) || 0 });
    save();
  }

  function removeCareer(index) {
    data.careers.splice(index, 1);
    save();
  }

  function updateCareer(index, key, value) {
    if (data.careers[index]) {
      data.careers[index][key] = key === 'rank' ? parseInt(value) || 0 : value;
      save();
    }
  }

  /* ── WEAPON MANAGEMENT ──────────────────── */
  function addWeapon(name, graze, hit, telling) {
    data.weapons.push({ name: name||'New Weapon', graze: parseInt(graze)||0, hit: parseInt(hit)||0, telling: parseInt(telling)||0 });
    save();
  }
  function removeWeapon(i) { data.weapons.splice(i, 1); save(); }
  function updateWeapon(i, key, value) {
    if (!data.weapons[i]) return;
    data.weapons[i][key] = (key === 'name') ? value : (parseInt(value)||0);
    save();
  }

  /* ── ARMOR MANAGEMENT ────────────────────── */
  function addArmor(name, dice) {
    data.armor.push({ name: name||'New Armor', dice: parseInt(dice)||4 });
    save();
  }
  function removeArmor(i) { data.armor.splice(i, 1); save(); }
  function updateArmor(i, key, value) {
    if (!data.armor[i]) return;
    data.armor[i][key] = (key === 'name') ? value : (parseInt(value)||0);
    save();
  }

  /* ── DOMAIN MANAGEMENT ───────────────────── */
  function addDomain(name, rank) {
    data.domains.push({ name: name || 'New Domain', rank: parseInt(rank) || 0 });
    save();
  }

  function removeDomain(index) {
    data.domains.splice(index, 1);
    save();
  }

  function updateDomain(index, key, value) {
    if (data.domains[index]) {
      data.domains[index][key] = key === 'rank' ? parseInt(value) || 0 : value;
      save();
    }
  }

  /* ── STAT OPTIONS FOR DICE ROLLER ────────── */
  // Returns array of { label, value } for Task Roll dropdowns
  function getStatOptions() {
    const opts = [
      { label: '— 0 —',               value: 0 },
      { label: `Might     (${fmt(data.might)})`,    value: data.might },
      { label: `Daring    (${fmt(data.daring)})`,   value: data.daring },
      { label: `Savvy     (${fmt(data.savvy)})`,    value: data.savvy },
      { label: `Flair     (${fmt(data.flair)})`,    value: data.flair },
      { label: `Melee     (${fmt(data.melee)})`,    value: data.melee },
      { label: `Ranged    (${fmt(data.ranged)})`,   value: data.ranged },
      { label: `Defense   (${fmt(data.defense)})`,  value: data.defense },
      { label: `Movement  (${fmt(data.movement)})`, value: data.movement },
    ];
    if (data.sorcery   >= 0) opts.push({ label: `Sorcery   (${fmt(data.sorcery)})`,   value: data.sorcery });
    if (data.resonance >= 0) opts.push({ label: `Resonance (${fmt(data.resonance)})`, value: data.resonance });
    if (data.clarity   >= 0) opts.push({ label: `Clarity   (${fmt(data.clarity)})`,   value: data.clarity });
    data.careers.forEach(c => {
      if (c.name) opts.push({ label: `${c.name} (${fmt(c.rank)})`, value: c.rank });
    });
    data.domains.forEach(d => {
      if (d.name) opts.push({ label: `${d.name} dom. (${fmt(d.rank)})`, value: d.rank });
    });
    return opts;
  }

  function fmt(n) {
    return n >= 0 ? '+' + n : '' + n;
  }

  /* ── LIFE MAX FORMULA ────────────────────── */
  // Life = 10 + Might (just the base; adjust manually for boons)
  function calcLifeMax() {
    return 10 + data.might;
  }

  return {
    load, save, get, set,
    adjustVital, setVitalMax,
    addCareer, removeCareer, updateCareer,
    addDomain, removeDomain, updateDomain,
    addWeapon, removeWeapon, updateWeapon,
    addArmor, removeArmor, updateArmor,
    getStatOptions, calcLifeMax
  };

})();
