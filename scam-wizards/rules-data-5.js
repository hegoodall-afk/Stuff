/* rules-data-5.js — Races, Origins, Domains, Careers, Arms & Armor */

/* ════════════════════════════════════════════
   RACES
   ════════════════════════════════════════════ */
RulesData.sections['races'] = {
  title: 'Races',
  content: `
<h2>Races</h2>
<p>Each race has innate <strong>Domain affinities</strong>, default Boons, and sometimes default Flaws. Affinities let you start with those Domains at no extra cost, or make them easier to learn.</p>

<div class="boon-card">
<h4>Human <span style="font-size:0.75rem;color:var(--text-dim);font-weight:normal">(Fullblood)</span></h4>
<p><strong>Affinities:</strong> Choose any two Elements</p>
<p>By far the most common race. Humans are hypersocial — always able to call in a favor or "know someone who knows someone." Expert at reading social cues, disguise, impersonation, and passing unnoticed in crowds.</p>
<p><strong>Boons:</strong> I Know A Guy, Rumor Mill, Social Chameleon</p>
</div>

<div class="boon-card">
<h4>Elf</h4>
<p><strong>Affinities:</strong> Life, plus either Time, Fate, or one Element</p>
<p>The Empire's second-most common race. Thin, angular, pointy-eared. Famed for mastery of the Life domain. Long-lived, often wealthy, sometimes insufferably insular. Elftowns exist in most major cities.</p>
<p><strong>Boons:</strong> Long Life, Connected, Elf Technology &nbsp;|&nbsp; <strong>Flaws:</strong> Expensive Tastes, Fragile, Arrogant (common)</p>
</div>

<div class="boon-card">
<h4>"Elf" <span style="font-size:0.75rem;color:var(--text-dim);font-weight:normal">(Changeling / Fae-blood)</span></h4>
<p><strong>Affinities:</strong> Dream, Treachery, plus either Fate, Bane, or an Element</p>
<p>Crossbreeds between faeries and humans. Appear identical to elves but possess unusual magical talents. Lead lives of crime, unpopular with actual elves. Occasionally sought out for fae-related problems.</p>
<p><strong>Boons:</strong> Changeling, Beguiling, Long Life &nbsp;|&nbsp; <strong>Flaws:</strong> Weird Problems, Dramatic, Dark Secret</p>
</div>

<div class="boon-card">
<h4>Dragontouched <span style="font-size:0.75rem;color:var(--text-dim);font-weight:normal">(Kindled / Ashers)</span></h4>
<p><strong>Affinities:</strong> Fire, Destruction, Glory</p>
<p>Humans carrying dragonfire in their blood. Peculiar eyes, iridescent skin, sometimes patches of scales. Physically resilient, magically talented. Constantly feel uncomfortably warm; prefer cold areas. Known for saying things better left unspoken.</p>
<p><strong>Boons:</strong> Firefriend, Prodigy, Legacy, Herculean Strength, Thick Skin &nbsp;|&nbsp; <strong>Flaws:</strong> Dramatic, Burning, Arrogant</p>
</div>

<div class="boon-card">
<h4>Grimfolk <span style="font-size:0.75rem;color:var(--text-dim);font-weight:normal">(Grims / Curseborn)</span></h4>
<p><strong>Affinities:</strong> Death, Bane, Shadow</p>
<p>Descended from those affected by an ancient curse. Prematurely silvered hair, split irises, eerie air. Milk spoils faster, candles flicker, mirrors reflect oddly around them. Resistant to curses, disease, and magical afflictions despite being otherwise notably unlucky. Often found in undertaking, divination, or debt collection.</p>
<p><strong>Boons:</strong> Banetouched &nbsp;|&nbsp; <strong>Flaws:</strong> Cursed, Laconic, Unsettling</p>
</div>

<div class="boon-card">
<h4>Vitralis</h4>
<p><strong>Affinities:</strong> Time, Light, Earth</p>
<p>Descended from an alchemical experiment for immortality, their blood carries traces of liquid glass. Bodies slowly calcify over centuries. Long-lived; prize knowledge and lasting things. Some wander and experience everything before calcification; others build wealth through extreme longevity.</p>
<p><strong>Boons:</strong> Long Life, Resilient</p>
</div>

<div class="boon-card">
<h4>Spellforged <span style="font-size:0.75rem;color:var(--text-dim);font-weight:normal">(Warborn)</span></h4>
<p><strong>Affinities:</strong> Strife, Shield, Destruction</p>
<p>Descendants of war mages who sought the perfect soldiers. Faint glowing veins, unnaturally smooth skin. Naturally resistant to spells, heightened reflexes, can unconsciously dampen magic. Often disciplined, wary of authority, prone to restlessness. Sometimes called "Warrats" pejoratively.</p>
</div>

<div class="boon-card">
<h4>Gildblood</h4>
<p><strong>Affinities:</strong> Gold, Mind, one Element</p>
<p>Descended from a noble bloodline infused with alchemical gold. Gleaming coin-like irises, strangely flawless skin. Heal unnaturally fast, but bodies reject common metals — burning at the touch of iron, highly susceptible to poison. Carry an aura of authority; people believe them even when obviously lying.</p>
<p><strong>Flaws:</strong> Iron Allergy, Arrogant, Dramatic, Poisonfear (common)</p>
</div>

<div class="boon-card">
<h4>Balkar <span style="font-size:0.75rem;color:var(--text-dim);font-weight:normal">(Morrowflesh / Twists)</span></h4>
<p><strong>Affinities:</strong> Life, Horizon, plus Water or Blood</p>
<p>Carry a hereditary trait of rapid regeneration — but what grows back isn't always the same as before. Wounds heal in moments but their bodies shift unpredictably. Overrepresented among pit fighters, monster hunters, adventurers, and toxic waste clearers. Rumored (falsely) to eventually mutate into monsters.</p>
<p><strong>Boons:</strong> Balkar Regeneration, Resilient &nbsp;|&nbsp; <strong>Flaws:</strong> Mutation, Balkar-Drift</p>
</div>

<div class="boon-card">
<h4>Veilkin <span style="font-size:0.75rem;color:var(--text-dim);font-weight:normal">(Fades / Weirds)</span></h4>
<p><strong>Affinities:</strong> Eldritch, Horizon, Storm</p>
<p>Descendants of an old pact between mortals and something beyond the stars. Their presence makes the air heavier, shadows linger too long, and they never age quite right. Often become priests, scholars, or mystics. Talent for seeing through magical illusion. Prone to seeing things that aren't quite there.</p>
<p><strong>Flaws:</strong> Madness, Unsettling</p>
</div>

<div class="boon-card">
<h4>Hollowborn <span style="font-size:0.75rem;color:var(--text-dim);font-weight:normal">(Murksouls)</span></h4>
<p><strong>Affinities:</strong> Death, Soulcraft, Fate</p>
<p>Humans tainted by an echo of an ancient necromantic disaster. Appear human but lack physical warmth. Slow heartbeats, cool skin, dulled emotions. Not truly undead but often mistaken for ghosts. Many are wanderers; produced many of the greatest soulcrafters. Sometimes mirrors fail to reflect them properly.</p>
<p><strong>Flaws:</strong> Unsettling</p>
</div>

<div class="boon-card">
<h4>Aetherwrought</h4>
<p><strong>Affinities:</strong> Aether, Life, Earth, Destruction</p>
<p>Born from areas corrupted by raw aether, carrying aether-crystals burning within their flesh. Often mistaken for Vitralis. Prone to destructive insanity and magical disasters. Their presence carries mutative aether radiation. Their existence is generally illegal.</p>
<p><strong>Flaws:</strong> Illegal, Madness, Mutation</p>
</div>

<div class="boon-card">
<h4>Thornheart <span style="font-size:0.75rem;color:var(--text-dim);font-weight:normal">(Floret)</span></h4>
<p><strong>Affinities:</strong> Life, Fate, Dream</p>
<p>Ancient plant-human hybrids. Skin and hair may resemble flower petals in color and texture; thorny spikes sometimes emerge. Need sunlight on their skin to stay healthy; wounds sometimes close with roots instead of flesh. Thorns become more dense with age, making them stronger but less social. Often herbalists, entertainers, healers, or wandering mystics. Notably poor eyesight.</p>
<p><strong>Boons:</strong> Long Life, Resilient, Poison Resistance &nbsp;|&nbsp; <strong>Flaws:</strong> Irritable, Flammable, Poor Vision</p>
</div>

<div class="boon-card">
<h4>Culi <span style="font-size:0.75rem;color:var(--text-dim);font-weight:normal">(Crafted / Homunculi)</span></h4>
<p><strong>Affinities:</strong> Varies based on creation</p>
<p>Artificial people with extraordinarily powerful physiques and often little talent for magic. Most crafted as warriors or laborers; some as custom-built heirs for wealthy families. Killing or enslaving them became illegal in a recent decade. Note: it is extremely rude to call them "golems."</p>
</div>
`};

