/* rules-data-4.js — Styles, Boons, Flaws, Advancement, AoE */

/* ════════════════════════════════════════════
   FIGHTING STYLES
   ════════════════════════════════════════════ */
RulesData.sections['styles'] = {
  title: 'Fighting Styles',
  content: `
<h2>Fighting Styles</h2>
<p>A fighting style is a martial art emphasizing particular weaponry. Each style has 5 favored Techniques, a Style Bonus, and a Final Secret unlocked when all 5 Techniques are mastered.</p>
<p><strong>Style Bonus:</strong> Active only while in proper stance and properly armed. You can only benefit from one Style Bonus at a time. Changing styles is free (unless you need to change weapons), but must be declared on your turn.</p>
<p><strong>Mastering the Style:</strong> Master all 5 Techniques → +1 starting Advantage (cumulative if you master multiple styles) and learn the Final Secret.</p>
<p><strong>Dueling Style Boon:</strong> Costs 10 AP to learn a new style. School members pay 7 AP. Begin with 1 Technique already mastered.</p>

<div class="style-card">
<h3>The Academy Style</h3>
<div class="style-row"><span class="style-label">Weaponry:</span><span class="style-val">Rapier, alone or with a dagger in the off-hand</span></div>
<div class="style-row"><span class="style-label">Techniques:</span><span class="style-val">Study Opponent, Forefend, Riposte, Stop-Thrust, Dodge</span></div>
<div class="style-bonus">I Saw That Coming: When you use Forefend and the resulting Penalty Die causes the opponent's attack to miss, you may Riposte as if you had successfully Parried.</div>
<div class="style-secret">Ready for Anything: When you succeed with Study Opponent, you can spend a Fate Point for a Bonus Die even after seeing a dice roll result against that opponent. Must re-succeed on Study to reactivate.</div></div>

<div class="style-card">
<h3>The Cloaked Fist</h3>
<div class="style-row"><span class="style-label">Weaponry:</span><span class="style-val">Rapier and cloak</span></div>
<div class="style-row"><span class="style-label">Techniques:</span><span class="style-val">Feint, Disarm, Bind, Beat, Barehand Parry</span></div>
<div class="style-bonus">The Iron Fist in the Velvet Cloak: Use a cloak to Beat, Disarm, and Barehand Parry (in addition to Cloak Parry). The cloak-covered hand has Armor 3d if ungloved. Crit with the cloak → free Brawling attack. +1 to Goad rolls while wielding a cloak.</div>
<div class="style-secret">Relentless Attacker: When you hit an enemy with a Brawling attack, gain Bonus Die to hit and damage with Strike attacks against that enemy until end of your next turn. Ends if you Yield Advantage.</div></div>

<div class="style-card">
<h3>The Pointed Ferocity Style</h3>
<div class="style-row"><span class="style-label">Weaponry:</span><span class="style-val">Rapier, often with an improvised weapon in the off-hand</span></div>
<div class="style-row"><span class="style-label">Techniques:</span><span class="style-val">Blade Throw, Dirty Fighting, Shove/Trip, Hilt Punch, Sweep</span></div>
<div class="style-bonus">Reckless Rage: Defeating a Pawn with Strike or Brawling removes the chain penalty on subsequent Pawn attacks. Add full Might to Blade Throw damage; can hurl almost any improvised weapon (5 ft range increment). +1 to Intimidate while wielding an improvised weapon.</div>
<div class="style-secret">Fighting Fury: When you Charge with Strike or Brawling, roll hit and damage with a Bonus Die. Defeating a Pawn mid-charge lets you keep moving to the next target (or stop for Reckless Rage).</div></div>

<div class="style-card">
<h3>The Bright Style</h3>
<div class="style-row"><span class="style-label">Weaponry:</span><span class="style-val">Rapier and a small off-hand weapon (cape, cane, or parrying dagger)</span></div>
<div class="style-row"><span class="style-label">Techniques:</span><span class="style-val">Glide, Tag, Footwork, Riposte, Feint</span></div>
<div class="style-bonus">You Can't Kid a Kidder: Spend a Fate Point to get +2 to resist any Melee Move that does not target your Defense (e.g., a Feint vs. Savvy 2 becomes difficulty −4 instead of −2).</div>
<div class="style-secret">Power of Confidence: When you get a Critical Roll with a Main Action that doesn't do damage (Tag, Dirty Fighting, etc.), gain 1 Fate Point.</div></div>

<div class="style-card">
<h3>The Firentine Style</h3>
<div class="style-row"><span class="style-label">Weaponry:</span><span class="style-val">Rapier and parrying dagger</span></div>
<div class="style-row"><span class="style-label">Techniques:</span><span class="style-val">Lunge, Stop-Thrust, Beat, Bind, Sword Break</span></div>
<div class="style-bonus">A Strong Offense: Parrying dagger deals 6d (instead of 4d) in your hands. +1 to resist being Disarmed.</div>
<div class="style-secret">The Cross Lunge: Critical Roll on an attack with either rapier or dagger → free Strike with the other weapon.</div></div>

<div class="style-card">
<h3>The Iron Circle Style</h3>
<div class="style-row"><span class="style-label">Weaponry:</span><span class="style-val">Rapier</span></div>
<div class="style-row"><span class="style-label">Techniques:</span><span class="style-val">Quick Cut, Footwork, Riposte, Dodge, Tag</span></div>
<div class="style-bonus">Slim Target: While armed with a rapier and off-hand behind your back, spend 1 Fate Point for +2 Defense vs. a Melee attack.</div>
<div class="style-secret">Unmoving Steel Wall: Spend a Fate Point to make a free Parry even if you have no actions remaining.</div></div>

<div class="style-card">
<h3>Whirlwind Style</h3>
<div class="style-row"><span class="style-label">Weaponry:</span><span class="style-val">Two rapiers</span></div>
<div class="style-row"><span class="style-label">Techniques:</span><span class="style-val">Quick Cut, Footwork, Dodge, Riposte, Lunge</span></div>
<div class="style-bonus">The Steel Whirlwind: When a Pawn misses you, may Riposte against one Pawn without needing to Dodge or Parry first.</div>
<div class="style-secret">Two Bladed Defense: Score a Crit on a Parry or Riposte → immediate free Strike with the other sword.</div></div>

<div class="style-card">
<h3>Toreador Style</h3>
<div class="style-row"><span class="style-label">Weaponry:</span><span class="style-val">Rapier and cape</span></div>
<div class="style-row"><span class="style-label">Techniques:</span><span class="style-val">Feint, Dodge, Cloak Parry, Footwork, Riposte</span></div>
<div class="style-bonus">Ven, Toro!: On a successful Feint, replace the Bonus Die to hit with +6d damage. Against large animals/monsters: +2 damage. +1 to Trick or Taunt while wielding a cape.</div>
<div class="style-secret">Deadly Diversion: Bonus Die to damage on a Riposte following a Dodge or Cloak Parry. Enemies that Charge you have a Penalty Die to damage.</div></div>

<div class="style-card">
<h3>The Smallsword Style</h3>
<div class="style-row"><span class="style-label">Weaponry:</span><span class="style-val">Smallsword (thrust only, no cutting edge)</span></div>
<div class="style-row"><span class="style-label">Techniques:</span><span class="style-val">Quick Draw, Stop-Thrust, Dodge, Glide, Riposte</span></div>
<div class="style-bonus">A Mighty Sting: Smallsword deals base 7d (instead of 5d) in your hands.</div>
<div class="style-secret">The Swarm of Hornets: Split your actions into three with the smallsword. Each at −4 penalty.</div></div>

<div class="style-card">
<h3>The Falcon's Talon</h3>
<div class="style-row"><span class="style-label">Weaponry:</span><span class="style-val">Saber with a dagger or knife in the off-hand</span></div>
<div class="style-row"><span class="style-label">Techniques:</span><span class="style-val">Bind, Quick Cut, Feint, Glide, Sword Break</span></div>
<div class="style-bonus">The Raking Nail: When an opponent escapes your Bind (via Glide or breaking free), Reaction or Fate Point to Glide them as they escape. Each failed escape attempt increases the difficulty of future escapes by 1 (cumulative). Note: dropping weapon and Yielding Advantage escapes without triggering the free Glide.</div>
<div class="style-secret">Rending Claws: On any round where you do not split actions, roll damage for both weapons on any attack — use the higher result. Includes Sword Break attempts.</div></div>

<div class="style-card">
<h3>The Slicing Cyclone</h3>
<div class="style-row"><span class="style-label">Weaponry:</span><span class="style-val">A pair of sabers</span></div>
<div class="style-row"><span class="style-label">Techniques:</span><span class="style-val">Quick Cut, Footwork, Riposte, Sweep, Dodge</span></div>
<div class="style-bonus">Reaping Whirlwind: When using Sweep or Strike against Pawns, re-roll the first failed attack roll.</div>
<div class="style-secret">Relentless Storm: Each time a foe Yields Advantage to you, gain +1 to your next Strike (stacks: +2 on 2nd yield, +3 on 3rd, etc.). Resets if you successfully strike for damage, miss, or the foe uses a Reaction. If you miss, you cannot Yield Advantage until your next turn.</div></div>

<div class="style-card">
<h3>The Pirate's Style</h3>
<div class="style-row"><span class="style-label">Weaponry:</span><span class="style-val">Saber + short off-hand weapon (cutlass, axe, hook, knife, belaying pin, improvised)</span></div>
<div class="style-row"><span class="style-label">Techniques:</span><span class="style-val">Bind, Shove/Trip, Dirty Fighting, Quick Cut, Beat</span></div>
<div class="style-bonus">Any Port in a Storm: Ignore penalties for improvised weapons. No penalty while Balancing; Bonus Die to avoid knockdown while Balancing.</div>
<div class="style-secret">CrossBones: +1 damage with whatever off-hand weapon you are using (axe, hook, belaying pin, pistol butt, etc.) as long as it qualifies for this style.</div></div>

<div class="style-card">
<h3>The Rider's Style</h3>
<div class="style-row"><span class="style-label">Weaponry:</span><span class="style-val">Saber</span></div>
<div class="style-row"><span class="style-label">Techniques:</span><span class="style-val">Sweep, Glide, Disarm, Quick Cut, Riposte</span></div>
<div class="style-bonus">+2 on Initiative rolls.</div>
<div class="style-secret">The Steel Whirlwind: Spend a Fate Point to make a free Strike at −2 to hit, even with no remaining actions.</div></div>

<div class="style-card">
<h3>Principes Style</h3>
<div class="style-row"><span class="style-label">Weaponry:</span><span class="style-val">Saber or broadsword</span></div>
<div class="style-row"><span class="style-label">Techniques:</span><span class="style-val">Feint, Footwork, Tag, Lunge, Stop-Thrust</span></div>
<div class="style-bonus">Charge! Use any Style Technique while Charging. If you use a Minor Action Technique while charging and still have a Main Action, apply the charge bonus to both rolls (Defense penalty also stacks). +5 ft base movement speed, +1 on running rolls.</div>
<div class="style-secret">I Do Not Yield: When you take damage from an engaged foe and do NOT Yield Advantage, immediately make a free Strike against that foe (if still conscious).</div></div>

<div class="style-card">
<h3>The Balanced Blade</h3>
<div class="style-row"><span class="style-label">Weaponry:</span><span class="style-val">Broadsword (bastard sword / hand-and-a-half)</span></div>
<div class="style-row"><span class="style-label">Techniques:</span><span class="style-val">Weapon Bind, Beat, Sword Break, Sweep, Dirty Fighting</span></div>
<div class="style-bonus">Versatility: Two-handed grip: +1 damage (affects Sword Break). One-handed grip: +1 Defense vs. Melee and Brawling. Declare grip at start of each turn.</div>
<div class="style-secret">The Blade's Gambit: Two-handed — wager a Fate Point to reroll an attack, keep the higher result (keep the Fate if 2nd roll is lower). One-handed — spend a Fate Point to reroll a failed Parry; can be used again on repeated failures.</div></div>

<div class="style-card">
<h3>Legion Style</h3>
<div class="style-row"><span class="style-label">Weaponry:</span><span class="style-val">Broadsword or gladius + buckler, shield, or gauntleted fist</span></div>
<div class="style-row"><span class="style-label">Techniques:</span><span class="style-val">Dirty Fighting, Shove/Trip, Beat, Hilt Punch, Bind</span></div>
<div class="style-bonus">Shield of Rhov: No Advantage penalty for using a shield (still −1 Initiative, stealth, acrobatics; Penalty Die for swimming). +1 Defense when next to one or more allies also using this style. Shield counts as Might +1 for any Move using it.</div>
<div class="style-secret">Legion Fortitude: At 4 Life or less OR 1 Advantage remaining → Bonus Die to all combat rolls (ends when you regain Advantage via a Crit, etc.).</div></div>

<div class="style-card">
<h3>Praetorian Style</h3>
<div class="style-row"><span class="style-label">Weaponry:</span><span class="style-val">Broadsword or gladius + buckler, shield, or gauntleted fist</span></div>
<div class="style-row"><span class="style-label">Techniques:</span><span class="style-val">Sweep, Lunge, Beat, Hilt Punch, Riposte</span></div>
<div class="style-bonus">Shield of Rhov (as Legion Style). +1 Defense when next to allies using Legion or Praetorian. Can be used simultaneously with Legion Style (identical Style Bonus doesn't stack).</div>
<div class="style-secret">Sword and Shield Are One: After a Crit with off-hand shield/buckler/gauntlet (any Move), immediately make a free Strike with your sword.</div></div>

<div class="style-card">
<h3>Highland Style</h3>
<div class="style-row"><span class="style-label">Weaponry:</span><span class="style-val">Greatsword</span></div>
<div class="style-row"><span class="style-label">Techniques:</span><span class="style-val">Sweep, Beat, Hilt Punch, Footwork, Disarm</span></div>
<div class="style-bonus">Creating Space: No −1 penalty to Parry when wielding a greatsword.</div>
<div class="style-secret">Unstoppable Tenacity: When you spend a Fate Point to reduce damage, reduce by 3 (instead of 2). Against Pawns, reduce by 6 (instead of 4).</div></div>

<div class="style-card">
<h3>Slayer Style</h3>
<div class="style-row"><span class="style-label">Weaponry:</span><span class="style-val">Greatsword, maul, or greataxe</span></div>
<div class="style-row"><span class="style-label">Techniques:</span><span class="style-val">Dirty Fighting, Shove/Trip, Beat, Hilt Punch, Bind</span></div>
<div class="style-bonus">Mighty Cleave: +1 damage with two-handed weapon. If Might is +2 or more, +2 damage instead. (Damage points, not dice.)</div>
<div class="style-secret">Body and Sword Are One: Score a Crit on a non-damaging Move → immediately make a free Strike.</div></div>
`};

