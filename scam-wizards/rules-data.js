/* =============================================
   SCAM WIZARDS – Rules Data
   rules-data.js  (chunk 1 of 4)
   ============================================= */

const RulesData = {};

/* ── NAVIGATION TREE ─────────────────────────── */
RulesData.tree = [
  { id:'core',       title:'Core Mechanics', children:[
    { id:'core-task',   title:'Task Roll' },
    { id:'core-diff',   title:'Difficulty' },
    { id:'core-over',   title:'Over / Under' },
    { id:'core-doubles',title:'Doubles & Crits' },
  ]},
  { id:'terms',      title:'Key Terms' },
  { id:'combat',     title:'Combat', children:[
    { id:'combat-init',  title:'Initiative & Actions' },
    { id:'combat-atk',   title:'Attacking' },
    { id:'combat-hits',  title:'Resolving Hits' },
    { id:'combat-dmg',   title:'Damage & Armor' },
    { id:'combat-life',  title:'Life & Recovery' },
    { id:'combat-adv',   title:'Advantage' },
  ]},
  { id:'conditions', title:'Conditions' },
  { id:'techniques', title:'Techniques', children:[
    { id:'tech-main',    title:'Main Actions' },
    { id:'tech-minor',   title:'Minor Actions' },
    { id:'tech-react',   title:'Reactions' },
  ]},
  { id:'magic',      title:'Magic' },
  { id:'social',     title:'Social Combat & Repartee', children:[
    { id:'social-combat',   title:'Social Combat' },
    { id:'social-repartee', title:'Repartee' },
  ]},
  { id:'styles',     title:'Fighting Styles' },
  { id:'boons',      title:'Boons & Feats', children:[
    { id:'boons-start',   title:'Starting Feats' },
    { id:'boons-talent',  title:'Talent & Training' },
    { id:'boons-social',  title:'Societal Feats' },
  ]},
  { id:'flaws',      title:'Flaws', children:[
    { id:'flaws-perm',  title:'Permanent Flaws' },
    { id:'flaws-def',   title:'Deficiency Flaws' },
    { id:'flaws-soc',   title:'Societal Flaws' },
    { id:'flaws-pers',  title:'Personal Flaws' },
  ]},
  { id:'advancement',title:'Advancement' },
  { id:'aoe',        title:'Area of Effect' },
  { id:'races',      title:'Races' },
  { id:'origins',    title:'Origins' },
  { id:'domains',    title:'Domains' },
  { id:'careers',    title:'Careers' },
  { id:'arms',       title:'Arms & Armor' },
];

/* ── SECTIONS ────────────────────────────────── */
RulesData.sections = {};

/* ════════════════════════════════════════════
   CORE MECHANICS
   ════════════════════════════════════════════ */

RulesData.sections['core-task'] = {
  title: 'Task Roll',
  content: `
<h2>Task Roll</h2>
<p>Most rolls in Scam Wizards are <strong>Task Rolls</strong>: roll <strong>2D6 + two relevant stats</strong> and compare the total to a target number set by the difficulty.</p>
<p>You'll often see notation like <em>"Daring + Melee roll"</em> — this means roll 2D6 and add your Daring and Melee stats to the result.</p>
<h3>Formula</h3>
<p><strong>2D6 + Stat 1 + Stat 2 [+ modifiers] vs. Target Number</strong></p>
<ul>
  <li>Stats typically range from −1 to +5 (or +6 with certain Boons).</li>
  <li>Careers can also be added when relevant to the task.</li>
  <li>Modifiers from conditions, equipment, or situations stack.</li>
</ul>
`};

RulesData.sections['core-diff'] = {
  title: 'Difficulty',
  content: `
<h2>Difficulty</h2>
<p>The target number depends on the difficulty of the task. For ranged attacks, the range band sets the difficulty.</p>
<table>
  <tr><th>Difficulty</th><th>Range Band</th><th>Target Number</th><th>Modifier</th></tr>
  <tr><td>Easy</td><td>Point Blank</td><td>8+</td><td>+1</td></tr>
  <tr><td>Moderate</td><td>Close</td><td>9+</td><td>±0</td></tr>
  <tr><td>Tricky</td><td>Medium</td><td>10+</td><td>−1</td></tr>
  <tr><td>Hard</td><td>Long</td><td>11+</td><td>−2</td></tr>
  <tr><td>Tough</td><td>Distant</td><td>13+</td><td>−4</td></tr>
  <tr><td>Demanding</td><td>Extreme</td><td>15+</td><td>−6</td></tr>
</table>
<p><em>Example: A Hard Daring+Melee roll means you roll 2D6 + Daring + Melee, needing an 11 or higher.</em></p>
`};