/* ════════════════════════════════════════════
   ORIGINS
   ════════════════════════════════════════════ */
RulesData.sections['origins'] = {
  title: 'Origins',
  content: `
<h2>Origins</h2>
<p>An Origin explains how your character came to have magical abilities. Each provides starting Domain affinities plus any special Boons or Flaws. The Origin shapes your character's history and ties to the world.</p>

<div class="boon-card"><h4>Wizard-School Dropout</h4>
<p><strong>Affinities:</strong> Choose one Element and one Unusual</p>
<p>You attended the Gilded Arcanum but failed to earn the mark of Arcanist. You may still have contacts there — assuming your departure wasn't too disastrous. You've also got student debt.</p>
<p><strong>Flaws:</strong> Debts</p></div>

<div class="boon-card"><h4>Troubadour of the Free Cities</h4>
<p><strong>Affinities:</strong> Dream, Air, Horizon</p>
<p>Bard, spy, fixer, con artist — a highly-trained agent of the Free Cities (or trained by one). You're quite offended by any suggestion you're more than a simple entertainer. Messengers from your secretive superiors may occasionally demand your services.</p>
<p><strong>Flaws:</strong> Duties, Hunted</p></div>

<div class="boon-card"><h4>Eldritch Pact</h4>
<p><strong>Affinities:</strong> Eldritch, Dream, Bane</p>
<p>You spoke to something from the Eldritch Realms and survived. You have strange powers and often dream of tentacles. Occasionally, your inhuman patron assigns incomprehensible tasks.</p>
<p><strong>Flaws:</strong> Duties, Madness, Mutation</p></div>

<div class="boon-card"><h4>Fae "Guest"</h4>
<p><strong>Affinities:</strong> Dream, Mind, Life</p>
<p>A faery noble kept you in a fae palace as a companion. You learned various magics there. The passage of time in the fae realms doesn't match the world's, leaving you potentially very out of date with current events.</p>
<p><strong>Flaws:</strong> Madness, Timelost, Expensive Tastes, Dramatic</p></div>

<div class="boon-card"><h4>Alchemical Experiment</h4>
<p><strong>Affinities:</strong> Choose any one… or a second Race and two additional Flaws</p>
<p>Out of extreme desperation or extreme boredom you allowed an alchemist to experiment on you — and survived. The domains you pick determine how much legal trouble the alchemist would be in if it gets out.</p>
<p><strong>Flaws:</strong> Madness, Mutation</p></div>

<div class="boon-card"><h4>Discredited Researcher</h4>
<p><strong>Affinities:</strong> One Unusual plus one Element or Tainted</p>
<p>Your brilliant theory was suppressed by jealous rivals who convinced the authorities your perfectly-reasonable experiments were a "public hazard." Pfah! Those cowards, mewling about lab safety and working conditions.</p>
<p><strong>Flaws:</strong> Debts, Madness, Unpopular, Dramatic</p></div>

<div class="boon-card"><h4>Artifact "Owner"</h4>
<p><strong>Affinities:</strong> Any two Unusual</p>
<p>You came into possession of a mysterious (and probably highly illegal) ancient relic, which awakened magical powers. You must regularly interact with it to maintain your powers — which would be less of a problem if it weren't so godsdammed haunted.</p>
<p><strong>Boons:</strong> Relic &nbsp;|&nbsp; <strong>Flaws:</strong> Haunted, Cursed Relic</p></div>

<div class="boon-card"><h4>Blessed</h4>
<p><strong>Affinities:</strong> One Element and one Unusual</p>
<p>You met some form of transcendent creature and received its blessing. For some reason, explaining this more clearly to people doesn't help your reputation at all.</p>
<p><strong>Flaws:</strong> Unpopular, Dramatic</p></div>

<div class="boon-card"><h4>Riftwarped</h4>
<p><strong>Affinities:</strong> Bane, Aether, one Element</p>
<p>A rare survivor of a warprift — and still human. You keep this vigorously secret, as discovery would likely result in your being considered a monster to be slain.</p>
<p><strong>Flaws:</strong> Madness, Mutation, Illegal</p></div>

<div class="boon-card"><h4>Astian Templar</h4>
<p><strong>Affinities:</strong> Shield, Fate, Treachery</p>
<p>Trained in a hidden Wandering Temple, sent out to work the will of the mysterious lost goddess Astia. Your life of crime began as a means to fund mysterious tasks received via messages coded in fate and happenstance.</p>
<p><strong>Flaws:</strong> Duties, Debts, Unpopular</p></div>

<div class="boon-card"><h4>Circus of the Bizarre</h4>
<p><strong>Affinities:</strong> Dream, Treachery, and one Element</p>
<p>Trained by the legendary (and legendarily cursed) outlaw carnival. Even not being a member anymore, you're still weird and prone to bizarre drama. Polite society declines to acknowledge the Circus even exists — especially those who've attended a performance.</p>
<p><strong>Flaws:</strong> Madness, Dramatic</p></div>

<div class="boon-card"><h4>Prodigy</h4>
<p><strong>Affinities:</strong> Choose any domain twice, plus Aether or Glory</p>
<p>One of your parents likely wasn't what they appeared to be. Born with exceptional talent in one Domain and no real idea of why — perhaps a secret faery noble, dragon, or embodied spirit in the family tree.</p>
<p><strong>Boons:</strong> Prodigy</p></div>

<div class="boon-card"><h4>Sypran Gladiator</h4>
<p><strong>Affinities:</strong> Strife, Fire, Beast or Air</p>
<p>You were cast into gladiator pits as a "honored servant" of the Great City of Syprus's murderous gods. When they sent gladiators against the Empire, you took the opportunity to seek a better-compensated and more-voluntary career — wishing the "Wise Masters" well in their future endeavors.</p></div>

<div class="boon-card"><h4>Lost Library Orphan</h4>
<p><strong>Affinities:</strong> Mind, Time, Dream</p>
<p>Abandoned in the fabled Lost Library hidden in the Elder Labyrinth, raised by the Library's mysterious Keepers. You know secret paths and hidden reading rooms, but some books are best left unopened. The library's guardians are not pleased you left with their secrets.</p>
<p><strong>Flaws:</strong> Haunted</p></div>

<div class="boon-card"><h4>The Taken</h4>
<p><strong>Affinities:</strong> Aether, Fate, two Elements</p>
<p>You were possessed by an aetherial spirit, and perhaps still are. Prone to glowing green eyes, mutations, a bizarre voice, and symptoms of insanity. Most people know what a Taken is and are unlikely to believe your protestations.</p>
<p><strong>Flaws:</strong> Madness, Mutation, Illegal, Hunted</p></div>

<div class="boon-card"><h4>Swordsworn</h4>
<p><strong>Affinities:</strong> Strife, Glory, Shield</p>
<p>You've pledged yourself to the Lord of Battles, dedicating your life to glory and adventure. Like most Swordsworn, this mostly involves drinking and getting in fights. There is no sin but cowardice!</p>
<p><strong>Flaws:</strong> Duties, Dramatic</p></div>

<div class="boon-card"><h4>Nightsworn</h4>
<p><strong>Affinities:</strong> Shadow, Bane, Treachery</p>
<p>A member of the most mysterious of secret organizations — spies, assassins, thieves. Each member has their own beliefs about the brotherhood's true purpose, as it's forbidden to speak of these beliefs to anyone, including other Nightsworn.</p>
<p><strong>Flaws:</strong> Duties, Debts</p></div>

<div class="boon-card"><h4>Arkhovian Tomb Raider</h4>
<p><strong>Affinities:</strong> Death, Light, Fate</p>
<p>Defying taboos, Legion blockades, and common sense, you've explored Arkhovian ruins. You've encountered hateful undead, bizarre magics, and strange books. Arkhovia has changed you. You spend a fair amount of time hoping you don't have necroplague.</p>
<p><strong>Flaws:</strong> Necroplague, Haunted, Madness</p></div>

<div class="boon-card"><h4>Stormtouched</h4>
<p><strong>Affinities:</strong> Storm, Fate, plus either Air, Destruction, Horizon, or Frost</p>
<p>Trapped in a Wyrdstorm and somehow survived. Some of the storm lives in you — eyes that crackle with lightning, a tendency to electrocute your surroundings, and a remarkable lack of impulse control.</p>
<p><strong>Flaws:</strong> Madness, Dramatic</p></div>

<div class="boon-card"><h4>Disbarred Lexomancer</h4>
<p><strong>Affinities:</strong> Word, Mind, Treachery</p>
<p>A former attorney specializing in magical contracts with Djinn, spirits, and the occasional faery — until inevitable disbarment for misconduct. Your training still serves you, especially with people who don't know your background. You still have a professional obligation to harm other Lexomancers you meet.</p>
<p><strong>Flaws:</strong> Unpopular, Debts</p></div>

<div class="boon-card"><h4>Downtown Alchemist</h4>
<p><strong>Affinities:</strong> Soulcraft, Bane, Water</p>
<p>You live beneath the streets, performing experiments and trading alchemical assistance for resources. Your journey began as the apprentice/test subject of your mentor, who you remember fondly when you look on some parts of their remains in your study.</p>
<p><strong>Flaws:</strong> Debts, Mutation</p></div>

<p style="color:var(--text-dim);font-size:0.85rem;margin-top:16px"><em>Many more Origins exist — the above are a representative selection. Talk with your GM about custom Origins.</em></p>
`};