/* ════════════════════════════════════════════
   BOONS
   ════════════════════════════════════════════ */
RulesData.sections['boons-start'] = {
  title: 'Starting Feats',
  content: `
<h2>Starting Feats</h2>
<p>These Boons can only be taken at character creation.</p>
<div class="boon-card"><h4>Daredevil</h4><p>+1 Daring; maximum Daring is 6 instead of 5.</p></div>
<div class="boon-card"><h4>Destiny</h4><p>You have a secret, important Destiny (GM decides). When supposedly killed, spend 1 Fate or AP to still be alive (instead of the usual 3). Can be spent retroactively up to a session later. Once fulfilled: +1 Fate stat, lose this Boon.</p></div>
<div class="boon-card"><h4>Gifted</h4><p>+1 to one Career. That Career's maximum is 6 instead of 5.</p></div>
<div class="boon-card"><h4>Herculean / Amazonian Strength</h4><p>+1 Might; maximum Might is 6 instead of 5.</p></div>
<div class="boon-card"><h4>Jack of All Trades</h4><p>1 extra Career and 1 extra point to spend on Careers at creation.</p></div>
<div class="boon-card"><h4>Keen Eyesight</h4><p>Roll 1 extra die on Savvy checks to perceive things using your eyesight.</p></div>
<div class="boon-card"><h4>Keen Hearing</h4><p>Roll 1 extra die on Savvy checks to perceive things using your hearing.</p></div>
<div class="boon-card"><h4>Keen Scent</h4><p>Roll 1 extra die on Savvy checks using smell or taste.</p></div>
<div class="boon-card"><h4>Legacy</h4><p>A famous (now gone) relative left enemies, allies, and loose ends. Earn 1 Fate when their reputation causes you trouble or when you help someone connected to them. Spend 1 Fate to invoke their legacy for a benefit.</p></div>
<div class="boon-card"><h4>Linguist</h4><p>Bonus Die and +2 on rolls to speak other languages.</p></div>
<div class="boon-card"><h4>Long Life (Racial)</h4><p>Extremely long-lived. Begin with 2 extra Careers at Rank 0; may have met historical figures from over a century ago.</p></div>
<div class="boon-card"><h4>Night Sight</h4><p>Darkness penalties halved (round down).</p></div>
<div class="boon-card"><h4>Plaguescorn</h4><p>Bonus Die to resist disease; enemies using disease against you suffer a Penalty Die.</p></div>
<div class="boon-card"><h4>Poison Resistance</h4><p>Bonus Die to resist drugs, venoms, toxins, and alcohol.</p></div>
<div class="boon-card"><h4>Savant</h4><p>+1 Savvy; maximum Savvy is 6 instead of 5.</p></div>
<div class="boon-card"><h4>Seeking</h4><p>You search for something specific. Earn 1 Fate when the search causes serious setbacks. When you find it (or get closure): +1 Fate stat, may replace this Boon.</p></div>
<div class="boon-card"><h4>Social Chameleon (Human)</h4><p>Bonus Die to disguise yourself; +1 in social situations that aren't too permissive.</p></div>
<div class="boon-card"><h4>Thick-Skinned</h4><p>2d of Armor added to any worn armor. If Vitralis, Dragontouched, Floret, or Spellforged: 4d instead.</p></div>
<div class="boon-card"><h4>Visions / Voices</h4><p>A benevolent voice or vision guides you. Earn 1 Fate when it gets you in trouble. Spend 1 Fate for the GM to reveal information your character couldn't normally know.</p></div>
`};

