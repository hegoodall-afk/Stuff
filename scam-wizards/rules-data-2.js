/* rules-data-2.js — Combat + Conditions */

RulesData.sections['combat-init'] = {
  title: 'Initiative & Actions',
  content: `
<h2>Initiative & Actions</h2>
<h3>Initiative</h3>
<p>Rolled each round: <strong>Savvy + Movement</strong>. Ties broken by GM picking an applicable Career (higher rank goes first).</p>
<p>A round is ~<strong>10 seconds</strong>, divided into ticks (individual initiative counts).</p>
<h3>Your Turn</h3>
<ul>
  <li><strong>1 Major + 1 Minor action</strong>, or <strong>1 Stunt</strong> (costs both).</li>
  <li>Can trade Major for Minor (giving 2 Minors instead).</li>
  <li>Can hold actions to use as a Reaction, or act later.</li>
</ul>
<h3>Reactions</h3>
<p>Spend a held Minor Action, or a Minor from your next turn (next turn you only get a Major).</p>
<p>Some mastered Techniques give 1 free Reaction per round.</p>
<h3>Interrupting (Held Actions)</h3>
<p>Treated as an initiative tie with whoever is acting — higher Career goes first.</p>
<h3>Split Action</h3>
<p><strong>−2 penalty to both actions.</strong> At least one must require a dice roll. A Main can split into 2 Mains, or Major + Minor, or Major + Reaction. A Minor can split into 2 Minors.</p>
`};

RulesData.sections['combat-atk'] = {
  title: 'Attacking',
  content: `
<h2>Attacking</h2>
<h3>Melee (Strike) — Main Action</h3>
<p><strong>Daring + Melee vs. target Defense</strong> (base difficulty 9 + their Defense score).<br>
Brawling uses Movement instead of Melee.</p>
<h3>Ranged Attack — Main Action</h3>
<p><strong>Savvy + Ranged vs. target Defense</strong>, modified by range band difficulty.<br>
Targets cannot Yield Advantage vs. ranged, but can spend 1 Fate for a Close Call.</p>
<h3>Damage Tiers</h3>
<p>No damage dice are rolled. Instead, <strong>Over</strong> (how much you beat the target) determines the damage tier:</p>
<ul>
  <li><strong>Graze</strong> (Over 0–1): minimum damage</li>
  <li><strong>Hit</strong> (Over 2–4): average damage</li>
  <li><strong>Telling Blow</strong> (Over 5+): maximum damage</li>
</ul>
<p><em>Example: Need 9, roll 12 → Over 3 → Hit (average damage).</em></p>
<h3>Critical Hits</h3>
<ul>
  <li>Natural 12 (boxcars) always hits; is a Crit if total reaches 9+.</li>
  <li>Crits deal a <strong>Telling Blow</strong> (maximum damage), regardless of Over.</li>
  <li>Yielding Advantage vs. a Crit reduces it to a regular hit (not a miss).</li>
</ul>
`};

RulesData.sections['combat-hits'] = {
  title: 'Resolving Hits',
  content: `
<h2>Resolving Hits</h2>
<p>When hit, choose an option <em>before</em> damage is rolled:</p>
<ol>
  <li><strong>Spend Fate:</strong> 1 Fate = +1 to your defense. If this makes it a miss → Close Call instead.</li>
  <li><strong>Active Defense:</strong> Use a Reaction (Parry, Dodge, etc.). If it fails, proceed to 3 or 4.</li>
  <li><strong>Yield Advantage:</strong> Turns the hit into a miss; lose 1 Advantage. Not available if cornered, grappled, in a Bind, etc.</li>
  <li><strong>Take the Hit:</strong> Accept the damage. Sometimes there is no other option.</li>
</ol>
<p><em>Ranged: spend 1 Fate to turn any ranged/area attack into a Close Call.</em></p>
`};

RulesData.sections['combat-dmg'] = {
  title: 'Damage & Armor',
  content: `
<h2>Damage & Armor</h2>
<h3>Fixed Damage</h3>
<p>Damage is not rolled — your attack's <strong>damage tier</strong> (see Over / Under) determines the result. Weapon damage is written as <strong>Xd+Y</strong>: a single dX die with +Y flat bonus. Add Might and other flat modifiers to every tier.</p>
<table>
  <tr><th>Tier</th><th>Formula (weapon: Xd+Y, Might: M)</th><th>Example: 8d, Might +2</th></tr>
  <tr><td><strong>Graze</strong></td><td>1 + Y + M</td><td>3</td></tr>
  <tr><td><strong>Hit</strong></td><td>⌊X ÷ 2⌋ + Y + M</td><td>6</td></tr>
  <tr><td><strong>Telling Blow</strong></td><td>X + Y + M</td><td>10</td></tr>
</table>
<p>Critical Hits (natural 12 that meets the target) always deal a Telling Blow.</p>
<h3>Armor</h3>
<p>Roll armor dice (e.g., 4d) — each die showing <strong>4 or higher</strong> reduces incoming damage by 1. Roll fresh each hit.</p>
`};