/* ════════════════════════════════════════════
   DOMAINS
   ════════════════════════════════════════════ */
RulesData.sections['domains'] = {
  title: 'Domains',
  content: `
<h2>Domains</h2>
<p>A Domain is a type of magical energy a character can channel. Your <strong>Domain rank</strong> (0–5) determines the power of Arts drawn from it. The three Magic Combat Abilities (Sorcery, Resonance, Clarity) work across all Domains you know.</p>
<p>See the <strong>Magic</strong> section for the combat Arts (Bolt, Blast, Beam, etc.) that use any Domain. Domain-specific Arts also exist — ask your GM.</p>

<h3>Elements <span style="font-size:0.8rem;font-weight:normal;color:var(--text-dim)">(common, widely accepted)</span></h3>
<div class="boon-card"><h4>Air</h4><p>Airbending, stealth, communication, ranged attacks, speed and movement. Air and Water tend to be the most common forms of countermagic. Air adepts sometimes wear distinctive kite-like capes.</p></div>
<div class="boon-card"><h4>Beast</h4><p>Animal control, abilities, and animal transformation. Fear, survival, senses, violence.</p></div>
<div class="boon-card"><h4>Earth</h4><p>Earthbending, crafting, strength, melee combat, force, gravity, defense. Many Arts require being in direct contact with the ground. Earth adepts tend to favor large two-handed weapons.</p></div>
<div class="boon-card"><h4>Fire</h4><p>Firebending, explosions, aggressive attacks, mayhem. Inspiration, vision. Weak on defense. Fire adepts often shun weapons in combat; pyromancers tend to dress cheaply (firecraft is hard on the wardrobe).</p></div>
<div class="boon-card"><h4>Frost</h4><p>Icebending, cold attacks, stasis, AoE hindrances, protection.</p></div>
<div class="boon-card"><h4>Life</h4><p>Healing, growth, transformation; plant control, manipulation of lifeforce. Biomancers craft bizarre creatures and strange living tools. They're also notoriously weird.</p></div>
<div class="boon-card"><h4>Light <span style="font-size:0.75rem;font-weight:normal">("Dawn" in elf tradition)</span></h4><p>Lasers, vision, stealth and anti-stealth, speed, communication, inspiration, performance.</p></div>
<div class="boon-card"><h4>Mind</h4><p>Telepathy, psychic attacks and defenses, memory, mind control. Often distrusted — many conceal this gift. Associated with the Couatl, legendary creatures of dangerous secrets.</p></div>
<div class="boon-card"><h4>Shadow <span style="font-size:0.75rem;font-weight:normal">("Twilight" in elf tradition)</span></h4><p>Stealth, movement, conjuring, deception, fear, mimicry. A mild association with spiders and certain unpleasant extradimensional entities.</p></div>
<div class="boon-card"><h4>Storm</h4><p>Lightning, weather control, movement, large destructive forces. Storm adepts tend to be warriors first; believed to have been created by weaponizing aeromancy. Often heavily armored, but sometimes forego weapons.</p></div>
<div class="boon-card"><h4>Water</h4><p>Waterbending, healing, movement, cleansing, countermagic. Several Arts allow rapid movement in or under water or long-distance perception across rivers. Hydromancers are notoriously mercurial.</p></div>
<div class="boon-card"><h4>Death</h4><p>Negative energy attacks, curses, life-stealing; endings, transitions. Using death magic to achieve immortality is considered wildly ill-advised, even centuries after the Fall of Arkhovia.</p></div>

<h3>Unusual <span style="font-size:0.8rem;font-weight:normal;color:var(--text-dim)">(rarer, requires specific background)</span></h3>
<div class="boon-card"><h4>Bane</h4><p>Curses, poison, disease, fear, misfortune. Also useful for wardings.</p></div>
<div class="boon-card"><h4>Destruction <span style="font-size:0.75rem;font-weight:normal">("Rage" to elves)</span></h4><p>Causing harm, wrecking things, destroying objects, countermagic, and general carnage. Quite prone to collateral damage. Scholarship holds it's a "perfected" balance between Aether and Void energies.</p></div>
<div class="boon-card"><h4>Dream</h4><p>Illusions, sleep, beauty, prophecy, mental influence, subconscious realm, faerie weirdness. Dream magic has hazards — connections can linger between adept and target (Law of Entanglement). Fatigue or emotional stress affects dream arts more intensely. Incautious use can attract fae spirits and hungry nightmares.</p></div>
<div class="boon-card"><h4>Eldritch</h4><p>Madness, monsters, mutation, weirdness. While not strictly illegal in the Empire, eldritch adepts have a tendency to get dragged away by the inquisition — often at the behest of the locals, who correctly note that eldritch adepts make terrible neighbors.</p></div>
<div class="boon-card"><h4>Fate</h4><p>Luck, prophecy, probability, coincidence.</p></div>
<div class="boon-card"><h4>Glory</h4><p>Strength, heroic prowess, inspiration, beauty, self-improvement, and battle fervor. Traditionally associated with dragons.</p></div>
<div class="boon-card"><h4>Horizon</h4><p>Distance, far-seeing, travel, and the interplay of the known and unknown.</p></div>
<div class="boon-card"><h4>Shield</h4><p>Protection. Some Arts use an actual shield; some don't.</p></div>
<div class="boon-card"><h4>Soulcraft <span style="font-size:0.75rem;font-weight:normal">(it's rude to call it necromancy)</span></h4><p>Imbuing bits of ghoststuff into inanimate objects to create "haunted" items or animating objects. Also used to make zombies, though professional soulcrafters more often create animated suits of armor as servants.</p></div>
<div class="boon-card"><h4>Strife <span style="font-size:0.75rem;font-weight:normal">("Fury" to elves)</span></h4><p>Combat, weapons, hostility. Many Strife Arts require mastery of a martial maneuver before they can be used. <em>Rare.</em></p></div>
<div class="boon-card"><h4>Time</h4><p>Speed, stasis, prophecy. Actual time travel into the past is very difficult and breaks things in bizarre ways.</p></div>
<div class="boon-card"><h4>Word</h4><p>Power drawn from promises, contracts, and divine law. Communication, inspiration, history. <em>Rare.</em></p></div>

<h3>Tainted <span style="font-size:0.8rem;font-weight:normal;color:var(--text-dim)">(dangerous, restricted, or illegal)</span></h3>
<div class="boon-card"><h4>Aether <span style="font-size:0.75rem;font-weight:normal">("Divine Fire" / "Warpfire")</span></h4><p>The raw arcane energy of the Beyond — destructive, transmutative, corruptive. Inimical to most life. A source of power for ambitious arcanists and a foundation of magical research, but also a source of danger. The Beyond is inhabited by dangerous spirits and strange entities. Oddly, study of the Aether is foundational to the Academy's research and not usually illegal — but adepts have a reputation for being <em>peculiar.</em></p></div>
<div class="boon-card"><h4>Blood</h4><p>Horror movie shit. Largely limited to the nastiest types of cults. Also, sometimes, ambitious vampires.</p></div>
<div class="boon-card"><h4>Hunger</h4><p>Consumption, absorption, and taking power from others. Fills the adept with boundless craving for the life force of others. Rarely seen outside cannibal cultists and the undead — partly because attunement to the Hunger domain is a great way to end up undead.</p></div>
<div class="boon-card"><h4>Void <span style="font-size:0.75rem;font-weight:normal">("Hate" to elves)</span></h4><p>The power of the Abyss and the ruination of all existence. Entropy, malice, and vile transformations, said to be tainted by the corpse of the dead god Chthon. Seldom drawn upon by anyone but the Bloodsworn, Chthon's depraved cultists.</p></div>

<h3>Rare <span style="font-size:0.8rem;font-weight:normal;color:var(--text-dim)">(restricted to specific races or groups)</span></h3>
<div class="boon-card"><h4>Gold</h4><p>Refinement, improvement, transformation (the alchemical ideals around gold). Mostly restricted to Gildbloods.</p></div>
<div class="boon-card"><h4>Treachery</h4><p>Subterfuge, betrayal, and manipulation. There is no formal name for the Treachery domain, since no one who has it would admit it.</p></div>
`};