RulesData.sections['boons-talent'] = {
  title: 'Talent & Training Feats',
  content: `
<h2>Talent & Training Feats</h2>
<div class="boon-card"><h4>Acrobat</h4><p>Bonus Die on agile non-combat actions (tightrope, parkour, swinging from ropes/chandeliers, etc.).</p></div>
<div class="boon-card"><h4>Aether-Conduit</h4><p>Whenever you regain Flow, regain 1 additional point.</p></div>
<div class="boon-card"><h4>Alert</h4><p>Bonus Die on Initiative rolls.</p></div>
<div class="boon-card"><h4>Artistic</h4><p>Bonus Die when appraising or creating art.</p></div>
<div class="boon-card"><h4>Attractive</h4><p>Bonus Die to make a first impression and in situations where good looks matter.</p></div>
<div class="boon-card"><h4>Beast Friend</h4><p>Bonus Die when dealing with animals. May have a bonded animal companion.</p></div>
<div class="boon-card"><h4>Beguiling</h4><p>+1 Flair; maximum Flair is 6 instead of 5.</p></div>
<div class="boon-card"><h4>Biting Comment</h4><p>When making a social attack with an applicable Career modifier, gain a Bonus Die to the roll.</p></div>
<div class="boon-card"><h4>Born Athlete</h4><p>Bonus Die on athletic activities: sprinting, climbing, swimming, leaping (non-combat).</p></div>
<div class="boon-card"><h4>Born in the Saddle</h4><p>Bonus Die with horses or physical activities from horseback (non-combat).</p></div>
<div class="boon-card"><h4>Born Sailor</h4><p>Bonus Die with ships or physical activities aboard ships (non-combat).</p></div>
<div class="boon-card"><h4>Brawler</h4><p>+2d to unarmed attack damage; add full Might to unarmed damage (instead of half).</p></div>
<div class="boon-card"><h4>Carouser</h4><p>Bonus Die to gather information, make contacts, or acquire goods in alcohol-fueled environments. Bonus Die to resist Composure loss from overindulgence.</p></div>
<div class="boon-card"><h4>Crack Shot</h4><p>Bonus Die on all damage rolls with chosen ranged weapon type; +10 ft to range increments. 2 Fate Points to turn your shot into a Close Call (1 Fate merely halves damage).</p></div>
<div class="boon-card"><h4>Deft Hands</h4><p>Bonus Die on actions requiring fine manipulation: picking pockets, crafting, juggling, card-sharping.</p></div>
<div class="boon-card"><h4>Dueling Style</h4><p>Trained in one Dueling Style. Grants Style Bonus and 1 mastered Technique from that style. Take multiple times for multiple styles.</p></div>
<div class="boon-card"><h4>Enough Knives</h4><p>Always have hidden daggers. Draw one (or two, both hands) as a free action — unless fully disarmed and searched, in which case it's a Minor Action. Bonus Die to attack rolls with a dagger when the target thinks you're unarmed.</p></div>
<div class="boon-card"><h4>Escape Artist</h4><p>Bonus Die to break free from bonds or find an escape route.</p></div>
<div class="boon-card"><h4>Expert</h4><p>Choose one subject — Bonus Die on any roll involving it.</p></div>
<div class="boon-card"><h4>Favored by Fortune</h4><p>Fate Characteristic permanently +2.</p></div>
<div class="boon-card"><h4>Fearsome Looks</h4><p>Bonus Die when intimidating someone to give information or comply.</p></div>
<div class="boon-card"><h4>Good Etiquette</h4><p>Bonus Die on any task where good form is important.</p></div>
<div class="boon-card"><h4>Hard-To-Kill</h4><p>+2 maximum Life.</p></div>
<div class="boon-card"><h4>Healing Touch</h4><p>Bonus Die when rolling to help someone recover from injury or poison. Requires Physician/Healer Career.</p></div>
<div class="boon-card"><h4>Irritating</h4><p>Bonus Die to Goad, Tag, or Taunt an enemy.</p></div>
<div class="boon-card"><h4>Laugh in the Face of Danger</h4><p>Bonus Die to resist fear and intimidation. Social attacks against your Daring have a Penalty Die.</p></div>
<div class="boon-card"><h4>Learned</h4><p>Bonus Die when recalling academic facts.</p></div>
<div class="boon-card"><h4>Magical Talent</h4><p>+1 to one Domain with an affinity; cannot exceed Domain 2 via this Boon.</p></div>
<div class="boon-card"><h4>Master of Disguise</h4><p>Bonus Die to conceal your identity. Spend 1 Fate to appear as a background character in a scene ("I was there the whole time").</p></div>
<div class="boon-card"><h4>Master Tracker</h4><p>Bonus Die when tracking anything or anyone.</p></div>
<div class="boon-card"><h4>Move Mastery</h4><p>Begin with 2 mastered Techniques. Can be taken twice.</p></div>
<div class="boon-card"><h4>Pirate Killer</h4><p>Bonus Die in combat with pirates. GM may allow variations (Bandit Killer, Undead Killer, etc.).</p></div>
<div class="boon-card"><h4>Poisoner</h4><p>Bonus Die to identify, extract, or create poisons/antidotes. Begin each session with 1 dose of poison (3d damage/round for 1d3+1 rounds; Hard Might check each round to end; Physician/Apothecary can counter with Tough Career roll). Requires Physician, Assassin, or Apothecary Career.</p></div>
<div class="boon-card"><h4>Quick Recovery</h4><p>+1 Life when recovering after combat. +1 Life/day when resting from injury.</p></div>
<div class="boon-card"><h4>Silver Tongue</h4><p>Bonus Die when lying, conning, fast-talking, or deceiving.</p></div>
<div class="boon-card"><h4>Sneaky</h4><p>Bonus Die where stealth is important.</p></div>
<div class="boon-card"><h4>Speedy</h4><p>Bonus Die on Initiative rolls (keep the die you prefer). Applies to tie-breaking rolls.</p></div>
<div class="boon-card"><h4>Strength Feats</h4><p>Bonus Die when breaking, lifting, pulling, or pushing things.</p></div>
<div class="boon-card"><h4>Talismonger</h4><p>Your collection of amulets and charms: anyone trying to harm you with magic takes a Penalty Die as long as you're wearing them.</p></div>
<div class="boon-card"><h4>The Devil's Own Luck</h4><p>Spend 2 Fate Points to reroll any dice roll — must keep the second result.</p></div>
<div class="boon-card"><h4>Weapon of Choice</h4><p>Pick a specific weapon type (e.g., "cutlasses"). Each Fate Point spent on Melee/Damage rolls with it gives +2 instead of +1. Fate spent before rolling gives a Bonus Die and +1 to result.</p></div>
`};