RulesData.sections['combat-life'] = {
  title: 'Life & Recovery',
  content: `
<h2>Life & Recovery</h2>
<h3>Post-Battle Recovery</h3>
<p>With 10–15 minutes rest after combat: recover <strong>up to half lost Life</strong> (minor wounds and fatigue). Then <strong>1 Life/day</strong> with light activity.</p>
<p>Healing Careers (Physician, Apothecary): immediately heal <strong>1 Life per rank</strong>, then a Moderate roll each day to double the healing rate.</p>
<h3>Dying</h3>
<p>Life reaches <strong>negative</strong> → down and dying. Lose 1 Life per round until −6 (death).</p>
<ul>
  <li>Dying hero: spend 1 Fate Point/round to prevent 1 Life loss.</li>
  <li>First aid to stabilize: Moderate (+0) Savvy + Career roll. Difficulty increases 1 step per negative Life point.</li>
  <li>Stabilized: unconscious, recovers 1 Life/day until positive.</li>
</ul>
`};

RulesData.sections['combat-adv'] = {
  title: 'Advantage',
  content: `
<h2>Advantage</h2>
<p>Your edge in a duel — physical space, momentum, psychological footing. Starts at <strong>3 per scene</strong>.</p>
<table>
  <tr><th>Advantage</th><th>State</th></tr>
  <tr><td>3+</td><td><strong>En Garde</strong> — ready</td></tr>
  <tr><td>2</td><td><strong>Retreating</strong> — tiring (armored chars skip to Scrambling)</td></tr>
  <tr><td>1</td><td><strong>Scrambling</strong> — cannot Yield anymore</td></tr>
  <tr><td>0</td><td><strong>Defeated</strong> — victor decides your fate</td></tr>
</table>
<h3>Yielding Advantage</h3>
<p>Spend 1 Advantage to turn a hit into a miss. Cannot yield if: cornered, immobile, grappled (unless you release), in a Weapon Bind (unless you drop the weapon).</p>
<h3>Pressing the Advantage</h3>
<p>When you have more Advantage than your foe:</p>
<ul>
  <li>Spend 1 Fate on an attack for <strong>+2 instead of +1</strong> (hit or damage, after rolling).</li>
  <li>Yield 1 Advantage to take an extra Main Action.</li>
</ul>
<h3>Recovering Advantage</h3>
<p>Not attacked for a full round → spend your whole turn to "Get your Bearings" → recover 1 Advantage (up to base). Resets fully at scene end.</p>
<h3>Gaining Advantage</h3>
<p>Rolling a Critical Hit with a non-damaging Move grants +1 Advantage, even above normal maximum.</p>
`};

/* ════════════════════════════════════════════
   CONDITIONS
   ════════════════════════════════════════════ */