/* ════════════════════════════════════════════
   CAREERS
   ════════════════════════════════════════════ */
RulesData.sections['careers'] = {
  title: 'Careers',
  content: `
<h2>Careers</h2>
<p>Careers represent your character's past vocations. Add your Career rank to any relevant non-combat roll. Careers with <strong>★ Combat</strong> can be added to certain combat rolls. Careers with <strong>★ Magic</strong> are magic-adjacent and may be added to some spell rolls.</p>
<p><strong>Rank 0</strong> = trained; <strong>Rank 1–2</strong> = skilled; <strong>Rank 3–4</strong> = expert; <strong>Rank 5+</strong> = master</p>

<table>
  <tr><th>Career</th><th>★</th><th>Useful For</th></tr>
  <tr><td><strong>Academic</strong></td><td></td><td>Research, history, foreign languages, university politics. Choose an area of specialty.</td></tr>
  <tr><td><strong>Acrobat</strong></td><td></td><td>Performance, agility, contortion, dance, climbing, reading a crowd.</td></tr>
  <tr><td><strong>Alchemist</strong></td><td></td><td>Chemistry, potions, identifying substances, creating inventions, deciphering formulae.</td></tr>
  <tr><td><strong>Apothecary</strong></td><td></td><td>Medicine, poisons, remedies, health, plants and herbs, diseases.</td></tr>
  <tr><td><strong>Arcanist</strong></td><td>★ Magic</td><td>Arcane lore, identifying magics, magical history, university politics. Usually a Gilded Arcanum graduate.</td></tr>
  <tr><td><strong>Artist</strong></td><td></td><td>Creating art, etiquette, negotiations with patrons.</td></tr>
  <tr><td><strong>Assassin</strong></td><td>★ Combat</td><td>Sneak attack bonuses, poisons, sneaking, disguise, city lore.</td></tr>
  <tr><td><strong>Beastmaster</strong></td><td></td><td>Training, identifying, and knowing about animals. Mounts, hounds, messenger birds, gladiatorial warbeasts.</td></tr>
  <tr><td><strong>Binder (Artifex)</strong></td><td>★ Magic</td><td>Haunted/magic item creation and evaluation, ghost lore, industrial lore, negotiations. Practices Soulcraft.</td></tr>
  <tr><td><strong>Brigand</strong></td><td>★ Combat</td><td>Intimidation, horsemanship, stealth. +1 Initiative.</td></tr>
  <tr><td><strong>Charlatan</strong></td><td></td><td>Deception, etiquette, disguise, ventriloquism, prestidigitation.</td></tr>
  <tr><td><strong>Courtier</strong></td><td></td><td>Court etiquette, politics, noble politics, social situations.</td></tr>
  <tr><td><strong>Custos Arcanum</strong></td><td>★ Magic</td><td>Identifying runes and magic, danger sense, awareness. Professional evaluator of magical hazards.</td></tr>
  <tr><td><strong>Diplomat</strong></td><td></td><td>Diplomacy, etiquette, deception, socializing, languages, foreign cultures.</td></tr>
  <tr><td><strong>Dreamer / Oneirist</strong></td><td>★ Magic</td><td>Dream lore, divination, meditation, fae and spirit interactions.</td></tr>
  <tr><td><strong>Duellist</strong></td><td>★ Combat</td><td>Weapons knowledge, recognizing fighting styles, analyzing techniques; reputation as a swordsman.</td></tr>
  <tr><td><strong>Elfwright</strong></td><td>★ Magic</td><td>Elf lore, building/analyzing Elfcraft (living tools), socializing with elves. Requires Life domain.</td></tr>
  <tr><td><strong>Entertainer / Glamourist</strong></td><td></td><td>Charm, socializing, etiquette, reading people. Actors, musicians, singers.</td></tr>
  <tr><td><strong>Explorer / Traveler</strong></td><td></td><td>Languages, navigation, communication, foreign cultures, climbing, escaping angry natives.</td></tr>
  <tr><td><strong>Expurgator</strong></td><td>★ Combat</td><td>Monster lore, stealth, holy rituals, fire, intimidation. Freelance purifier of corruption and monstrous hazards.</td></tr>
  <tr><td><strong>Gambler</strong></td><td></td><td>Games, deception, etiquette, prestidigitation, math.</td></tr>
  <tr><td><strong>Ghost-Speaker</strong></td><td>★ Magic</td><td>Spirit communication, investigation, social rituals, Arkhovian lore.</td></tr>
  <tr><td><strong>Gladiator</strong></td><td>★ Combat</td><td>Performance, public speaking, weapons and gear, combat styles, fame.</td></tr>
  <tr><td><strong>Guard / Vigiles</strong></td><td>★ Combat</td><td>Alertness, city knowledge, gossip, firefighting, crime lore.</td></tr>
  <tr><td><strong>Herald / Praeco</strong></td><td></td><td>Public speaking, memorization, etiquette, noble/political lore, speaking loudly.</td></tr>
  <tr><td><strong>Liminar</strong></td><td>★ Magic</td><td>Faery lore, wardings, history, identifying faery weirdness. One of the few who can negotiate with the fae.</td></tr>
  <tr><td><strong>Mercenary</strong></td><td>★ Combat</td><td>War, military lore, contract negotiations, travel, security.</td></tr>
  <tr><td><strong>Merchant</strong></td><td></td><td>Haggling, trading, shipping, logistics, finding items, evaluating goods, math.</td></tr>
  <tr><td><strong>Minstrel / Rhapsode</strong></td><td></td><td>Singing, socializing, disguise, evaluating people, travel, rumors.</td></tr>
  <tr><td><strong>Noble</strong></td><td></td><td>Noble etiquette, politics, social standing, connections.</td></tr>
  <tr><td><strong>Occultist</strong></td><td>★ Magic</td><td>Spirits and gods of the Beyond, history of dangerous dealings, curses and magical misfortunes.</td></tr>
  <tr><td><strong>Physician</strong></td><td></td><td>Medicine, surgery, healing rolls. Required for Healing Touch Boon.</td></tr>
  <tr><td><strong>Priest / Preacher</strong></td><td>★ Magic</td><td>Theology, history, law, public speaking, languages. Many religions are legal in the Empire.</td></tr>
  <tr><td><strong>Racer</strong></td><td>★ Combat</td><td>Riding, animal handling, public appearances, charm, being popular.</td></tr>
  <tr><td><strong>Ruffian</strong></td><td>★ Combat</td><td>Intimidation, heavy lifting, violent crime, knowledge of street gangs and territories.</td></tr>
  <tr><td><strong>Sailor / Pirate / Privateer</strong></td><td>★ Combat</td><td>Sea lore, navigation, boat handling, local coasts and ports, foreign languages. Reduces nautical combat penalties.</td></tr>
  <tr><td><strong>Scout / Veles</strong></td><td>★ Combat</td><td>Riding, stealth, awareness, military/barbarian lore, navigation.</td></tr>
  <tr><td><strong>Scrutator</strong></td><td></td><td>Investigation, tracking, crime scene investigation, evidence collection, alertness.</td></tr>
  <tr><td><strong>Sigilist</strong></td><td>★ Magic</td><td>Magical runes and languages; mix of scribe and enchanter, as well as cryptographer.</td></tr>
  <tr><td><strong>Soldier</strong></td><td>★ Combat</td><td>Military lore, weapons, fieldcraft, endurance. +bonus to Initiative.</td></tr>
  <tr><td><strong>Spy</strong></td><td></td><td>Sneaking, information gathering, lockpicking, persuasion, disguise, languages, cyphers.</td></tr>
  <tr><td><strong>Thaumaturge</strong></td><td>★ Magic</td><td>Low magics — rituals for warding against common hostile spirits, undead, and the fey.</td></tr>
  <tr><td><strong>Thief</strong></td><td></td><td>Sneaking, climbing, lockpicking, city lore, hiding, burglary.</td></tr>
  <tr><td><strong>Vagabond / Fugitive</strong></td><td></td><td>Stealth, disguise, wilderness survival, city lore, collecting odd trinkets, blending in.</td></tr>
  <tr><td><strong>Venator</strong></td><td>★ Combat</td><td>Tracking, anatomy, beast lore, monsters, traps, survival. Hunter of dangerous supernatural creatures.</td></tr>
  <tr><td><strong>Vermisector</strong></td><td>★ Combat</td><td>Sewer lore, monster lore, extermination, stealth, traps, filth tolerance. Pest control professional.</td></tr>
  <tr><td><strong>Viator</strong></td><td>★ Combat</td><td>Urban tracking, information gathering, stealth, alertness, ambushes. Combination messenger/bounty hunter.</td></tr>
  <tr><td><strong>Woodsman</strong></td><td></td><td>Wilderness lore, barbarian cultures, survival, tracking, trapping, stealth.</td></tr>
</table>
`};