RulesData.sections['boons-social'] = {
  title: 'Societal Feats',
  content: `
<h2>Societal Feats</h2>
<div class="boon-card"><h4>Duelling School</h4><p>Member of a Duelling School. Master Techniques for 4 AP (instead of 5). Learn a new Dueling Style for 7 AP (instead of 10). School tasks or duels earn 1 Fate Point. Can ask fellow students for aid as seconds, etc.</p></div>
<div class="boon-card"><h4>Connected / Friends in High Places</h4><p>Contacts in the upper echelons. They give aid when it suits them. Earn 1 Fate when a Friend calls on you for a favor. Spend 1 Fate to receive a favor (access to important persons, information, influence with constabulary, etc.). Refusing too often can cost this Boon.</p></div>
<div class="boon-card"><h4>Friends in Low Places</h4><p>Contacts in criminal and shady circles. Spend 1 Fate to call on one for a favor (fences, hiding places, etc.). Earn 1 Fate when one of them betrays you.</p></div>
<div class="boon-card"><h4>Trusted Companion</h4><p>A loyal Level 3 retainer who accompanies you or can perform dangerous missions. Spend 1 Fate to bring them or send them on something important. If they get captured, earn 1 Fate when you rescue them. Spend 1 Fate for your companion to attempt to rescue you.</p></div>
`};