RulesData.sections['conditions'] = {
  title: 'Conditions',
  content: `
<h2>Conditions & Circumstances</h2>
<div class="technique"><div class="technique-header"><span class="technique-name">Advantageous Position</span></div>
<p>A GM-declared position granting +1 Melee, +1 Defense, or similar. Taking it usually requires Footwork; yielding Advantage also surrenders the position.</p></div>

<div class="technique"><div class="technique-header"><span class="technique-name">At a Loss</span></div>
<p><strong>−2 to all rolls and Defense</strong> until a specified condition is met. Causes: Dirty Fighting, Shove/Trip, Darkness, etc.</p></div>

<div class="technique"><div class="technique-header"><span class="technique-name">Balancing</span></div>
<p>On a beam, moving coach, ice, barrel. <strong>−2 Defense, −2 attack.</strong> If hit, Daring + Career check or fall.</p></div>

<div class="technique"><div class="technique-header"><span class="technique-name">Blind</span></div>
<p>At a Loss + Penalty Die to all rolls. Ranged: extra −4; beyond Close range impossible.</p></div>

<div class="technique"><div class="technique-header"><span class="technique-name">Called Shot</span></div>
<p>Up to −4 to hit; each −1 = +1 damage on hit. Bypass armor: −1 vs Light, −3 vs Heavy (−1 more for helmet). Daggers/crossbows +1 to Called Shot. Stacks with range penalties.</p></div>

<div class="technique"><div class="technique-header"><span class="technique-name">Charge</span></div>
<p><strong>+1 to hit, −1 Defense</strong> until next turn. Spears: <strong>+3d damage</strong> when charging or receiving a charge.</p></div>

<div class="technique"><div class="technique-header"><span class="technique-name">Close Call</span></div>
<p>No damage, very close to death. Moderate (+0) Daring roll or lose 1 Composure.</p></div>

<div class="technique"><div class="technique-header"><span class="technique-name">Darkness (Dim)</span></div>
<p>At a Loss. Ranged range penalties doubled.</p></div>

<div class="technique"><div class="technique-header"><span class="technique-name">Darkness (Pitch)</span></div>
<p>Blind: At a Loss + Penalty Die. Ranged −4; beyond Close impossible.</p></div>

<div class="technique"><div class="technique-header"><span class="technique-name">Engaged / Disengage</span></div>
<p><strong>Engaged:</strong> Neither party can escape without Yielding Advantage or a successful Footwork check.<br>
<strong>Disengage:</strong> Automatic when Yielding Advantage, or spend a Minor Action on Footwork.</p></div>

<div class="technique"><div class="technique-header"><span class="technique-name">Falling</span></div>
<table>
  <tr><th>Type</th><th>Damage</th></tr>
  <tr><td>Minor Fall</td><td>3d</td></tr>
  <tr><td>Serious Fall</td><td>6d</td></tr>
  <tr><td>Major Fall</td><td>12d</td></tr>
  <tr><td>Deadly Fall</td><td>9d Double</td></tr>
</table>
<p>Spend a Fate Point to avoid the fall entirely.</p></div>

<div class="technique"><div class="technique-header"><span class="technique-name">Ganging Up</span></div>
<p>Up to 4 Pawns attack one target. Each beyond the first: <strong>+1 to hit</strong> (and potentially +1 damage). Can also gang up to aid an ally.</p></div>

<div class="technique"><div class="technique-header"><span class="technique-name">Get Up (from Prone)</span></div>
<p>Minor Action, or Split a Main Action.</p></div>

<div class="technique"><div class="technique-header"><span class="technique-name">In Contact</span></div>
<p>Grappling or in body contact. Cannot use weapons longer than a main-gauche. Punches, knives, pistol stocks, basket hilts are fine.</p></div>

<div class="technique"><div class="technique-header"><span class="technique-name">No Sea-Legs</span></div>
<p>On a ship deck without Sailor/Pirate Rank 0: <strong>−1 Defense and −1 all rolls.</strong></p></div>

<div class="technique"><div class="technique-header"><span class="technique-name">On Fire</span></div>
<table>
  <tr><th>Round</th><th>Damage</th><th>Extinguish</th></tr>
  <tr><td>1</td><td>2d</td><td>Easy (+1)</td></tr>
  <tr><td>2</td><td>3d</td><td>Moderate (±0)</td></tr>
  <tr><td>3</td><td>6d</td><td>Tricky (−1)</td></tr>
  <tr><td>4</td><td>12d</td><td>Hard (−2)</td></tr>
  <tr><td>5</td><td>9d Double</td><td>Tough (−4)</td></tr>
  <tr><td>6+</td><td>12d Double</td><td>Demanding (−6)</td></tr>
</table>
<p>Extinguish: Main Action + Flair roll (Career if applicable). Submerging in water: instant, no roll. Splashing water: Bonus Die to extinguish roll.</p></div>

<div class="technique"><div class="technique-header"><span class="technique-name">Pick Up Weapon</span></div>
<p>Yield 1 Advantage (no action cost), or Split a Main Action.</p></div>

<div class="technique"><div class="technique-header"><span class="technique-name">Prone</span></div>
<p><strong>−2 Defense, Parry, attack,</strong> and other relevant rolls.</p></div>

<div class="technique"><div class="technique-header"><span class="technique-name">Ranged Target Size</span></div>
<p>Large: Horse +1, Elephant +2, T-Rex+ +4 to hit.<br>
Small: Dog −1, Cat −2, Sparrow/smaller −4 to hit.</p></div>

<div class="technique"><div class="technique-header"><span class="technique-name">Surprised Target</span></div>
<p>Sneak attack: <strong>Bonus Die to hit</strong> on first attack. Target cannot Yield Advantage or act for round 1.</p></div>

<div class="technique"><div class="technique-header"><span class="technique-name">Standing Room Only</span></div>
<p>When there is no room to evade — a very crowded brawl, a packed corridor — <strong>no one can yield Advantage to avoid a hit.</strong> On the plus side, there is usually not enough room to swing a weapon very hard either.</p></div>

<div class="technique"><div class="technique-header"><span class="technique-name">Cover & Going Prone</span></div>
<p>Taking cover or going prone makes the character a smaller target. Treat as <strong>Ranged Target is Small</strong> for purposes of ranged attacks. Combine with <strong>Prone</strong> penalties (−2 Defense, attack, etc.) when in active melee.</p></div>

<div class="technique"><div class="technique-header"><span class="technique-name">Taunted</span></div>
<p>Lose 1 Composure — penalty applies to <strong>Defense</strong>, not rolls.</p></div>

<div class="technique"><div class="technique-header"><span class="technique-name">Tricked</span></div>
<p>Penalty Die to your <strong>next action.</strong></p></div>

<div class="technique"><div class="technique-header"><span class="technique-name">Unarmed vs Armed</span></div>
<p>Unarmed vs armed: <strong>−1 Defense.</strong> Armed vs unarmed attacker: <strong>+1 Defense.</strong></p></div>
`};
