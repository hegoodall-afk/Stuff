/* rules-data-3.js — Techniques + Magic + Social Combat */

/* ════════════════════════════════════════════
   TECHNIQUES — MAIN ACTIONS
   ════════════════════════════════════════════ */
RulesData.sections['tech-main'] = {
  title: 'Main Action Techniques',
  content: `
<h2>Main Action Techniques</h2>

<div class="technique">
<div class="technique-header"><span class="technique-name">Strike / Engage</span><span class="badge badge-main">Main Action</span></div>
<div class="technique-roll"><strong>Daring + Melee vs. Defense</strong></div>
<p>Standard attack. Thrust with a rapier, cut with a heavy sword, or any basic weapon attack. If your attack takes down a Pawn and you are adjacent to another, make another attack at −1. Each consecutive Pawn defeated allows another at a further −1 penalty.</p>
<div class="mastery">+1 Damage</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Brawling</span><span class="badge badge-main">Main Action</span></div>
<div class="technique-roll"><strong>Daring + Movement vs. Defense</strong></div>
<p>Standard unarmed attack. Does <strong>2d + half Might</strong> damage. Gauntlets increase base to 3d. A kick does 3d but is −1 to hit. Chain Pawn takedowns same as Strike.</p>
<div class="mastery">+1 Damage</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Ranged Attack</span><span class="badge badge-main">Main Action</span></div>
<div class="technique-roll"><strong>Savvy + Ranged vs. Defense (+ Range Modifiers)</strong></div>
<p>Throw a knife, fire a crossbow, bow, etc. Target cannot Yield Advantage but can spend 1 Fate for a Close Call.</p>
<div class="mastery">+1 Damage</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Bash / Hilt Punch</span><span class="badge badge-main">Main Action</span></div>
<div class="technique-roll"><strong>Might + Melee (or Movement) vs. Defense</strong></div>
<p>Hit with pommel, butt, haft, elbow, gauntlet, shield, or stomp a downed enemy. Does only <strong>3d damage</strong>, but target gets a Penalty Die on their next attack, Reaction, or initiative roll.</p>
<div class="mastery">Bonus Die to Bash rolls, +1 to avoid Hilt Punch attacks</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Blade Throw</span><span class="badge badge-main">Main Action</span></div>
<div class="technique-roll"><strong>Flair + Melee vs. Defense (+ Range Modifiers)</strong></div>
<p>Throw your sword or main gauche. Very short range (5 ft increment), halves Might for damage, but you act <strong>2 ticks sooner</strong>. Leaves you unarmed. Target cannot Yield Advantage but can spend 1 Fate for a Close Call.</p>
<div class="mastery">Bonus Die to Attack, +1 to avoid Blade Throw</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Choke / Crush</span><span class="badge badge-main">Main Action</span></div>
<div class="technique-roll"><strong>Might + Movement vs. Movement</strong></div>
<p>Must have enemy grappled. Does <strong>3d + Might</strong>; target cannot Yield Advantage. If attack fails, enemy breaks free of the grapple. While choking: no Reactions, At a Loss vs. all other attackers, cannot Yield Advantage vs. others. Taking damage while choking breaks the grapple. +2 attack and damage with a garrote.</p>
<div class="mastery">+1 Damage</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Dirty Fighting</span><span class="badge badge-main">Main Action</span></div>
<div class="technique-roll"><strong>Flair + Movement vs. Defense</strong></div>
<p>Sand in the eyes, rug pull, groin kick, etc. Enemy is <strong>At a Loss</strong> until they spend a Main Action or 1 Advantage to recover.</p>
<div class="mastery">Bonus Die to Dirty Fighting, +1 to avoid Dirty Fighting</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Disarm</span><span class="badge badge-main">Main Action</span></div>
<div class="technique-roll"><strong>Might + Melee (or Movement) vs. Might + Melee</strong> [+2 if using 2-handed weapon]</div>
<p>Requires enemy weapon in a Bind, or enemy grappled. If unarmed, use Movement. Success: weapon falls 1d6 feet away. Critical Hit: you take the weapon. Quick Disarm (without binding first): adds Penalty Die. Can attempt as Reaction or free action after a Critical Parry.</p>
<div class="mastery">Bonus Die to Disarm, +1 to avoid being Disarmed</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Glide</span><span class="badge badge-main">Main Action</span></div>
<div class="technique-roll"><strong>Flair + Melee vs. Might</strong></div>
<p>When your weapon is in a Bind, slide your sword around theirs and attack anyway. Does only <strong>half damage</strong>, but on success you free your sword in the process.</p>
<div class="mastery">Bonus Die to Glide, +1 to avoid Glide attacks</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Hurl Axe / Spear</span><span class="badge badge-main">Main Action</span></div>
<div class="technique-roll"><strong>Might + Ranged vs. Defense (+ Range Modifiers)</strong></div>
<p>Toss a heavy thrown weapon. Adds <strong>half Might</strong> to damage. Target cannot Yield Advantage but can spend 1 Fate for a Close Call.</p>
<div class="mastery">+1 Damage</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Lunge</span><span class="badge badge-main">Main Action</span></div>
<div class="technique-roll"><strong>Daring + Melee vs. Defense</strong></div>
<p>All-out attack: <strong>+7d damage</strong> (or +4d if weapon cannot pierce). You get <strong>−1 Defense</strong> and cannot Yield Advantage until after your next turn.</p>
<div class="mastery">No −1 Defense penalty</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Sweep</span><span class="badge badge-main">Main Action</span></div>
<div class="technique-roll"><strong>Might + Melee −1 vs. Defense</strong></div>
<p>Wide arc swing at <strong>everyone near you</strong> at −1 to hit. Cannot use any Reaction until next turn. Requires a swung weapon (cutlass, claymore, halberd, etc.).</p>
<div class="mastery">+1 Damage</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Quick Cut</span><span class="badge badge-main">Main Action</span></div>
<div class="technique-roll"><strong>Flair + Melee vs. Defense</strong></div>
<p>Two quick cutting attacks with one action. Acts <strong>1 tick sooner</strong>. Can target same foe or two adjacent ones with no Split Action penalty. Does <strong>half damage</strong> (rounded down, after rolling). Damage bonuses specific to Quick Cut apply after halving. Not usable with heavy or 2-handed weapons normally.</p>
<div class="mastery">Bonus Die to hit with first attack, +1 to avoid Quick Cut</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Staple</span><span class="badge badge-main">Main Action</span></div>
<div class="technique-roll"><strong>Flair + Ranged (or Melee) −2 vs. Defense (+ Range Modifiers)</strong></div>
<p>Pin an enemy's clothing to a wall with a dagger, arrow, or rapier. Weapon remains lodged. Freeing: Main Action. If a weapon arm is pinned, no Active Defense or attacks with that arm until freed. Targeting weapon arm sleeve: penalty increases from −2 to −4.</p>
<div class="mastery">Lowers difficulty by 1</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Stomp</span><span class="badge badge-main">Main Action</span></div>
<div class="technique-roll"><strong>Might + Movement +1 vs. Defense</strong></div>
<p>Only targets a <strong>prone enemy</strong> within contact range. Does <strong>2d + Might</strong>. Armored boots: +2d. Earth adepts add their Domain rank in dice. Target gets Penalty Die on next attack, Reaction, or initiative roll. Counts as a Hilt Punch for Style/Mastery purposes.</p>
<div class="mastery">As Hilt Punch</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Stunt</span><span class="badge badge-main">Main + Minor Action</span></div>
<div class="technique-roll"><strong>Special (GM determines)</strong></div>
<p>Costs your entire turn. Dispatch multiple Pawns at once — swing in on a chandelier, slide down stairs on a shield, etc. Cannot be used against named characters, only Pawns.</p></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Sword Break</span><span class="badge badge-main">Main Action</span></div>
<div class="technique-roll"><strong>Special — requires Bind or Critical Parry</strong></div>
<p>Must have opponent's weapon in a Bind (or Critical Hit on a parry). Both roll damage with their weapons (ignoring Might). If your roll exceeds theirs, their weapon breaks (works as improvised dagger). Equal or lower: weapon survives. Works on any weapon; firearms count as a club.</p>
<div class="mastery">+1 to your damage roll for the break attempt</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Tag / Showoff</span><span class="badge badge-main">Main Action</span></div>
<div class="technique-roll"><strong>Flair + Melee vs. Defense + Daring</strong> (or <strong>Flair + Melee −4</strong> vs. an object)</div>
<p>Write your initials, slash a mustache, snuff a candle. If tagging a person: they Yield Advantage or lose 1 Composure. If tagging an object: all engaged opponents must spend a Minor Action to recover from awe. Object difficulty must be −4 or harder to count as impressive.</p>
<div class="mastery">Bonus Die to Tag, +1 to avoid Tag</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Repartee</span><span class="badge badge-main">Main Action</span></div>
<p>Bring Social Combat into a physical fight. Uses a Main Action. See the Social Combat &amp; Repartee section for full rules.</p></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Regain Composure</span><span class="badge badge-main">Main Action</span></div>
<p>Sacrifice a Main Action to regain <strong>1 Composure</strong>.</p></div>
`};