/* ════════════════════════════════════════════
   FLAWS
   ════════════════════════════════════════════ */
RulesData.sections['flaws-perm'] = {
  title: 'Permanent Flaws',
  content: `
<h2>Permanent Flaws</h2>
<p>These Flaws cannot normally be bought off with AP (GM may allow exceptions for extraordinary circumstances).</p>
<div class="flaw-card"><h4>Absent Minded</h4><p>Trouble with memory-based tasks. GM will spring forgotten appointments, names, or details on you. Earn 1 Fate when it causes a serious problem.</p></div>
<div class="flaw-card"><h4>Aether-Leak</h4><p>Tenuous connection to the Beyond. The rate at which you regain Flow is halved.</p></div>
<div class="flaw-card"><h4>Distinctive Appearance</h4><p>A memorable scar, tattoo, or physical quirk. Penalty Die to disguise yourself or maintain a low profile. Bounty hunters/spies get a Bonus Die to seek you out.</p></div>
<div class="flaw-card"><h4>Feels the Cold / Heat</h4><p>Penalty Die for any tasks in cold (or hot desert) environments.</p></div>
<div class="flaw-card"><h4>Fragile</h4><p>Maximum Life total reduced by 2.</p></div>
<div class="flaw-card"><h4>Illegal</h4><p>The Empire has laws against creatures like you existing within their territory.</p></div>
<div class="flaw-card"><h4>Missing Limb</h4><p>Penalty Die when the GM deems it appropriate (climbing, etc.). Earn 1 Fate when it causes serious trouble.</p></div>
<div class="flaw-card"><h4>Poor Hearing</h4><p>Penalty Die on Savvy checks using hearing. Earn 1 Fate when it causes serious problems.</p></div>
<div class="flaw-card"><h4>Poor Recovery</h4><p>Poor constitution — requires medical attention to recover Life. Recovers nothing from normal rest.</p></div>
<div class="flaw-card"><h4>Poor Vision</h4><p>Penalty Die when observing, spotting, or firing ranged weapons (when GM deems appropriate). Earn 1 Fate when it causes serious problems.</p></div>
<div class="flaw-card"><h4>Tragic Fate</h4><p>An unspeakable fortune awaits you. Gain +1 AP per session, but only the GM knows what your fate will be — and you can never be rid of it.</p></div>
<div class="flaw-card"><h4>Unsettling</h4><p>Something about you gives people an uneasy feeling. Penalty Die in social situations.</p></div>
`};