/* ════════════════════════════════════════════
   ARMS & ARMOR
   ════════════════════════════════════════════ */
RulesData.sections['arms'] = {
  title: 'Arms & Armor',
  content: `
<h2>Arms & Armor</h2>
<p>Weapon damage is written as <strong>Xd</strong> or <strong>Xd+Y</strong> — a single dX die with optional +Y flat bonus. No damage roll is made; your <strong>damage tier</strong> (Graze / Hit / Telling Blow, based on Over) determines the result — see <em>Damage &amp; Armor</em> for the formula. Flat bonuses like Might apply to all three tiers. <strong>H</strong> = hands required: 1H, 2H, or V (versatile — one-handed with Might +1 or better, two-handed otherwise). <strong>Gr / Hit / Tell</strong> = fixed damage at each tier (before Might bonus).</p>

<h3>Melee Weapons</h3>
<table>
  <tr><th>Weapon</th><th>Dmg</th><th>H</th><th>Gr</th><th>Hit</th><th>Tell</th><th>Special</th></tr>
  <tr><td><strong>Saber / Scimitar</strong></td><td>6d</td><td>1H</td><td>1</td><td>3</td><td>6</td><td>+1 to Quick Cut maneuvers.</td></tr>
  <tr><td><strong>Rapier</strong></td><td>6d</td><td>1H</td><td>1</td><td>3</td><td>6</td><td>+1 to Parry rolls.</td></tr>
  <tr><td><strong>Smallsword</strong></td><td>4d</td><td>1H</td><td>1</td><td>2</td><td>5</td><td>+1 to Parry and Quick Draw. +2 to defend from Sword Break. No Sweep or Quick Cut — but can split actions to attack twice (−2 penalty). Thrust only.</td></tr>
  <tr><td><strong>Fend / Parrying Dagger</strong></td><td>4d</td><td>1H</td><td>1</td><td>2</td><td>4</td><td>+1 to Binds, Disarms, and Sword Break. Not suited for throwing.</td></tr>
  <tr><td><strong>Dagger</strong></td><td>3d+1</td><td>1H</td><td>1</td><td>2</td><td>5</td><td>−1 to Parry; +1 damage on Called Shot or Quick Cut. Throw (5' increment).</td></tr>
  <tr><td><strong>Broadsword</strong></td><td>8d</td><td>V</td><td>1</td><td>4</td><td>7</td><td>+1 to Beat. One-handed only with Might +1 or more.</td></tr>
  <tr><td><strong>Greatsword</strong></td><td>10d+2</td><td>2H</td><td>3</td><td>6</td><td>10</td><td>+1 to Sweep; −1 to Parry.</td></tr>
  <tr><td><strong>Gladius</strong></td><td>6d</td><td>1H</td><td>1</td><td>3</td><td>6</td><td>+1 to Parry, +1 to Beat and Sword Break; −1 to Quick Cut or Lunge.</td></tr>
  <tr><td><strong>Elfsword</strong></td><td>8d</td><td>V</td><td>1</td><td>4</td><td>7</td><td>Two-handed: +1 damage with Quick Cut (after halving). Elite versions add +1 to Parry, Sweep, and Quick Cut.</td></tr>
  <tr><td><strong>Axe</strong></td><td>6d</td><td>1H</td><td>1</td><td>3</td><td>6</td><td>−1 Parry, +1 Bind. Throw (10' increment).</td></tr>
  <tr><td><strong>Greataxe</strong></td><td>9d+2</td><td>2H</td><td>2</td><td>7</td><td>11</td><td>+1 Bind, −2 Parry, +3d on Sword Break.</td></tr>
  <tr><td><strong>Mace</strong></td><td>6d</td><td>1H</td><td>1</td><td>3</td><td>6</td><td>+1 to Beat and Sword Break.</td></tr>
  <tr><td><strong>Maul</strong></td><td>9d+2</td><td>2H</td><td>2</td><td>4</td><td>6</td><td>+2 to Beat, +1 Sword Break, −1 Parry.</td></tr>
  <tr><td><strong>Spear</strong></td><td>6d</td><td>V</td><td>1</td><td>3</td><td>6</td><td>+2 to attack on Charge or Stop-Thrust; −1 Parry.</td></tr>
  <tr><td><strong>Trident</strong></td><td>8d</td><td>V</td><td>1</td><td>4</td><td>7</td><td>+1 Bind; +3d damage on Charge or Stop-Thrust. Requires 2H barring Might +1 or more.</td></tr>
  <tr><td><strong>Polearm</strong></td><td>6d+2</td><td>2H</td><td>3</td><td>6</td><td>8</td><td>+2d on Sweep; −1 Parry.</td></tr>
  <tr><td><strong>Lance</strong></td><td>8d</td><td>1H</td><td>1</td><td>4</td><td>7</td><td>Mounted only (otherwise functions as a staff).</td></tr>
  <tr><td><strong>Club</strong></td><td>4d</td><td>1H</td><td>1</td><td>3</td><td>5</td><td>Large clubs: 8d, two-handed, −1 Parry.</td></tr>
  <tr><td><strong>Staff</strong></td><td>4d</td><td>2H</td><td>0</td><td>3</td><td>5</td><td>+1 to Parry.</td></tr>
  <tr><td><strong>Garrotte</strong></td><td>—</td><td>2H</td><td>—</td><td>—</td><td>—</td><td>+2 to Choke maneuver. Primarily for strangling from behind.</td></tr>
  <tr><td><strong>Whip</strong></td><td>3d</td><td>1H</td><td>0</td><td>1</td><td>2</td><td>Enemies take a Penalty Die to parry it. +1 Bind and Disarm. <em>Whipcrack</em> (Minor Action, Flair+Melee−1 vs. Daring): deal 1 Composure damage.</td></tr>
  <tr><td><strong>Net</strong></td><td>2d</td><td>1H</td><td>0</td><td>0</td><td>2</td><td>+1 Bind. Can be thrown (5' increment, Savvy+Ranged vs. Defense) — on hit, make free Dirty Fighting or Bind.</td></tr>
  <tr><td><strong>Buckler</strong></td><td>3d</td><td>1H</td><td>0</td><td>1</td><td>2</td><td>+1 Parry (stacks). −1 to attacks.</td></tr>
  <tr><td><strong>Shield</strong></td><td>3d</td><td>1H</td><td>0</td><td>1</td><td>2</td><td>+2 Parry; +1 Defense vs. melee. Can parry ranged attacks. Penalties: −1 Advantage, Initiative, stealth, agility tasks.</td></tr>
  <tr><td><strong>Cestus</strong></td><td>3d</td><td>1H</td><td>1</td><td>2</td><td>3</td><td>Unlike unarmed attacks, adds your <em>full</em> Might score to damage.</td></tr>
  <tr><td><strong>Unarmed</strong></td><td>2d</td><td>1H</td><td>0</td><td>1</td><td>2</td><td>Adds only half Might (round up). Metal gauntlet or chain wrap: +1d. Kicks: −1 to hit, +2d damage.</td></tr>
  <tr><td><strong>Practice Sword</strong></td><td>3d</td><td>1H</td><td>0</td><td>2</td><td>3</td><td>+1 Parry. A bruise to pride can be severe.</td></tr>
  <tr><td><strong>Cloak</strong></td><td>—</td><td>1H</td><td>—</td><td>—</td><td>—</td><td>+1 to Feint and Parry. Used for Cloak Parry technique.</td></tr>
  <tr><td><strong>Improvised Weapon</strong></td><td>varies</td><td>1H</td><td>—</td><td>—</td><td>—</td><td>2d less than closest equivalent. Can use Flair instead of Daring.</td></tr>
</table>

<h3>Ranged Weapons</h3>
<table>
  <tr><th>Weapon</th><th>Dmg</th><th>H</th><th>Gr</th><th>Hit</th><th>Tell</th><th>Special</th></tr>
  <tr><td><strong>Arcus / Musket</strong></td><td>8d+2</td><td>2H</td><td>1</td><td>6</td><td>10</td><td>70' range increment. Reload: 4 minor actions. Powered by an internal spring-like cylinder (Earth+Soulcraft crafted).</td></tr>
  <tr><td><strong>"Darter" (Pistol)</strong></td><td>6d+2</td><td>1H</td><td>1</td><td>4</td><td>9</td><td>10' range increment. Reload: 3 minor actions.</td></tr>
  <tr><td><strong>Bow</strong></td><td>5d</td><td>2H</td><td>1</td><td>3</td><td>6</td><td>60' range increment. Knocking an arrow is a Minor action.</td></tr>
  <tr><td><strong>Longbow</strong></td><td>5d+2</td><td>2H</td><td>1</td><td>4</td><td>8</td><td>100' range increment.</td></tr>
  <tr><td><strong>Greatbow</strong></td><td>9d</td><td>2H</td><td>2</td><td>6</td><td>10</td><td>Exclusive to Earth or Life adepts (no one else can readily bend them).</td></tr>
  <tr><td><strong>Crossbow</strong></td><td>6d</td><td>2H</td><td>1</td><td>3</td><td>6</td><td>80' range increment.</td></tr>
  <tr><td><strong>Elfbow</strong></td><td>7d</td><td>2H</td><td>1</td><td>3</td><td>9</td><td>Grown from flexwood and sinew creepers. Grows its own arrows; some tipped with toxins, others with seeds that sprout in wounds. <em>Elfcraft.</em></td></tr>
  <tr><td><strong>Fusil</strong></td><td>—</td><td>2H</td><td>—</td><td>—</td><td>—</td><td>Launches a burning chunk of powdered naptha. Short range, hazardous to use, but devastating and terrifying. <em>Elfcraft equivalent: Flamepiece (1H pistol version).</em></td></tr>
  <tr><td><strong>Strator</strong></td><td>—</td><td>2H</td><td>3</td><td>8</td><td>11</td><td>Heavier Arcus variant for larger projectiles or clusters. Sometimes used to hurl explosives at a distance.</td></tr>
  <tr><td><strong>Shot-Hive</strong></td><td>—</td><td>V</td><td>—</td><td>—</td><td>—</td><td>Contains murderous explosive wasps. Rare repeating ranged weapon; prone to misfires. <em>Elfcraft.</em></td></tr>
</table>

<h3>Armor</h3>
<p>Armor rolls the same way as damage — each 4+ reduces incoming damage by 1. Roll fresh each time you take a hit. <em>Note: armor is largely unfashionable and typically imposes −1 to Flair rolls outside the battlefield.</em></p>
<table>
  <tr><th>Type</th><th>Armor</th><th>Penalties</th></tr>
  <tr><td><strong>Light ("Gladiator Plate")</strong></td><td>4d</td><td>−1 Initiative, sneaking, climbing, etc. −1 and Penalty Die to swimming. Without <em>Armor Familiarity</em>: −1 starting Advantage.</td></tr>
  <tr><td><strong>Heavy ("Legion Plate")</strong></td><td>7d</td><td>With <em>Armor Familiarity</em>: start at −1 Advantage. Without: cannot yield Advantage at all. −2 Initiative. −1 and Penalty Die to sneaking/climbing. Swimming impossible.</td></tr>
  <tr><td><strong>Massive (Cataphract Plate)</strong></td><td>10d+2</td><td>Requires Might 4+. Cannot yield Advantage. Stealth impossible; swimming comically impossible.</td></tr>
</table>
<p><em>Heavy armor note from Advantage rules: A character overburdened by armor skips the "Retreating" stage and moves immediately from En Garde to Scrambling when they first lose Advantage.</em></p>
`};