/* ════════════════════════════════════════════
   TECHNIQUES — MINOR ACTIONS
   ════════════════════════════════════════════ */
RulesData.sections['tech-minor'] = {
  title: 'Minor Action Techniques',
  content: `
<h2>Minor Action Techniques</h2>

<div class="technique">
<div class="technique-header"><span class="technique-name">Arm Yourself</span><span class="badge badge-minor">Minor Action</span></div>
<p>Spend a Minor Action to draw and ready a weapon. If weapon was on the ground, Yield 1 Advantage. Quick Draw masters can arm without spending an action.</p></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Load Weapon</span><span class="badge badge-minor">Minor Action</span></div>
<p>Each Minor Action spent gets you one step closer to reloading (success is automatic). Use Quick Load to attempt faster reloading.</p></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Return Weapon</span><span class="badge badge-minor">Minor Action</span></div>
<p>Toss a weapon back to a disarmed enemy. Gain <strong>1 Advantage and 1 Fate Point</strong> for the display of confidence and panache.</p></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Aim Shot</span><span class="badge badge-minor">Minor Action</span></div>
<div class="technique-roll"><strong>No roll required</strong></div>
<p>Spend a Minor Action — your next ranged attack counts as <strong>2 range bands closer</strong>.</p>
<div class="mastery">Bonus Die to your next ranged attack</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Barehand Bind</span><span class="badge badge-minor">Minor Action</span></div>
<div class="technique-roll"><strong>Daring + Movement vs. Melee</strong></div>
<p>Grab the enemy's naked blade. They must make a Daring check or lose 1 Composure — if they do, make a free Strike or Brawling with your other hand. You take <strong>3d+1 damage</strong> each round you hold it. Heavy glove/gauntlet reduces damage. Enemy frees themselves with a Main Action + Melee vs. your Might (+1 damage to you). Can follow a successful Barehand Parry as a Reaction.</p>
<div class="mastery">Free Reaction if you succeeded on a Barehand Parry</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Beat</span><span class="badge badge-minor">Minor Action</span></div>
<div class="technique-roll"><strong>Might + Melee vs. Might</strong> [+2 if 2-handed weapon]</div>
<p>Knock opponent's blade aside, spoiling their next parry or attack. Success: you or an ally gets a Bonus Die to the next attack, OR opponent gets a Penalty Die to their next attack with that weapon. Note: +2 bonus to Beat (or resist it) for 2-handed weapon users.</p>
<div class="mastery">Bonus Die to Beat, +1 to avoid a Beat</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Bind</span><span class="badge badge-minor">Minor Action</span></div>
<div class="technique-roll"><strong>Might + Melee vs. Melee</strong></div>
<p>Trap the enemy's sword with yours. They spend a Minor Action (Might + Melee vs. your Might) to break free, or let go of the weapon. Neither of you can use the bound weapon. 2-handed weapons: +2 to resist. Binding draws you In Contact — either of you can then attempt to Disarm.</p>
<div class="mastery">Use Bind as a Reaction following a successful Parry</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Dash</span><span class="badge badge-minor">Minor Action</span></div>
<div class="technique-roll"><strong>Daring + Movement</strong></div>
<p>Sprint to cover extra ground. Normal movement is included in other actions; Dash is for closing large distances, beating an enemy to a position, or running past a guarded doorway (opposed by their ranged attack roll).</p></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Feint</span><span class="badge badge-minor">Minor Action</span></div>
<div class="technique-roll"><strong>Flair + Melee vs. Savvy</strong></div>
<p>Your blade fakes out your opponent. Success: <strong>Bonus Die to your next attack</strong> against that foe.</p>
<div class="mastery">Bonus Die to Feint, +1 to avoid Feints</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Footwork</span><span class="badge badge-minor">Minor Action</span></div>
<div class="technique-roll"><strong>Savvy + Movement vs. Savvy</strong></div>
<p>Step around your opponent for a better position, bypass an obstacle, or disengage from an unwilling foe. Difficulty is either the foe's Savvy or a GM-set number. Some positions grant +1 Defense or +1 Melee to whoever holds them.</p>
<div class="mastery">Bonus Die to Footwork, +1 to resist Footwork</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Forefend</span><span class="badge badge-minor">Minor Action</span></div>
<div class="technique-roll"><strong>No roll</strong></div>
<p>Anticipate one offensive Melee Move. When that opponent uses it against you: Bonus Die to counter with a Reaction, or use a Reaction to Riposte (without needing to Parry first). Lasts until you disengage or use Forefend again. Target can often tell which Move you're defending against (conceal with Savvy + Melee vs. their Savvy).</p>
<div class="mastery">Choose two Techniques when using Forefend</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Gambit</span><span class="badge badge-minor">Minor Action (usually)</span></div>
<p>An improvised, creative action using the scenery or stretching limits — a lesser Stunt. Can be used against any enemy (not just Pawns). Cannot be mastered. GM determines which stat/Career applies and the difficulty. Should only work once per player (inspires creative play). Examples: jump on an enemy's back, slide through their legs, knock over a bookcase, swing across a chasm, cut a chandelier rope, light your weapon on fire.<br><br>
<strong>Possible Rewards:</strong> Bonus Die to next roll, impose Penalty Die on enemy, move further, knock enemy prone, impede movement.<br>
<strong>Possible Risks:</strong> Penalty Die to next roll, Bonus Die to enemy, falling, getting stuck, dropping weapon, taking damage, catching fire.</p></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Grapple</span><span class="badge badge-minor">Minor Action</span></div>
<div class="technique-roll"><strong>Might + Movement vs. Might</strong></div>
<p>Grab and hold an enemy — they are now In Contact. Enemy escapes with Minor Action (Grapple vs. your Might). Penalty Die if grappling an armed opponent. Enemy may Parry your Grapple; if they succeed you take 3d damage to the hand. Sets up Choke/Crush and Disarm.</p>
<div class="mastery">Bonus Die to Grapple, +1 to resist Grapples</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Horsemanship</span><span class="badge badge-minor">Minor Action</span></div>
<div class="technique-roll"><strong>Flair + Melee vs. Savvy</strong></div>
<p>Mounted equivalent of Footwork. Get around or past an opponent or obstacle, disengage from an unwilling foe. GM may declare certain mounted positions especially advantageous.</p>
<div class="mastery">Bonus Die to Horsemanship, +1 to resist. (Born in the Saddle Boon is for non-combat riding.)</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Quick Draw</span><span class="badge badge-minor">Minor Action</span></div>
<div class="technique-roll"><strong>Hard [−2] Flair + Ranged or Melee</strong></div>
<p>Draw weapon quickly. Success: weapon drawn without spending the Minor Action. Failure: spend the Minor Action or split your action and take the penalty.</p>
<div class="mastery">Always automatic — never spends a Minor Action or takes a penalty</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Quick Load</span><span class="badge badge-minor">Minor Action</span></div>
<div class="technique-roll"><strong>Hard [−2] Savvy + Ranged</strong></div>
<p>Reload faster. Can add Soldier Career bonus (military drill). Success: make <strong>two actions' worth of progress</strong> instead of one. Failure: action wasted. Cannot be Split (it already is, effectively).</p>
<div class="mastery">Bonus Die to Quick Load rolls</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Quick Mount / Dismount</span><span class="badge badge-minor">Minor Action</span></div>
<div class="technique-roll"><strong>Hard [−2] Flair + Career</strong></div>
<p>Leap onto or off a horse quickly. Success: mount/dismount without spending the Minor Action. Failure: spend the action or split and take the penalty.</p>
<div class="mastery">Always automatic</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Shove / Trip</span><span class="badge badge-minor">Minor Action</span></div>
<div class="technique-roll"><strong>Might + Movement vs. Might</strong></div>
<p>Ram with your shoulder or sweep their foot. Opponent is <strong>At a Loss</strong> until they spend a Minor Action to recover. Can hastily recover by splitting their action (with penalty).</p>
<div class="mastery">Bonus Die to Shove/Trip, +1 to avoid</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Study Opponent</span><span class="badge badge-minor">Minor Action</span></div>
<div class="technique-roll"><strong>Savvy + Duelist vs. Duelist Career</strong></div>
<p>Learn facts about their technique. Success: learn 1 fact. Mighty Success: 2 facts. Calamitous Failure: you give yourself away — opponent gains 1 Advantage (even over maximum).<br><br>
<strong>Facts you can learn:</strong> their Dueling Style and mastery level; their best Quality; their rank in a Combat Ability you've seen; their defenses against a specific Move; bonus/mastery of up to two Techniques.</p>
<div class="mastery">Bonus Die to Study, +1 to resist being Studied</div></div>
`};