RulesData.sections['flaws-def'] = {
  title: 'Deficiency Flaws',
  content: `
<h2>Deficiency Flaws</h2>
<p>Things you simply are not good at.</p>
<div class="flaw-card"><h4>All Thumbs</h4><p>Penalty Die for fine detail work (picking locks, firing ranged weapons, fine crafting). Occasionally earn a Fate Point for fumbling.</p></div>
<div class="flaw-card"><h4>Beast-Scorned</h4><p>Animals don't like you. Penalty Die on all riding/animal handling. Bestial enemies tend to target you first.</p></div>
<div class="flaw-card"><h4>Can't Lie</h4><p>Penalty Die when deceiving, telling half-truths, or concealing knowledge when asked directly.</p></div>
<div class="flaw-card"><h4>City Dweller</h4><p>Penalty Die in outdoor survival situations.</p></div>
<div class="flaw-card"><h4>Combat Paralysis</h4><p>Often freeze in combat. Penalty Die when rolling Initiative.</p></div>
<div class="flaw-card"><h4>Country Bumpkin</h4><p>Penalty Die for urban survival and street smarts.</p></div>
<div class="flaw-card"><h4>Cowardly</h4><p>Penalty Die to resist fear effects (Close Calls, Terror ratings, etc.).</p></div>
<div class="flaw-card"><h4>Cursed</h4><p>Start each session with −1 Fate Point. Bad luck follows you constantly. Earn 1 Fate when the GM uses your bad luck against you. Curse can potentially be lifted through a major quest.</p></div>
<div class="flaw-card"><h4>Delicate</h4><p>Default Life total reduced by 2.</p></div>
<div class="flaw-card"><h4>Illiterate</h4><p>Cannot read or write; cannot take Careers requiring literacy. Can be bought off gradually (10 AP total; partial AP = partial literacy).</p></div>
<div class="flaw-card"><h4>Landlubber</h4><p>Penalty Die on activities at sea.</p></div>
<div class="flaw-card"><h4>Lumbering</h4><p>Penalty Die when balance is important (narrow bridges, ledges, etc.).</p></div>
<div class="flaw-card"><h4>Non-Combatant</h4><p>2 fewer points for Combat Abilities, but +6 Career points instead of 4. Mastering Techniques and raising Combat Abilities costs double AP.</p></div>
<div class="flaw-card"><h4>Primitive</h4><p>Penalty Die when dealing with modern technology (firearms, printing press, etc.).</p></div>
`};

RulesData.sections['flaws-soc'] = {
  title: 'Societal Flaws',
  content: `
<h2>Societal Flaws</h2>
<div class="flaw-card"><h4>Double Life</h4><p>Two separate identities (fop by day, highwayman by night, etc.). Earn 1 Fate when inconvenienced by the double life. Spend 1 Fate to exploit it.</p></div>
<div class="flaw-card"><h4>Evil Twin</h4><p>Someone who looks exactly like you causes you no end of problems. Earn 1 Fate when they cause a serious problem.</p></div>
<div class="flaw-card"><h4>Hapless Friend / Loved One</h4><p>Someone you are devoted to protecting who gets you into trouble. Earn 1 Fate when you take serious risk on their behalf.</p></div>
<div class="flaw-card"><h4>Hunted</h4><p>Wanted by authorities or a powerful enemy. Constantly evade agents trying to capture or kill you. Earn 1 Fate when you face those challenges.</p></div>
<div class="flaw-card"><h4>Infamous</h4><p>Known for a wicked deed. Penalty Die in social first impressions until trust is earned.</p></div>
<div class="flaw-card"><h4>Incompetent Servant</h4><p>Your terrible servant keeps fouling things up. Earn 1 Fate when you entrust them with something important (and they ruin it). You cannot seem to get rid of them.</p></div>
<div class="flaw-card"><h4>Obligation</h4><p>Bound to serve someone or some organization, or must care for a dependent. Earn 1 Fate when the Obligation is a serious inconvenience.</p></div>
<div class="flaw-card"><h4>Uncultured</h4><p>Speak only your native tongue. Cannot learn new languages while you have this Flaw; automatically fail foreign language rolls.</p></div>
<div class="flaw-card"><h4>Young</h4><p>Begin with only 3 Careers and 3 Career points. Maximum Career rank is 2 until this Flaw is bought off (when you come of age).</p></div>
`};