RulesData.sections['core-over'] = {
  title: 'Over / Under',
  content: `
<h2>Over / Under</h2>
<p>Sometimes it matters <strong>how much</strong> you beat (or missed) the target number by. This is called your <strong>Over</strong> or <strong>Under</strong>.</p>
<ul>
  <li><strong>Over</strong> = total − target (when you succeed). On a damaging attack, Over determines your <strong>damage tier</strong> — no damage dice are rolled.</li>
  <li><strong>Under</strong> = target − total (when you fail).</li>
</ul>
<h3>Damage Tiers</h3>
<table>
  <tr><th>Over</th><th>Tier</th><th>Damage</th></tr>
  <tr><td>0–1</td><td><strong>Graze</strong></td><td>Minimum (1 + flat bonuses)</td></tr>
  <tr><td>2–4</td><td><strong>Hit</strong></td><td>Average (half the die, round down, + flat bonuses)</td></tr>
  <tr><td>5+</td><td><strong>Telling Blow</strong></td><td>Maximum (full die + flat bonuses)</td></tr>
</table>
<p>Weapon damage is written as <strong>Xd+Y</strong> — a single dX die with +Y flat bonus. Add Might and other flat modifiers to all three tiers. <em>Example: 6d weapon, Might +2 → Graze 3, Hit 5, Telling Blow 8.</em></p>
<p><em>Example: Target is 9, you roll 12 → Over 3 → Hit (average damage).</em></p>
`};

RulesData.sections['core-doubles'] = {
  title: 'Doubles & Crits',
  content: `
<h2>Doubles, Criticals & Calamities</h2>
<p>When you roll <strong>doubles</strong> on a Task Roll, something unusual happens.</p>
<table>
  <tr><th>Result</th><th>Effect</th></tr>
  <tr><td><strong>Double 6s (12)</strong></td><td><strong>Critical Hit / Critical Roll</strong> — if your total is 9+ it's a full Crit. If not (due to heavy penalties), it's just a regular hit.</td></tr>
  <tr><td><strong>Double 1s (2)</strong></td><td><strong>Calamity</strong> — something terrible happens, making success impossible, unless your bonuses still somehow push the total to the target.</td></tr>
  <tr><td><strong>Any other doubles</strong></td><td><strong>Lucky / Unlucky Break</strong> — a small stroke of fortune or misfortune, usually ±1 to something for a turn.</td></tr>
</table>
<h3>Critical Hits in Combat</h3>
<ul>
  <li>Deal a <strong>Telling Blow</strong> (maximum damage), regardless of Over.</li>
  <li>Yielding Advantage reduces a Crit to a regular hit rather than a miss.</li>
  <li>Rolling boxcars (natural 12) is always a hit, and may be a Critical Hit.</li>
</ul>
<h3>Bonus & Penalty Dice</h3>
<p><strong>Bonus Die:</strong> Roll an extra d6, discard the <em>lowest</em> die. Two bonus dice = two extra dice, discard the two lowest.</p>
<p><strong>Penalty Die (Minus Die):</strong> Roll an extra d6, discard the <em>highest</em> die. Two penalty dice = two extra, discard the two highest.</p>
`};

/* ════════════════════════════════════════════
   KEY TERMS
   ════════════════════════════════════════════ */