/* ════════════════════════════════════════════
   TECHNIQUES — REACTIONS
   ════════════════════════════════════════════ */
RulesData.sections['tech-react'] = {
  title: 'Reactions',
  content: `
<h2>Reactions</h2>
<p>Used when it is <em>not</em> your turn. Spend a held Minor Action, or a Minor from your next turn. Mastering most Reactions gives 1 free use per round.</p>

<div class="technique">
<div class="technique-header"><span class="technique-name">Dodge</span><span class="badge badge-reaction">Reaction</span></div>
<div class="technique-roll"><strong>No roll required</strong></div>
<p>Sidestep, roll, duck, or leap over attacks. Grants <strong>+2 Defense against all attacks this tick</strong>, including Ranged. An attack that just barely hit will miss if you Dodge.</p>
<div class="mastery">1 free Dodge per round</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Barehand Parry</span><span class="badge badge-reaction">Reaction</span></div>
<div class="technique-roll"><strong>Contested: Daring + Movement +1 vs. Enemy Attack</strong></div>
<p>Block with your bare hand. If you succeed, take <strong>3d damage</strong> (ignoring foe's Might) regardless of the weapon's normal damage. Heavy glove/gauntlet reduces damage. Can immediately follow with a Barehand Bind (also as a Reaction).</p>
<div class="mastery">Bonus Die on Barehand Parry rolls</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Cloak Parry</span><span class="badge badge-reaction">Reaction</span></div>
<div class="technique-roll"><strong>Contested: Flair + Melee vs. Enemy Attack</strong></div>
<p>Use a cloak, large hat, towel, or heavy cloth to block. Contested roll against the enemy's attack.</p>
<div class="mastery">1 free Cloak Parry per round</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Parry</span><span class="badge badge-reaction">Reaction</span></div>
<div class="technique-roll"><strong>Contested: Savvy + Melee vs. Enemy Attack</strong></div>
<p>Block with your weapon. Your roll must equal or exceed the attack roll to succeed.</p>
<div class="mastery">1 free Parry per round</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Riposte</span><span class="badge badge-reaction">Reaction</span></div>
<div class="technique-roll"><strong>Savvy + Melee vs. Defense</strong></div>
<p>Attack immediately following a successful Parry or Dodge. You may also Riposte against an enemy who merely <em>missed</em> (no Parry required), but this costs 1 Advantage.</p>
<div class="mastery">1 free Riposte per round</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Roll / Tumble</span><span class="badge badge-reaction">Reaction</span></div>
<div class="technique-roll"><strong>Flair + Movement vs. Opponent Attack (usually)</strong></div>
<p>Counter a Trip/Shove, or stand up from prone removing the penalties. Can also fling yourself away from a melee or explosion (moving 1 ft per point of Over, but you end up prone). Escaping melee without Yielding: Flair + Movement vs. opponent's Melee (+1 per extra engaged foe) — leaves you prone/At a Loss.</p>
<div class="mastery">1 free Roll per round, Bonus Die on the roll</div></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Stop-Thrust</span><span class="badge badge-reaction">Reaction</span></div>
<div class="technique-roll"><strong>Contested: Daring + Melee vs. Opponent Attack</strong></div>
<p>Impale your enemy on your blade as they charge in. Success: you deal damage <strong>+2 bonus</strong> to them before their blade hits you — if they survive, their attack still hits you for normal damage. Failure: they hit you with <strong>+2 damage</strong>. Neither side can Yield Advantage. Usually only used in desperate situations.</p>
<div class="mastery">Bonus Die to Stop-Thrust, +1 to avoid Stop-Thrusts</div></div>
`};