RulesData.sections['flaws-pers'] = {
  title: 'Personal Flaws',
  content: `
<h2>Personal Flaws</h2>
<div class="flaw-card"><h4>Arrogant</h4><p>Penalty Die dealing with provincials or foreigners your arrogance might offend.</p></div>
<div class="flaw-card"><h4>Braggart</h4><p>Often take credit for others' deeds and embellish your own. Penalty Die to give credit to someone else. Earn 1 Fate when boasting causes trouble.</p></div>
<div class="flaw-card"><h4>Commit To The Bit</h4><p>Hard time breaking character once in a role. Penalty Die on actions your current persona couldn't or wouldn't do. Earn 1 Fate for doing something counterproductive while playing the role.</p></div>
<div class="flaw-card"><h4>Delusions of Grandeur</h4><p>Overconfidence beyond all reason. Penalty Die in social situations when delusions cause inappropriate behavior. Earn 1 Fate when they cause serious trouble.</p></div>
<div class="flaw-card"><h4>Dramatic</h4><p>Very big emotions. When you lose your second point of Composure, you immediately lose the third as well. Earn 1 Fate for dramatically overreacting.</p></div>
<div class="flaw-card"><h4>Drunkard</h4><p>Roll a die when required to do something important: on a 1, you passed out (lose all Composure); on a 2 or lower, you are intoxicated (lose 1d3 Composure).</p></div>
<div class="flaw-card"><h4>Expensive Tastes</h4><p>When buying items, lose an additional point of Wealth/Loot.</p></div>
<div class="flaw-card"><h4>Good-For-Nothing</h4><p>Hate honest work. During downtime doing productive labor, lose 1 Composure (only regained by indulging in vice).</p></div>
<div class="flaw-card"><h4>Greed</h4><p>Cannot resist a chance to make money. Penalty Die when tempted by the offer of cash.</p></div>
<div class="flaw-card"><h4>Gullible</h4><p>Penalty Die to resist being persuaded that something is a good idea when it isn't.</p></div>
<div class="flaw-card"><h4>Hopeless Romantic</h4><p>Always falling in love with the wrong person. GM tells you when you've fallen for someone. Penalty Die to resist wooing them or doing all you can to make them happy. Earn 1 Fate when it causes bad things.</p></div>
<div class="flaw-card"><h4>Hot-Headed</h4><p>Penalty Die to suppress anger. Earn 1 Fate when anger causes trouble.</p></div>
<div class="flaw-card"><h4>Lazy</h4><p>Penalty Die for serious physical effort lasting more than a moment, and for getting up early. Hiking, carrying, and chases are not for you.</p></div>
<div class="flaw-card"><h4>Lust</h4><p>Penalty Die on Savvy checks to resist the charms of attractive people. Earn 1 Fate when it causes significant problems.</p></div>
<div class="flaw-card"><h4>Obsession</h4><p>Penalty Die on all rolls that require you to ignore the object of your obsession when in its presence. Earn 1 Fate when the obsession creates trouble.</p></div>
<div class="flaw-card"><h4>Phobia</h4><p>Fear treated as Terror rating 3. When confronted: Daring roll at −3. Success → Fight response (+1 to all rolls for 1 round). Failure → Flight response (lose 1 Composure per round you don't flee; repeat each turn). At 0 Composure: −4 to all rolls except fleeing. Cannot spend Fate to regain Composure from the Phobia.</p></div>
<div class="flaw-card"><h4>Savage</h4><p>Unseemly relish for violence. Penalty Die when dealing with strangers in the aftermath of battle or in potentially violent situations.</p></div>
<div class="flaw-card"><h4>Soft-Hearted</h4><p>Cannot be cruel. Penalty Die when trying to do something unkind. Earn 1 Fate when your kindness gets you in trouble.</p></div>
<div class="flaw-card"><h4>Spendthrift</h4><p>Chronically broke. Penalty Die in situations where lack of funds matters. Earn 1 Fate when it creates serious problems.</p></div>
<div class="flaw-card"><h4>Superstitious</h4><p>Penalty Die when forced to do "bad luck" things or go to haunted places. Earn 1 Fate when thrust into such situations.</p></div>
<div class="flaw-card"><h4>Taciturn</h4><p>Rarely speaks. Penalty Die in most social situations.</p></div>
<div class="flaw-card"><h4>Terrible Secret</h4><p>Something you cannot let others know. Earn 1 Fate when protecting the secret causes you serious trouble.</p></div>
<div class="flaw-card"><h4>Terrible Work Ethic</h4><p>When doing something for the group off-camera, roll a d6: on a 3 you didn't finish, on a 2 you didn't start, on a 1 you half-assed it and something has gone seriously wrong.</p></div>
<div class="flaw-card"><h4>Trusting</h4><p>Always take people at their word. Earn 1 Fate when your trust gets you in trouble.</p></div>
<div class="flaw-card"><h4>Untrustworthy</h4><p>Your word alone is never good enough. Penalty Die when someone must believe or trust you.</p></div>
<div class="flaw-card"><h4>Vice</h4><p>Addicted to something; need it daily to function fully. Without it for more than a day: Penalty Die to all rolls.</p></div>
<div class="flaw-card"><h4>Zealot</h4><p>Penalty Die when forced to be civil to non-believers. Earn 1 Fate when your zeal causes serious problems.</p></div>
`};