RulesData.sections['terms'] = {
  title: 'Key Terms',
  content: `
<h2>Key Terms</h2>
<div class="boon-card"><h4>Action</h4><p>Any activity requiring a dice roll. Rolls are 2D6 + relevant stats (unless it's a damage or armor roll).</p></div>
<div class="boon-card"><h4>Active Defense</h4><p>When the target of an attack uses a Reaction Move (Parry, Dodge, etc.) to avoid injury.</p></div>
<div class="boon-card"><h4>Advancement Points (AP)</h4><p>Points awarded by the GM used to improve your character between sessions.</p></div>
<div class="boon-card"><h4>Advantage</h4><p>Measures how well a character is doing in a duel. Characters yield Advantage when losing. Usually starts at 3 per scene.</p></div>
<div class="boon-card"><h4>Bonus Die</h4><p>An extra die rolled alongside another dice roll, where the lowest die is discarded. On 2d6, a Bonus Die means roll 3d6 and keep the best two.</p></div>
<div class="boon-card"><h4>Boons / Feats</h4><p>Special benefits a character has. A hero has 1 Boon by default, 2 by taking a Flaw, or 3 by taking 2 Flaws.</p></div>
<div class="boon-card"><h4>Careers</h4><p>Past vocations used for any roll that isn't purely combat. Add your Career rank to relevant rolls.</p></div>
<div class="boon-card"><h4>Close Call</h4><p>A narrowly avoided brush with death — character is unhurt but must make a Daring roll or lose 1 Composure.</p></div>
<div class="boon-card"><h4>Combat Abilities</h4><p>Scores rating how good a character is in various means of combat (Melee, Ranged, Defense, etc.).</p></div>
<div class="boon-card"><h4>Composure</h4><p>Measures emotional control. Losing composure gives −1 to all rolls (stacks to −3 at 0 Composure). Lost in Social Combat and frightening situations. Regained by spending a Main Action or a Fate Point.</p></div>
<div class="boon-card"><h4>Fate Points</h4>
<p>Luck and effort. Earned when you attempt something grand, accomplish something impressive, suffer setbacks, pursue your Motivation at great risk, or when a Flaw causes significant problems.</p>
<p><strong>Spending Fate:</strong></p>
<ul>
  <li>Before rolling: spend 1 for a Bonus Die.</li>
  <li>After rolling: spend 1+ to add +1 per point to the roll.</li>
  <li>Spend to reach a Critical Hit (1 per point needed to reach 12).</li>
  <li>Auto-succeed on a notice or stealth roll.</li>
  <li>After being attacked: +1 to defense stat; if it makes the attack miss → Close Call.</li>
  <li>Turn ranged/area attack targeting you into a Close Call.</li>
  <li>Make a safe landing / avoid a fall.</li>
  <li>Resist Motivation or Flaws.</li>
  <li>Restore 1 Composure without an action, or avoid Composure loss.</li>
  <li>Reduce damage taken by 2 (or 4 from a Pawn).</li>
  <li>Retcon: retroactively have done something reasonable.</li>
  <li>Trigger certain Boons (Friends in High Places, etc.).</li>
  <li>Spend 3 to cheat death.</li>
</ul>
</div>
<div class="boon-card"><h4>Flaws</h4><p>Special challenges a character must face. Usually 1 Flaw for 2 Boons, 2 Flaws for 3 Boons. You may voluntarily take up to 3 Flaws (the third grants no extra Boon).</p></div>
<div class="boon-card"><h4>Lucky / Unlucky Break</h4><p>What might happen on doubles during a Task Roll — a small stroke of good or bad fortune. In combat, usually ±1 to something for a turn.</p></div>
<div class="boon-card"><h4>Passive Defense</h4><p>The difficulty the target provides an attacker. Usually their Defense Combat Ability, but can be a Quality or different stat depending on the attack.</p></div>
<div class="boon-card"><h4>Penalty Die (Minus Die)</h4><p>Opposite of a Bonus Die. Roll an extra die, discard the <em>highest</em>. Two penalty dice = discard the two highest.</p></div>
<div class="boon-card"><h4>Pawn</h4><p>An NPC who doesn't much matter — Life isn't tracked. Called an "Extra" or "Minion" in other games.</p></div>
<div class="boon-card"><h4>Split Action</h4><p>Divide one action into two, each at a −2 penalty. A Main Action can split into two Mains, or a Major + Minor, or a Major + Reaction. Cannot split two automatic (no-roll) actions — at least one must require a dice roll.</p></div>
<div class="boon-card"><h4>Stunt</h4><p>An action consuming your entire turn, allowing a hero to dispatch numerous Pawns at once (e.g., swinging in on a chandelier and bowling them over).</p></div>
<div class="boon-card"><h4>Task Roll</h4><p>The standard roll: 2D6 + the specified stats. Almost every roll in the game is one of these.</p></div>
<div class="boon-card"><h4>Tick</h4><p>An individual initiative count (e.g., everyone who rolled a 5 on initiative acts on Tick 5).</p></div>
`};