/* ════════════════════════════════════════════
   MAGIC
   ════════════════════════════════════════════ */
RulesData.sections['magic'] = {
  title: 'Magic',
  content: `
<h2>Magic Techniques</h2>
<p>Magic uses Domains (your connection to a type of energy) and the Sorcery/Resonance/Clarity combat abilities.</p>

<h3>Magic Actions</h3>
<div class="technique">
<div class="technique-header"><span class="technique-name">Bolt</span><span class="badge badge-magic">Main Action</span></div>
<div class="technique-roll"><strong>Savvy + Ranged vs. Defense (+ Range Modifiers)</strong></div>
<p>Basic single-target ranged attack using your domain energy.</p></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Blast</span><span class="badge badge-magic">Main Action</span></div>
<div class="technique-roll"><strong>Might + Sorcery −1 vs. Defense</strong></div>
<p>Area-of-effect attack — charge up a ball of energy and throw it. Cannot use Reactions until your next turn. (Analogous to Sweep.)</p></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Flurry</span><span class="badge badge-magic">Main Action</span></div>
<div class="technique-roll"><strong>Flair + Ranged vs. Defense (+ Range Modifiers)</strong></div>
<p>Quick spray of energy — acts <strong>1 tick sooner</strong>, deals <strong>half damage</strong>. (Analogous to Quick Cut.)</p></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Beam</span><span class="badge badge-magic">Main Action</span></div>
<div class="technique-roll"><strong>Daring + Sorcery +1 vs. Defense (+ Range Modifiers)</strong></div>
<p>Intense continuous beam of energy. <strong>+7d damage</strong>, but cannot Yield Advantage for a turn. (Analogous to Lunge.)</p></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Burst</span><span class="badge badge-magic">Main Action</span></div>
<div class="technique-roll"><strong>Flair + Sorcery vs. Defense</strong></div>
<p>Close-range AoE — emit a wave of energy. Damage is <strong>+1 within reach</strong> and <strong>−1</strong> beyond.</p></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Draw / Respire</span><span class="badge badge-magic">Main Action</span></div>
<div class="technique-roll"><strong>Flair + Resonance</strong></div>
<p>Recharge your Flow (magical energy pool).</p></div>

<h3>Magic Reactions</h3>
<div class="technique">
<div class="technique-header"><span class="technique-name">Shield</span><span class="badge badge-reaction">Reaction</span></div>
<div class="technique-roll"><strong>Savvy + Sorcery</strong></div>
<p>Push away attacks using your domain energy — functionally parrying with magic.</p></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Counterspell</span><span class="badge badge-reaction">Reaction</span></div>
<div class="technique-roll"><strong>Savvy + Clarity vs. casting roll</strong></div>
<p>Undo an opposing Art as it is cast. Requires the same Domain or a related one.</p></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Phase</span><span class="badge badge-reaction">Reaction</span></div>
<div class="technique-roll"><strong>Daring + Resonance vs. casting roll</strong></div>
<p>Attune yourself to the energy of a spell so it does not affect you. Does not counter the Art — the spell still fires, just not at you. Requires the same or closely related Domain.</p></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Seize</span><span class="badge badge-reaction">Reaction</span></div>
<div class="technique-roll"><strong>Flair + Domain −2 vs. original casting roll</strong></div>
<p>Redirect a spell. Requires the same Domain as the incoming spell.</p></div>
`};