/* ════════════════════════════════════════════
   ADVANCEMENT
   ════════════════════════════════════════════ */
RulesData.sections['advancement'] = {
  title: 'Advancement',
  content: `
<h2>Advancement Points</h2>
<p>The GM awards <strong>1–3 AP per session</strong> (default 2). Spent between sessions to improve your character.</p>
<p><em>Note: Default H+I converts unspent Fate to XP at session end — this campaign does NOT use that rule.</em></p>

<h3>Raising Attributes (Qualities)</h3>
<table>
  <tr><th>From → To</th><th>Cost</th></tr>
  <tr><td>−1 → 0</td><td>10 AP</td></tr>
  <tr><td>0 → 1</td><td>15 AP</td></tr>
  <tr><td>1 → 2</td><td>20 AP</td></tr>
  <tr><td>2 → 3</td><td>25 AP</td></tr>
  <tr><td>3 → 4</td><td>35 AP</td></tr>
  <tr><td>4 → 5</td><td>45 AP</td></tr>
  <tr><td>5 → 6*</td><td>55 AP</td></tr>
</table>
<p>*Max is 5 unless a Boon raises it higher (e.g., Herculean Strength lets Might reach 6).</p>

<h3>Raising Combat Abilities</h3>
<table>
  <tr><th>From → To</th><th>Cost</th></tr>
  <tr><td>−1 → 0</td><td>5 AP</td></tr>
  <tr><td>0 → 1</td><td>10 AP</td></tr>
  <tr><td>1 → 2</td><td>15 AP</td></tr>
  <tr><td>2 → 3</td><td>20 AP</td></tr>
  <tr><td>3 → 4</td><td>25 AP</td></tr>
  <tr><td>4 → 5</td><td>30 AP</td></tr>
</table>
<p>Maximum Combat Ability is 5.</p>

<h3>Buying & Raising Careers</h3>
<table>
  <tr><th>From → To</th><th>Cost</th></tr>
  <tr><td>New → 0</td><td>10 AP</td></tr>
  <tr><td>0 → 1</td><td>5 AP</td></tr>
  <tr><td>1 → 2</td><td>10 AP</td></tr>
  <tr><td>2 → 3</td><td>15 AP</td></tr>
  <tr><td>3 → 4</td><td>20 AP</td></tr>
  <tr><td>4 → 5</td><td>25 AP</td></tr>
  <tr><td>5 → 6*</td><td>30 AP</td></tr>
</table>
<p>*Max is 5 unless you have the Gifted Boon for that Career.</p>

<h3>Buying & Raising Domains</h3>
<table>
  <tr><th>From → To</th><th>Cost</th></tr>
  <tr><td>−1 → 0</td><td>10 AP</td></tr>
  <tr><td>0 → 1</td><td>15 AP</td></tr>
  <tr><td>1 → 2</td><td>20 AP</td></tr>
  <tr><td>2 → 3</td><td>25 AP</td></tr>
  <tr><td>3 → 4</td><td>35 AP</td></tr>
  <tr><td>4 → 5</td><td>45 AP</td></tr>
</table>

<h3>Other Costs</h3>
<table>
  <tr><th>Purchase</th><th>Cost</th></tr>
  <tr><td>Buy a new Boon</td><td>10 AP</td></tr>
  <tr><td>Buy off a Flaw</td><td>10 AP</td></tr>
  <tr><td>Master a Technique</td><td>5 AP</td></tr>
  <tr><td>Master a Technique (Duelling School member)</td><td>4 AP</td></tr>
  <tr><td>Learn a new Dueling Style</td><td>10 AP</td></tr>
  <tr><td>Learn a new Dueling Style (School member)</td><td>7 AP</td></tr>
</table>
`};

/* ════════════════════════════════════════════
   AREA OF EFFECT
   ════════════════════════════════════════════ */
RulesData.sections['aoe'] = {
  title: 'Area of Effect',
  content: `
<h2>Area of Effect</h2>
<h3>Explosions & Emanations</h3>
<table>
  <tr><th>Size</th><th>Radius</th><th>Targets</th></tr>
  <tr><td><strong>Small</strong></td><td>~5 ft</td><td>Target + anyone engaged with that target</td></tr>
  <tr><td><strong>Medium</strong></td><td>~10 ft</td><td>Everyone in a small enclosed space; or target + 1d3 nearby people (plus anyone engaged with them)</td></tr>
  <tr><td><strong>Large</strong></td><td>20 ft+</td><td>Everyone in a mid-sized space; or 1d6 targets per 10 ft radius (2d6 at 20 ft, 4d6 at 40 ft) + anyone engaged with them</td></tr>
</table>
<p>When picking targets, start at the center of the blast and move outward to the next-closest, skipping anyone already affected.</p>

<h3>Cones</h3>
<ul>
  <li>Generally affects only <strong>1 target</strong> surrounding the point of origin.</li>
  <li>Footwork may be used to affect all surrounding targets, at a difficulty modifier equal to the number of targets (+2 for two, +3 for three, etc.).</li>
  <li>Dice rolls for number of targets are <strong>one size smaller</strong> (d4 becomes d3, d3 becomes d2, etc.).</li>
</ul>
`};