/* ════════════════════════════════════════════
   SOCIAL COMBAT
   ════════════════════════════════════════════ */
RulesData.sections['social-combat'] = {
  title: 'Social Combat',
  content: `
<h2>Social Combat</h2>
<p>A structured scene of insults, retorts, flattery, threats, and gossip — where the "attacker" tries to bully, trick, or persuade the target to do something they otherwise wouldn't. Instead of attacking Life, you attack <strong>Composure</strong>.</p>

<h3>Setup</h3>
<ul>
  <li>Roll initiative (ties broken by relevant Career: Merchant for business, Courtier for balls, Scholar for debates, etc.).</li>
  <li>GM sets a <strong>time frame</strong> (typically 5 rounds; longer for bigger tasks, up to 10 rounds).</li>
  <li>Characters only have <strong>Main Actions</strong> in Social Combat. Can Split actions, but not to recover.</li>
</ul>

<h3>The Attack</h3>
<p>Roll <strong>Flair + Career</strong> vs. one of the opponent's Qualities (Daring, Savvy, or Flair — see below). Role-play what you're saying. GM may award +1 for good performance, +2 for excellent.</p>
<ul>
  <li>Success: target loses <strong>1 Composure</strong>.</li>
  <li>Critical Hit: target loses <strong>2 Composure</strong>.</li>
  <li>Calamitous Failure: attacker trips on their own words, loses <strong>1 Composure</strong>.</li>
</ul>

<h3>Choosing Your Defense Stat</h3>
<table>
  <tr><th>Attack Type</th><th>Defending Quality</th></tr>
  <tr><td>Intimidation, veiled threats</td><td>Daring</td></tr>
  <tr><td>Flattery, deception, seduction</td><td>Savvy</td></tr>
  <tr><td>Insults, gossip, peer pressure</td><td>Flair</td></tr>
</table>
<p>Defender may add an appropriate Career to their defending Quality.</p>

<h3>Composure Loss Effects</h3>
<p>Each point of Composure lost gives <strong>−1 to all rolls</strong> (accumulates, max −3 at 0 Composure, except fleeing or giving up).</p>

<h3>Hangers-On (Pawns)</h3>
<p>Each Pawn aiding an attacker: <strong>+1 to attack roll</strong> (max +3). Pawns have 1 Composure — a hit sends them away. Critical Hit: 1d6+1 Pawns leave. Chain pawn takedowns same as physical combat (−1 per consecutive pawn).</p>

<h3>Social Defense (Active)</h3>
<p>Use your Main Action to cut off the attacker mid-speech: roll the attacked Quality + Career. Contested roll — if equal or higher, the attack is stopped. Critical Hit: make a free Social Attack. Calamitous Failure: lose 2 Composure instead of 1.</p>

<h3>Recovering Composure</h3>
<p>Use a Main Action to regain 1 Composure, or spend 1 Fate Point to regain 1 without an action.</p>

<h3>Winning and Losing</h3>
<p>0 Composure = defeated. The loser reacts appropriately (storms off, reveals information, surrenders, etc.). If you respond appropriately to defeat, you earn a Fate Point.</p>
<p>If the time limit expires with no clear winner, neither side fully wins.</p>
<p>If Social Combat instigates a duel, it's a new scene (Composure resets). However, anyone who reached 0 Composure just before the duel begins starts with <strong>1 less Advantage</strong>.</p>
`};

RulesData.sections['social-repartee'] = {
  title: 'Repartee',
  content: `
<h2>Repartee in Physical Combat</h2>
<p>Verbal barbs brought into a physical fight. Works like Social Combat with a few differences:</p>
<ul>
  <li>Uses a <strong>Main Action</strong> (can Split, but only one part may be Repartee).</li>
  <li>A foe who loses all Composure in combat <em>doesn't</em> give up — they retain the penalties until they Regain Composure, the attacker is defeated, or the scene ends.</li>
  <li>Composure penalties in Repartee are situational (see below).</li>
</ul>

<div class="technique">
<div class="technique-header"><span class="technique-name">Taunt</span><span class="badge badge-main">Main Action</span></div>
<div class="technique-roll"><strong>Flair + Career vs. Flair + Career</strong></div>
<p>Mock, embarrass, or anger the opponent. Success: they lose 1 Composure. Instead of penalizing rolls, the penalty applies to <strong>Defense</strong> (anger makes them reckless).</p></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Trick</span><span class="badge badge-main">Main Action</span></div>
<div class="technique-roll"><strong>Flair + Career vs. Savvy + Career</strong></div>
<p>Distract or deceive the opponent. Success: instead of losing Composure, foe gets a <strong>Penalty Die on their next roll</strong> (even initiative). Effects not cumulative with other Tricks.</p></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Intimidate</span><span class="badge badge-main">Main Action</span></div>
<div class="technique-roll"><strong>Flair + Career vs. Daring + Career</strong></div>
<p>Frighten or worry your opponent. Success: they lose 1 Composure. Penalties from Intimidation do <em>not</em> apply to rolls to flee the scene.</p></div>

<div class="technique">
<div class="technique-header"><span class="technique-name">Goad</span><span class="badge badge-main">Main Action</span></div>
<div class="technique-roll"><strong>Daring or Flair + Career vs. Daring + Career</strong></div>
<p>Dare the enemy to hit you — a challenge to their courage. Success: enemy gets a <strong>Penalty Die to attack anyone but you</strong>. Failure: enemy gets a <strong>Bonus Die to attack you</strong>. Effect ends if you or the enemy is attacked by anyone else. Useful for initiating one-on-one duels in a chaotic melee.</p></div>
`};
