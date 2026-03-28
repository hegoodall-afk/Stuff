/* rules-data-6.js — Magic System Overview & Detailed Domains */

/* ════════════════════════════════════════════
   MAGIC OVERVIEW (replaces existing magic section)
   ════════════════════════════════════════════ */
RulesData.sections['magic'] = {
  title: 'Magic',
  content: `
<h2>Magic</h2>

<h3>How Magic Works</h3>
<p>In the world of Terros, magic is fundamentally a substance — it leaks into the World through the <strong>Veil</strong>, the barrier between this world and the Beyond. Directly on the other side of the Veil is the <strong>Aether</strong>, an infinitely-malleable energy (often referred to simply as "magic") which forms the substance between worlds. In theory, the Beyond contains other worlds, though different arcaphilosophical traditions have different theories on cosmology.</p>
<p>Magic works by first creating an opening (a <strong>Breach</strong>) in the Veil. Then the adept pulls energy from the Beyond and directs it to accomplish effects through whatever the chosen medium — air for aeromancers, fire for pyromancers, life for biomancers, and so on. Most common domains are operated by drawing aether from the Beyond into some aspect of the world to direct it toward the adept's will. Some domains draw energy from foreign areas accessible through the Beyond; these domains typically wreak the most significant changes upon the adept over time.</p>
<p>Some domains are referred to as <strong>Tainted</strong>, channeling an energy inimical to humanity; these domains alter the adept the most quickly, noticeably, and destructively. Possessing magic changes you slowly — a <strong>Forging</strong> is a mutation (typically fairly subtle) that develops in an adept over time, like an Earth adept becoming heavier and more durable as their bones transform into something more dense.</p>

<h3>Limits of Magic</h3>
<ul>
  <li><strong>No true resurrection or immortality.</strong> A variety of resurrection-ish works are possible, but the result tends to be somewhere between "zombie," "weird mutant," and "strange construct." Death is a permanent change given the current state of the Arts.</li>
  <li><strong>Immortality</strong> is similarly impossible without changing yourself into something that doesn't age — but to what extent the resulting creature is still "you" is a murky question.</li>
  <li><strong>Reliability:</strong> Magic is never wholly reliable. This isn't a setting where casting Fireball always produces a fireball of exactly 20' radius. Magic is difficult, complex, and unpredictable. Things like magic long-distance flight aren't commonly done since eventually you're going to roll snake-eyes.</li>
  <li><strong>No objective knowledge.</strong> There's no equivalent to D&amp;D's "Identify." Magic is more like science — it can give evidence, but there's no source of omniscient answers, and what's known is simply what's been discovered so far.</li>
  <li><strong>Power limits.</strong> This isn't a setting where people who can casually level city blocks or rewrite reality exist. Large-scale workings of magic tend to involve large-scale rituals, often resembling a construction project more than typical fantasy spellcasting.</li>
  <li><strong>Domain borders are fuzzy.</strong> There aren't any perfectly-defined boundaries between what a given domain can and can't do. The map isn't the territory.</li>
  <li><strong>Changing yourself into something nonhuman is formally illegal</strong> in the Empire — though that doesn't stop people from trying.</li>
</ul>

<h3>Important Terms</h3>
<table>
  <tr><th>Term</th><th>Definition</th></tr>
  <tr><td><strong>Affinity</strong></td><td>Domains for which you have innate talent, even if latent. Having an affinity means you can buy ranks in that Domain on your own (no special training or mutations needed). You can't actually do anything with a domain without ranks in it.</td></tr>
  <tr><td><strong>Art</strong></td><td>Within a domain, a technique or specific area of talent. Sometimes used synonymously with "spell," but usually a spell is a specific instance of an Art.</td></tr>
  <tr><td><strong>Adept</strong></td><td>Someone who uses magic. In contrast to a "mund" (mundane / people of the world).</td></tr>
  <tr><td><strong>Cantrip</strong></td><td>A quick, "partial" usage of an Art — a much smaller or briefer effect at much lower cost. Usually a minor action or reaction. Generally cheap, quick, and very limited in effect and duration.</td></tr>
  <tr><td><strong>Carrying</strong></td><td>Maintaining an active Art. When an enemy causes you to lose Advantage or Composure, roll a die for each art you're carrying — on an odd number that art ends (though you can maintain it by Paying In Blood: one Life per Domain rank required for the art).</td></tr>
  <tr><td><strong>Casting Roll</strong></td><td>The roll (typically attribute + a magic stat) used to activate an Art. Some arts have multiple uses, which might involve different stats.</td></tr>
  <tr><td><strong>First Circle</strong></td><td>A quick use of an Art, approximately as effort-intensive as swinging a sword. The "basic" use of an Art, especially in combat. Most first-circle castings don't aim for long-lasting effects.</td></tr>
  <tr><td><strong>Second Circle</strong></td><td>A more laborious use of an Art, with casting time lasting from a few turns to hours. Used when trying to ward a house, create a lasting magic item, blow up a city block, or summon a large demon.</td></tr>
  <tr><td><strong>Third Circle</strong></td><td>Major workings resembling construction projects — lots of time, lots of resources, sometimes lots of participants. Used to create something permanent or make a significant change to the world. Tends to have unforeseen side effects. Each casting typically inflicts a permanent Flaw on the caster.</td></tr>
  <tr><td><strong>Channeling</strong></td><td>Most Arts have increased effects if you spend more time and effort. Generally a bonus for spending additional actions — meaning multiple turns activating the Art. The greatest workings can take months (or decades/centuries in legend).</td></tr>
  <tr><td><strong>Commit</strong></td><td>Some arts require Flow to be committed — spent and unreclaimable until the spell ends.</td></tr>
  <tr><td><strong>Cost</strong></td><td>The Flow required to activate the effect. Using an art whose cost exceeds your current reserves is possible, but it burns twice as many Life points instead.</td></tr>
  <tr><td><strong>Conjure</strong></td><td>Create something from nothing. The opposite of shaping. Conjuring arts don't require an existing substance (e.g., for Earth, a conjure art would produce a rock from nothing).</td></tr>
  <tr><td><strong>Curse</strong></td><td>A type of negative effect applied to an enemy (or object/area), typically persistent until actively removed. Arcaphilosophic theory claims curses can never be truly unmade, only moved.</td></tr>
  <tr><td><strong>Detect</strong></td><td>The weakest level of perception — lets you know something is present, but no location or specifics. Analogous to smell.</td></tr>
  <tr><td><strong>Domain</strong></td><td>A broad type of magic, like "Fire" or "Fate." Academic opinions vary on whether these are essentially social constructs. Many Arts can be used through different Domains, as some overlap in their areas of influence.</td></tr>
  <tr><td><strong>Element</strong></td><td>A set of domains considered the most "natural" — most easily accessible or common among humans. Broadly considered to be domains influencing fundamental aspects of the World, as opposed to extraplanar forces.</td></tr>
  <tr><td><strong>Enchant</strong></td><td>Create a lasting effect on something material. Uses the Runecraft ability. Lasting in the sense of non-instantaneous, not necessarily long-lasting.</td></tr>
  <tr><td><strong>Forging</strong></td><td>A mutation that develops in an adept over time, reflecting their domains. Many are advantageous; some are merely cosmetic; some are not. Each domain has a "First Forging" — a minor/cosmetic change experienced fairly rapidly upon awakening the domain.</td></tr>
  <tr><td><strong>Mastery</strong></td><td>Purchasing an Art twice. Most arts have a bonus for Mastery — an additional effect, a bonus die to activate, or some other benefit.</td></tr>
  <tr><td><strong>Paying In Blood</strong></td><td>Some magic requires a sacrifice of life force, expressed in Life points spent or dice of damage taken. Nothing that prevents damage (armor, etc.) affects this.</td></tr>
  <tr><td><strong>Practiced</strong></td><td>Having learned an Art. Without this, the cost doubles.</td></tr>
  <tr><td><strong>See</strong></td><td>The highest level of perception — lets you know exact location, position, etc., and target with attacks without penalty. Only sight and touch give this level of detail.</td></tr>
  <tr><td><strong>Sense</strong></td><td>The middling level of perception — approximately where something is. Analogous to hearing. Usually allows targeting a sensed enemy at significant penalty.</td></tr>
  <tr><td><strong>Shape / Shaping</strong></td><td>Opposite of conjure — arts that require some preexisting substance/element to use (e.g., for Earth, controlling an existing rock rather than creating one).</td></tr>
  <tr><td><strong>Spell</strong></td><td>A generic term for a specific application of an Art. An Art refers to a talent that can be applied in several ways; a spell is one specific usage.</td></tr>
  <tr><td><strong>Sustain</strong></td><td>Many Arts require concentration to maintain, imposing a -1 penalty on casting rolls for each Art being sustained. Some circumstances may require a roll to maintain concentration (like being injured).</td></tr>
  <tr><td><strong>Tainted</strong></td><td>Marked domains that draw from a power source inimical to normal humanity, tending to mean the adept mutates or decays. Having a tainted domain means you're going to turn into something noticeably nonhuman.</td></tr>
  <tr><td><strong>Touch</strong></td><td>Many spells require touching your target; touching an unwilling creature is a Daring+Move vs. Defense roll. Direct touch means skin-to-skin — a sufficiently covered target may be unreachable without maneuvering to remove their covering. Direct-touch effects tend to be harder to deliver in combat but also tend to be potent.</td></tr>
  <tr><td><strong>Wield</strong></td><td>Any Domain in which you have ranks. As opposed to Affinity (potential to buy ranks, but can't use it yet) or having neither.</td></tr>
</table>

<h3>Common Arts</h3>
<p>Several Arts are common, requiring no particular Domain — available to basically anyone who can do magic.</p>
<div class="boon-card">
  <h4>Threshold Seal</h4>
  <p>A common and simple warding to block scrying and magical intrusion. The rune itself is simple, with the strength of the ward largely determined by how many times it's repeated around the boundary of the warded area (and thus how small the gaps between). <em>Roll: Savvy+Runecrafting (+Aether if you have it)</em></p>
</div>
<div class="boon-card">
  <h4>Voice from the Beyond</h4>
  <p>Communicate with otherworldly entities; sometimes used for divination, sometimes by those seeking mystic patronage. <em>Roll: Flair+Runecraft (+Aether)</em></p>
</div>
<div class="boon-card">
  <h4>Binding Circle</h4>
  <p>Create a circle of magic runes that blocks the passage of magical energy (and creatures) in or out. <em>Roll: Savvy+Runecrafting (+Aether)</em></p>
</div>
<div class="boon-card">
  <h4>Jupiter's Blessing</h4>
  <p>A common ritual invoking the power of a god of wealth and fortune, shielding a family from misfortune and causing investments to prosper. <em>Note: Doesn't actually do anything, though faeries do tend to find the area distasteful for a time.</em></p>
</div>

<h3>Generic Arts (Available to Most Domains)</h3>
<p>Most Domains share these broad Arts, though the specifics vary:</p>
<ul>
  <li><strong>Quelling:</strong> Drain your element from the surroundings, muting it. (Air: Silence; Strife: Reducing hostility; Fire: Cooling/Calming, etc.)</li>
  <li><strong>Strike:</strong> Basic attacks. Usually a sustained Art — activate once and make several attacks with it. See below.</li>
  <li><strong>Sight:</strong> Sense your element in the area. Each domain has its own version. Activating it is an Easy (+1) Savvy+Clarity roll, Minor action, costs 1 Flow, lasts Domain rank + Over in turns.</li>
  <li><strong>Shaping:</strong> Bend your element/domain — the "bending" of Avatar, essentially.</li>
  <li><strong>Warding:</strong> Ward yourself against attacks related to your domain. See table below.</li>
</ul>

<h4>Warding <span style="font-size:0.8rem;font-weight:normal;color:var(--text-dim)">— Generic Art</span></h4>
<p><strong>Cost:</strong> 1 (all domains) &nbsp;|&nbsp; <strong>Mastery:</strong> Can cast on others; when cast on an area, persists even if you leave.</p>
<p>Ward yourself against attacks related to your domain. Imposes a <strong>Minus Die</strong> on attempts to harm you with the relevant means. As a Second Circle casting, place this on an area or barricade, warding all in the area or warding a barrier against attacks from a specific direction.</p>
<table>
  <tr><th>Domain</th><th>Protects Against</th></tr>
  <tr><td>Air</td><td>Projectile attacks, wind, poison gas, suffocation</td></tr>
  <tr><td>Earth</td><td>Weapons made of stone or metal; falling damage and falling objects</td></tr>
  <tr><td>Water</td><td>Water, unarmed attacks, attempts to grab or restrain you</td></tr>
  <tr><td>Fire</td><td>Fire attacks, heat, attempts to stir emotions</td></tr>
  <tr><td>Beast</td><td>Melee attacks from creatures whose Daring and Savvy are both less than yours</td></tr>
  <tr><td>Frost</td><td>Cold, ice, stasis and paralysis effects</td></tr>
  <tr><td>Life</td><td>Unarmed attacks from living creatures; poison, disease</td></tr>
  <tr><td>Mind</td><td>Psychic attacks, emotional attacks</td></tr>
  <tr><td>Storm</td><td>Lightning, falling</td></tr>
  <tr><td>Light</td><td>Visual attacks, lasers, sunlight, detection</td></tr>
  <tr><td>Shadow</td><td>Blinding attacks, sneak attacks, detection</td></tr>
  <tr><td>Gold</td><td>Any attack made by a creature with fewer total Domain ranks (or equivalent)</td></tr>
  <tr><td>Pulse</td><td>All kinetic attacks</td></tr>
  <tr><td>Word</td><td>Social attacks, legal attacks, curses (magical and not)</td></tr>
  <tr><td>Blood</td><td>Melee attacks from living creatures; piercing and cutting damage</td></tr>
  <tr><td>Hunger</td><td>Any attack from an injured creature</td></tr>
  <tr><td>Void</td><td><em>The Void does not protect.</em> All who act against you and fail take 2d damage.</td></tr>
  <tr><td>Aether</td><td>All magical attacks, and attempts to prevent you from using magic</td></tr>
  <tr><td>Soulcraft</td><td>Attacks from undead, or attempts to affect your soul or possession attempts</td></tr>
  <tr><td>Death</td><td>Necrotic energy, as well as melee or magical attacks from undead</td></tr>
  <tr><td>Dream</td><td>Charm, exposure, unwanted recognition, nondamaging mental attacks, and magical attacks while sleeping</td></tr>
  <tr><td>Echo</td><td>Sound and effects carried by it; ripostes and aura damage; being overheard</td></tr>
  <tr><td>Horizon</td><td>Attacks from outside Close range</td></tr>
  <tr><td>Bane</td><td>Curses, paralysis effects, magical fear</td></tr>
  <tr><td>Destruction</td><td>All damaging effects, but those that strike you deal +2d damage. Attacks that fail instead deal 2d to everything in your immediate vicinity.</td></tr>
  <tr><td>Eldritch</td><td>Attempts to inspire madness or mutate or banish you</td></tr>
  <tr><td>Fate</td><td>The next attempt to harm you (regardless of type), as well as all attempts to make you unlucky</td></tr>
  <tr><td>Glory</td><td>All damaging attacks from enemies you can see</td></tr>
  <tr><td>Shield</td><td>All attacks and hostile effects; also reduce all damage you take by one</td></tr>
  <tr><td>Strife</td><td>Physical attacks (anything targeting Defense), and attempts to inspire hostility</td></tr>
  <tr><td>Time</td><td>The first attack to target you each round, as well as Time effects</td></tr>
  <tr><td>Treachery</td><td>Sneak attacks, trickery, and all attacks made by someone who can't see you</td></tr>
</table>

<h4>Strike <span style="font-size:0.8rem;font-weight:normal;color:var(--text-dim)">— Generic Combat Art</span></h4>
<p>Many Domains have a "strike" Art — a standard attack involving creating a tiny Breach, gathering energy, and directing it. Most last for several turns, meaning you can make several attacks from one casting (more like drawing a sword than launching a one-shot spell). Strike arts can be used with several maneuvers:</p>
<table>
  <tr><th>Maneuver</th><th>Type</th><th>Roll</th></tr>
  <tr><td><strong>Bolt</strong></td><td>Basic single-target attack</td><td>Savvy+Sorcery</td></tr>
  <tr><td><strong>Blast</strong></td><td>Area-effect attack — charge up and throw</td><td>Might+Sorcery</td></tr>
  <tr><td><strong>Beam</strong></td><td>Quick, light multi-attacks — spray a beam of energy</td><td>Flair+Sorcery</td></tr>
  <tr><td><strong>Burst</strong></td><td>Close-range AoE — emit a wave of energy</td><td>Daring+Sorcery</td></tr>
</table>
<p>Domain-specific strike variants include: <em>Flamestrike</em> (Fire), <em>Thunderbolt</em> (Storm/Air), <em>Psychic Lash</em> (Mind), <em>Sunstrike</em> (Light), <em>Knives of Night</em> (Shadow), <em>Voidfire</em> (Void), <em>Warpfire</em> (Aether), <em>Lichfire</em> (Death), <em>Blight</em> (Bane), <em>Hellfire</em> (Destruction), <em>Dreadlight</em> (Eldritch), <em>Frostbite</em> (Frost), and others.</p>
`};

/* ════════════════════════════════════════════
   DOMAINS — DETAILED (replaces existing domains section)
   ════════════════════════════════════════════ */
RulesData.sections['domains'] = {
  title: 'Domains',
  content: `
<h2>Domains</h2>
<p>A Domain is a type of magical energy a character can channel. Your <strong>Domain rank</strong> (0–5) determines the power of Arts drawn from it. The three Magic Combat Abilities (Sorcery, Resonance, Clarity) work across all Domains you know.</p>
<p>See the <strong>Magic</strong> section for universal rules on Warding, Strike maneuvers, Sight arts, and common terms.</p>

<h3>Elements <span style="font-size:0.8rem;font-weight:normal;color:var(--text-dim)">(common, widely accepted)</span></h3>

<div class="boon-card">
  <h4>Air <span class="domain-tag">Element</span></h4>
  <p>Airbending, stealth, communication, ranged attacks, speed and movement. Air and Water tend to be the most common forms of countermagic. Air adepts (aeromancers) favor ranged weapons and sometimes wear distinctive kite-like capes. Their garb often incorporates feathers, flowing fabrics, or silent silk.</p>
  <p>Air magic is said to be governed by the <strong>Law of Dissipation</strong>: nothing formed of air will long remain whole. Overuse or careless channeling can lead to <em>dispersal of the self</em> — disconnection from one's body, voice, or identity; hallucinations of flight or falling; or rare moments of actual "fading," where the caster becomes briefly intangible.</p>
  <p><strong>Warding protects against:</strong> Projectile attacks, wind, poison gas, suffocation.</p>
  <p><strong>Arts:</strong> Windstep (speed/hinder), Zephyr Cloak (translucency &amp; stealth), Airsight, Voices on the Wind, Gale Pierce (ranged attack), Vacuum Snuff (suffocation), Wings of Wind (flight), Seeming (illusion), Windshaping, The Seeking Flight, The Storm Breaks, Hushing, Eyes Above, Vortex Grasp, Slicing Breeze, Countercurrent</p>
  <p><strong>First Forging:</strong> Wind curls around you gently; unaffected by high wind conditions. You tend not to be affected by unpleasant smells. Spend 1 Magic to fall as lightly as a feather (negating fall damage) or to breathe freely for a minute regardless of environment.</p>
</div>

<div class="boon-card">
  <h4>Earth <span class="domain-tag">Element</span></h4>
  <p>Earthbending, crafting, strength, melee combat, force, gravity, defense. Many Arts require direct contact with the ground — you can sometimes predict a geomancer's preferred Arts based on whether they wear shoes. Earth adepts tend to favor large (sometimes implausibly so) two-handed weapons. Their aesthetic leans toward solid silhouettes, stone-themed ornamentation, and dense fabrics.</p>
  <p>Earth magic is governed by the <strong>Law of Inertia</strong>: magic grounded in solid matter is stable, slow to shift, and difficult to disrupt — but correspondingly difficult to redirect once set in motion. Long-term heavy use can result in "petrification" — not always literal, but psychological: stubbornness, emotional numbness, slowed reflexes, and detachment from the passage of time.</p>
  <p><strong>Warding protects against:</strong> Weapons made of stone or metal; falling damage and falling objects.</p>
  <p><strong>Arts:</strong> Strength of Stone, Tremor Strike (shockwave/AoE), Forgehand (reshape metal), Earthshaping, Stonegrip, Pillar Surge, Dust Storm, Wealth's Harvest (healing via precious metals), Steadfast, Earthswim, Living Steel, Avalanche Stride, Gravity's Hold, Crushing Force, Tremorsight, A Stone's Throw, Flowing Stone, Medusa's Gaze</p>
  <p><strong>First Forging:</strong> Earthen surfaces feel like carpet; take half damage from falls. Rocky terrain doesn't hinder or harm you. Spend 1 Magic to take no damage from a fall (though whatever you land on doesn't share your luck).</p>
</div>

<div class="boon-card">
  <h4>Water <span class="domain-tag">Element</span></h4>
  <p>Waterbending, healing, movement, cleansing, countermagic. Several Arts allow rapid movement in or under water, or long-distance communication and perception across rivers and streams. Hydromancers are notoriously mercurial. They're also noted for appearing impossibly clean — magically perfect hygiene creates habits difficult to break.</p>
  <p>Water magic is governed by the <strong>Law of Reflection</strong>: magic shaped through water reflects not just the adept's intent, but their inner state. Clarity of purpose leads to powerful expression; muddled thoughts lead to muddled magic. Overextended hydromancy can cause emotional instability, loss of self-awareness, or sudden radical changes in beliefs.</p>
  <p><strong>Warding protects against:</strong> Water, unarmed attacks, attempts to grab or restrain you.</p>
  <p><strong>Arts:</strong> Flowing Form (movement/evasion), Wavesight, Watershaping, Sealing of Wounds (healing), River's Gaze (scrying via waterways), Desiccation (horrific touch attack), Mistveil (fog), Drownmark (drowning curse/water breathing), Mirroring (reflect art), The Current Within (cleanse body), Dampening Spirit, Flash Flood, Watery Arms, Undertow, Dancing Upon Waves, Wash Away, Riptide, The Tide Flows In, The Tide Flows Out</p>
  <p><strong>First Forging:</strong> You can breathe underwater and swim supernaturally well. Rain and currents seem to carry rather than hinder you. Spend 1 Magic to slip free of grapples or bonds (bonus die), and your person and clothing are rendered freshly cleaned.</p>
</div>

<div class="boon-card">
  <h4>Fire <span class="domain-tag">Element</span></h4>
  <p>Firebending, explosions, aggressive attacks, mayhem. Inspiration, vision. Tends to be weak on defense. Fire adepts are the most likely of common elementalists to fight without weapons; pyromancers tend to dress cheaply as firecraft is hard on the wardrobe. Associated with both the phoenix and the salamander.</p>
  <p>Fire magic is governed by the <strong>Law of Consumption</strong>: "Flame must feed." A fire spell may draw from ambient heat, the caster's vitality, a nearby flame, or even memories and desire. More dangerously, fire magic often evokes an addictive high — which might explain the reputation for volatility and poor impulse control commonly ascribed to pyromancers.</p>
  <p><strong>Warding protects against:</strong> Fire attacks, heat, attempts to stir emotions.</p>
  <p><strong>Arts:</strong> Blazing Surge (charge/flight), Firesight, Fireshaping, Pyroclasm (chaotic AoE explosion), Phoenix Sight (fire scrying/prophecy), Flamestrike (primary combat art, sustained fire bolt), Scorch the Sky (rain of fire), Burning Blade, Flare Touch, Blazing Conviction, Unfettered Flame (transform to fire cloud), Scorched Earth, Reading The Flame, Scorching Rebuke, Friendly Fire, Kindle Hearts (inspire emotion), Cleansing Flame, Flame Shroud, Wildfire, Blaze of Glory, Burning Will</p>
  <p><strong>First Forging:</strong> Your body warms itself naturally; immune to natural environmental heat/cold penalties. You can ignite small flames by touch, or spend 1 Magic to sear through rope, fabric, or wood with bare hands. While grappling someone, you can set them on fire as a minor action.</p>
</div>

<div class="boon-card">
  <h4>Beast <span class="domain-tag">Element</span></h4>
  <p>Animal control, abilities, and animal transformation. Fear, survival, senses, violence. Beast adepts frequently have animal companions, often seeking out rare creatures to have a unique pet. They're often seen as uncivilized, partly for their interest in the wild lands outside the Empire.</p>
  <p>Beast magic is traditionally governed by the <strong>Law of Instinct</strong>: animal magic brings not solely shape or power, but urge. The closer an adept draws to a beast form, the more their thoughts may reflect that creature's mind. The line between adept and animal can blur entirely if used incautiously.</p>
  <p><strong>Warding protects against:</strong> Melee attacks from creatures whose Daring and Savvy are both less than yours.</p>
  <p><strong>Arts:</strong> Predator's Mien (fear/emotion aura), Call of the Pack (summon spectral wolves), Scent of the Hunt (tracking), Feral Blessing (animalistic aspect), Uncage the Beast (battle frenzy), Beastsight, Lord of the Wild (speak to animals), Ride the Beast (possess animal), Savage Claws, Pounce, Howl of Dread, Predator's Patience, Chimeric Boon (body transformation), Evolution in Fury</p>
  <p><strong>First Forging:</strong> Animals react to you with uncanny comfort — even normally-aggressive beasts hesitate before attacking you unless provoked. Your scent is harder for natural creatures to track. Spend 1 Magic to communicate simple ideas across species barriers for one minute.</p>
</div>

<div class="boon-card">
  <h4>Frost <span class="domain-tag">Element</span></h4>
  <p>Icebending, cold attacks, stasis, AoE hindrances, protection. Cryomancers (or Wintersouled) are often stereotyped as cold and lacking in empathy. They dress distinctively, flaunting their temperature resistance — often in ornate layers in warm climates, sometimes in garments crafted of ice directly. When wielded in battle, frost magic is about area denial and attrition: slowing enemies, draining strength, and numbing resolve.</p>
  <p><strong>Warding protects against:</strong> Cold, ice, stasis and paralysis effects.</p>
  <p><strong>Arts:</strong> Frozen Veil (ice armor), Wintersight, Flashfreeze, Amatok's Grasp (ice entombment), Frostshaping (sculpt ice/travel), Frostbite (cold strike), Boreal Edge (frost weapon), Winter's Breath (frost blast/cloud), Frozen Shard (ice blade/object), Chilled Hearts (fear/calm), Amatok's Crown, Glacial Moments (time freeze zone), In A Light Snow Three Thousand Worlds (remote sensing), Within Those Worlds Light Snow Falls (transform to ice/snow)</p>
  <p><strong>First Forging:</strong> You thrive in cold and stay cool in heat. Ignore environmental heat/cold penalties. Natural frost and snow don't impede your movements; you don't slip on ice; you leave no footprints in snow unless you choose to. Spend 1 Magic to instantly freeze a puddle, small stream, or cup of liquid to solid ice.</p>
</div>

<div class="boon-card">
  <h4>Life <span class="domain-tag">Element</span></h4>
  <p>Healing, growth, transformation; plant control, manipulation of lifeforce. Biomancers craft bizarre creatures and strange living tools. They're notoriously weird. Life adepts vary widely in appearance; some blend in to hide physical oddities, others show off custom-grown living clothing and altered bodies.</p>
  <p>Life magic is governed by the <strong>Law of Reciprocity</strong>: what is given must come from somewhere. Rapid healing draws from the body's reserves; creating a new organism requires biological essence. Life arts lean heavily toward Shaping rather than Conjuring. Incautious use leads to uncontrolled growth — tumors, parasitic sprouting, uncontrolled regeneration.</p>
  <p><strong>Warding protects against:</strong> Unarmed attacks from living creatures; poison, disease.</p>
  <p><strong>Arts:</strong> Verdant Surge (instant plant growth), Lifesight, Mendflesh (healing), Chimera's Gift (mimic biology), Sanguine Bloom (blood-to-vines), Resurgent Pulse (heal or harm wave), Arsenal of Bone (craft from bone), Tangling Grasp (vine seizure), Chameleon Shift (skin camouflage), Bloom of the Mind (spore sedation/influence), Echo of Spring (charged seed trap), Crown of Thorns (thorn ward/boost), Spore Bloom (fungal cloud), Lionthorn Companion, Verdant Memory, Cordyceps Embrace (fungal zombie), Poison Touch, Verdant Familiar, Lifeshaping, Regrowth</p>
  <p><strong>First Forging:</strong> Unnaturally healthy; generally immune to natural diseases, don't generate unpleasant smells, minor injuries heal unusually fast. Plants bend subtly around you; halve penalties for moving through overgrown areas.</p>
</div>

<div class="boon-card">
  <h4>Light <span class="domain-tag">Element</span> <span style="font-size:0.75rem;font-weight:normal">("Dawn" in elf tradition)</span></h4>
  <p>Lasers, vision, stealth and anti-stealth, speed, communication, inspiration, performance. Light adepts wield focused beams, dazzling bursts, and radiant shields. The most well-known Light adepts are the Inquisitors of the Luminari — leading underworld elements to be suspicious of those who wield this domain.</p>
  <p>Light magic is governed by the <strong>Law of Revelation</strong>: "That which shines cannot hide." The power of Light reveals — but not selectively. Long-term use reputedly makes adepts unable to lie without discomfort, or at all.</p>
  <p><strong>Warding protects against:</strong> Visual attacks, lasers, sunlight, detection.</p>
  <p><strong>Arts:</strong> Sunstrike, Sunsight, Hasten to the Light (teleport between lit areas), Luminous Mantle (blinding aura), Illumine (reveal hidden creatures), Lucent Brand (marking rune), Radiant Harmony (boost allied magic), Lightbearer (radiance orb/blinding detonation), Fade (invisibility), Revel In Light (inspiration), Hammer of Dawn (intensify sunlight), Lightweaving (visual illusions), Blinding Blade, Sunbound Arrow, Radiant Eclipse</p>
  <p><strong>First Forging:</strong> Natural bright lights don't blind you; penalties for darkness and long distances are halved. You don't get sunburned. You can emit light like a lantern when you choose, and spend 1 Magic to use a dazzling burst at range (as the Dirty Fighting maneuver).</p>
</div>

<div class="boon-card">
  <h4>Mind <span class="domain-tag">Element</span></h4>
  <p>Telepathy, psychic attacks and defenses, memory, mind control. Mind adepts are often distrusted, leading many to conceal this gift. Associated with the Couatl, legendary creatures of wisdom, fearful insight, and dangerous secrets.</p>
  <p>Mind magic is bound by the <strong>Law of Reflection</strong>: that which touches the mind leaves an imprint. Probing another's thoughts may draw their presence into your own. Adepts who overuse without discipline risk mental bleed, confusion, or creation of false memories obscuring their true selves.</p>
  <p><strong>Warding protects against:</strong> Psychic attacks, emotional attacks.</p>
  <p><strong>Arts:</strong> Psychic Delving (memory theft/lie detection), Mindsight, Psychic Lash (combat art), Echoed Will (encoded commands), Psychic Blade, Mirror of the Mind, Thoughtshroud (invisibility to perception), The Art of Forgetting, Thoughtwave, Mental Tether, Imprinted Learning, Brain Mind Fog, Senses Lie (false sensory input), Fortress of the Will (ward against intrusion), Puppet Strings, Thought Cascade (overwhelm with concepts), Collective Unconscious (broadcast belief), Splinter of Identity, Mental Labyrinth</p>
  <p><strong>First Forging:</strong> Difficult to distract or irritate; seldom bothered by mental hindrances or trauma. Spend 1 Magic to memorize something completely and permanently, or to erase a memory entirely.</p>
</div>

<div class="boon-card">
  <h4>Shadow <span class="domain-tag">Element</span> <span style="font-size:0.75rem;font-weight:normal">("Twilight" in elf tradition)</span></h4>
  <p>Stealth, deception, movement, conjuring, fear, mimicry. Shadow is not simply the absence of light, but the presence of uncertainty: veils, misdirection, and doubled meanings. A mild association with spiders and some unpleasantly mysterious extradimensional entities.</p>
  <p>Shadow magic is governed by the <strong>Law of Obscurity</strong>: "What is truly seen cannot remain." Shadow cannot endure scrutiny; its power lies in half-truths, veils, and uncertainties. When a shadow working is fully observed, it begins to unravel.</p>
  <p><strong>Warding protects against:</strong> Blinding attacks, sneak attacks, detection.</p>
  <p><strong>Arts:</strong> Into Dark Space (teleport between shadows), Shadesight, Silhouette Snare (pin shadow), Shadeform (become living shadow), Phantom Doppelgänger (animate shadow double), Nightmare's Grasp (animated strangling shadows), Fade (invisibility), Curtain of Darkness, Knives of Night (shadow blades), Shadowdance (speed/stealth), Weaving Shadows (shadow web), The Black Blood of Yugol (strength from darkness), Mouth of the Deep Dark (reality fissure), Shadowfiend (animate shadow), Shadowed Path, Shadowed Identity, Nightfall</p>
  <p><strong>First Forging:</strong> Shadows seem drawn to you; penalties from darkness are halved. You leave almost imperceptible footprints. Spend 1 Magic to extinguish a single mundane light source nearby with a whispered word.</p>
</div>

<div class="boon-card">
  <h4>Storm <span class="domain-tag">Element</span></h4>
  <p>Lightning, weather control, movement, large destructive forces. Where Air concerns movement and finesse, Storm is about impact. Storm adepts (Tempestarii) tend to be warriors first; the Storm domain is commonly believed to have been created by weaponizing aeromancy. They're often heavily armored and maintain a fierce pride in their distinction from aeromancers. Stereotypically, Tempestarii tend to have personalities that could be generously described as loud.</p>
  <p>Storm magic is believed to be governed by the <strong>Law of Repercussion</strong>: "What you unleash may return." Overuse can cause temporary deafness, nerve damage, seizures, or magnetization of the flesh. Lightning seeks a path to ground — and sometimes that path is through the adept.</p>
  <p><strong>Warding protects against:</strong> Lightning, falling.</p>
  <p><strong>Arts:</strong> Stormborne (hurricane enchant/flight), Stormsight, Tempest Barrier (block ranged attacks), Tame the Tornado (pet whirlwind), Stormcall (summon thunderstorm), Levinbrand (lightning magnet mark), Lightning (charge and throw lightning), Titan's Hammer (large lightning strike), Stormsword (lightning weapon), Thunderclap (stunning sound blast), Telluric Might (magnetism/metal manipulation), Ball Lightning, Eye of the Storm (storm avatar transformation), Conduction</p>
  <p><strong>First Forging:</strong> Halve penalties from non-magical inclement weather or electricity. When you take electrical damage, spend 1 Magic to resist (half if magical, none if not). You can harmlessly discharge minor static bursts, startling small creatures.</p>
</div>

<div class="boon-card">
  <h4>Death <span class="domain-tag">Element</span></h4>
  <p>Negative energy attacks, curses, life-stealing; endings, transitions. Even centuries after the Fall of Arkhovia, attempting to use death magic to achieve immortality is considered wildly ill-advised. Death adepts (Mortists) have an ominous reputation — many prefer to avoid meeting the stereotypes, while others lean into skull-themed tattoos, corpse-pale glamours, and clothing reminiscent of executioners and mourners.</p>
  <p>The <strong>Law of Finality</strong> governs death magic: death's workings are particularly difficult to reverse, and death is meant to be final. The Fall of Arkhovia is a stark reminder of what happens when you try.</p>
  <p><strong>Warding protects against:</strong> Necrotic energy; melee or magical attacks from undead.</p>
  <p><strong>Arts:</strong> Reaping Blow (wounds don't heal naturally), Necrotic Surge (deathly energy, suspended animation), Mournful Toll (life-drain sound), Withering Curse (rapid aging), Gravebound (spectral hands), Lichfire (vitality-burning flame), Shroud of the Nameless (deathly invisibility), Bloodstained Hourglass (doom curse), Deathsight/See The End, Wraithstep (step into Underworld), A Pale Crown Beckons (control undead), Grave Whispers, Seize the Unseen, Dead Hearts (mute emotions/feign death), Unentropy (ward against death)</p>
  <p><strong>First Forging:</strong> Unnervingly calm in the face of endings; +1 bonus to resist fear or terror. Corpses and undead hesitate before approaching you. Spend 1 Magic to "play dead" — register as dead to most senses for one minute, or take half damage from a life-draining attack.</p>
</div>

<h3>Unusual <span style="font-size:0.8rem;font-weight:normal;color:var(--text-dim)">(rarer, requires specific background)</span></h3>

<div class="boon-card">
  <h4>Bane <span class="domain-tag">Unusual</span></h4>
  <p>Curses, poison, disease, fear, misfortune. Also useful for wardings. Bane adepts (witches, warlocks, or Maledictors) are generally looked upon as disreputable and dangerous. The domain is associated with both serpents and the manticore. They specialize in turning the world's ill will into a weapon — rarely engaging in head-on combat, instead afflicting enemies from afar or weakening them before a blow is ever struck.</p>
  <p>The <strong>Law of Contagion</strong> governs Bane magic: "That which has been poisoned, poisons still." Bane magic has an unfortunate tendency to spread. Bane arts also tend to have greater strength when cast with a greater connection to the victim — hence witches often use talismans made from the blood, hair, or other "sample" of their target.</p>
  <p><strong>Warding protects against:</strong> Curses, paralysis effects, magical fear.</p>
  <p><strong>Arts:</strong> Hexbrand (bad luck mark), Dreadsight, A Pox Upon You (magical disease), Blight (curseborn plague/weapon), Evil Eye (weaken resistance), Sleeping Sickness (soporific plague), Sightplague (blind or see-through-eyes), Ward of Woe, Thorns of the Soul, Dreadmark (despair), Phobia (fear curse), Forbiddance (curse an action type in an area), Reap Fortune (steal luck), You Shall Weep (doom curse), Venomous Breath, Malevolent Murmur, Mantle of Malice</p>
  <p><strong>First Forging:</strong> Gain advantage on your first roll to resist poison, disease, or curses each scene. Nearby vermin seem less aggressive toward you. Spend 1 Magic to nullify a minor toxin or curse affecting you or an ally with a touch.</p>
</div>

<div class="boon-card">
  <h4>Destruction <span class="domain-tag">Unusual</span> <span style="font-size:0.75rem;font-weight:normal">("Rage" to elves)</span></h4>
  <p>Causing harm, wrecking things, destroying objects, countermagic, and general carnage. Quite prone to collateral damage. Nihilurgists (or Breakers) embody the ideal that to destroy is not to erase, but to change form violently. Associated with the Leviathan and the Hydra. Scholarship holds it's a "perfected" balance between Aether and Void energies.</p>
  <p>The <strong>Law of Ruins</strong> governs Destruction: "To destroy is not to erase, it is to change form violently." Everything destroyed leaves behind something new. Destruction adepts themselves tend to have little patience for scholarly theorizing, however.</p>
  <p><strong>Warding protects against:</strong> All damaging effects — but those that strike you deal +2d damage. Attacks that fail to strike you deal 2d to everything in your immediate vicinity.</p>
  <p><strong>Arts:</strong> Ruinous Smite (unmake structure), Ruinsight, Shatterpoint (weak point curse), Detonation (explode object/enemy), Rend Magic (dispel shockwave), Hellfire (bolts of pure destruction), Fracture the Land (earthquake/lava), Seal of Annihilation, Bend Destruction (redirect effect), Black Blade of Disaster, Annihilation Beam, Rupture, Ruinstorm, Angel of Destruction</p>
  <p><strong>First Forging:</strong> Gain +1 Protection; any damaging effect you use deals +1d damage. Spend 1 Magic to effortlessly shatter (or significantly damage) any mundane object smaller than yourself.</p>
</div>

<div class="boon-card">
  <h4>Dream <span class="domain-tag">Unusual</span></h4>
  <p>Illusions, sleep, beauty, prophecy, mental influence, subconscious realm, faerie weirdness. Dream magic has hazards — connections can linger between adept and target (Law of Return). Fatigue or emotional stress affects dream arts more intensely. Incautious use can attract fae spirits, forgotten gods, and hungry nightmares.</p>
  <p>The Arts are subject to the <strong>Limit of Lucidity</strong>: you can only shape what you can imagine vividly. Dream adepts are often considered somewhat disreputable in the Empire — few nobles are happy to have a neighbor likely to attract the fae.</p>
  <p><strong>Warding protects against:</strong> Charm, exposure, unwanted recognition, nondamaging mental attacks, and magical attacks while sleeping.</p>
  <p><strong>Arts:</strong> Morphean Chains (sleep weight), Glamour (alter appearances), Thief of Dreams (steal knowledge from sleeper), Dreamstep (walk into dreams), Waking Nightmare (manifest fears), Horrific Premonition, The Muse's Kiss (inspire creativity/infatuation), Entrancing (fascinate target), Heart's Desire (induce want/beauty), Dreamsight/Wishsight, A World Imagined (large illusion), Phantasm (semi-real illusion), Echo of the Dreamer (dreamforged duplicate), Veil of Reverie (memory-based stealth), Sleeper Agent, Dream's Transcendance, The Other Self, The Nightmare Covenant, The Name Never Spoken, A Devastation of Butterflies</p>
  <p><strong>First Forging:</strong> You sleep lightly but deeply; your appearance is unrealistically pleasant; somewhat resistant to faerie shenanigans. Full rest in half the usual time; no natural nightmares; dreams are unusually vivid and often insightful. Spend 1 Magic to gain a bonus die to resist faery magic for a turn, or to negate a mental attack while unconscious.</p>
</div>

<div class="boon-card">
  <h4>Eldritch <span class="domain-tag">Unusual</span></h4>
  <p>Madness, monsters, mutation, weirdness. Eldritch adepts (Wyrds) often don't study their Arts normally — their power and understanding comes from weird visions, otherworldly symbiosis, or a mystical infection. While not strictly illegal in the Empire, wyrds have a tendency to get dragged away by the inquisition at the behest of locals, who correctly note that eldritch adepts make terrible neighbors, worse tenants, and truly horrid roommates.</p>
  <p>The <strong>Law of Revelation</strong> (or the "Law of Contamination" if you're being less polite): To see the Beyond is to be seen in turn. The Eldritch cannot be safely observed, contained, or mastered. Exposure reshapes both mind and body.</p>
  <p><strong>Warding protects against:</strong> Attempts to inspire madness or mutate or banish you.</p>
  <p><strong>Arts:</strong> Warp Flesh (mutate/heal/inflict), Howl of the Abyss (instill madness), Otherworldly Mouths, "Madsight"/Eldritch Sight, Nameless Gift (unpredictable boon), Dreadlight (baleful eye beam), Hungering Rift (tentacles/teleport), Mind of Many (fractured consciousness), Whispers Between the Stars, Wrenching Nightmare (force into Eldritch Realm), The Great Eye, The Crawling Word (madness sigil), Veil-Touched Flesh (amorphous body), Eldritch Spawn</p>
  <p><strong>First Forging:</strong> Mundane mental traumas don't affect you; horrifying sights don't bother you as they perhaps should. You're unusually difficult to track and sometimes to remember. Spend 1 Magic to apply a penalty die to efforts to follow you or find information about your actions for a given time.</p>
</div>

<div class="boon-card">
  <h4>Fate <span class="domain-tag">Unusual</span></h4>
  <p>Luck, prophecy, probability, coincidence. Fate adepts (Oracles or Fortunists) don't simply predict — the Arts shape probabilities, tip scales, and set events in motion with subtle (or unsubtle) touches. Associated with sphinxes and the mythical Norns. Many wear veils, decorative blindfolds, or mirrored masks as focus aids or safeguards.</p>
  <p>The <strong>Law of Entanglement</strong> governs Fate: to touch another's fate is to tangle your own. No manipulation is without cost. Fate magic also struggles with predicting possibilities altered by magic, and working magic on the destiny of a being of significant supernatural power is especially likely to trigger entanglement.</p>
  <p><strong>Warding protects against:</strong> The next attempt to harm you (regardless of type), as well as all attempts to make you unlucky.</p>
  <p><strong>Arts:</strong> Twist of Fortune (redirect attack/misfortune), Fatesight, Doomseal (inevitable misfortune), Golden Thread (bind fates), Glimpse Beyond (see near future), Karmic Response (harm returns to harmer), Fate's Hintings, Fateshift (adjust probability), Tie the Thread (trap someone in an area), Blessed Endeavor (grant good fortune), Snap the Thread (sever fate strand), Paradox Snare, Fate and Switch (swap personalities)</p>
  <p><strong>First Forging:</strong> Tiny coincidences favor you constantly. Objects you drop or throw tend to bounce in your favor. When random misfortunes strike a randomly-selected person in your group, it tends not to be you. Spend a Flow point to gain a bonus die on any roll once per scene.</p>
</div>

<div class="boon-card">
  <h4>Glory <span class="domain-tag">Unusual</span></h4>
  <p>Strength, heroic prowess, inspiration, beauty, self-improvement, and battle fervor. Traditionally associated with dragons. Glory adepts (Exemplars) walk into battle like it's a stage. Their powers amplify prowess — striking harder, resisting despair, inspiring allies. But the more you lean into your legend, the harder it becomes to separate your true self from the myth.</p>
  <p>The <strong>Law of Ascendance</strong>: pursuing the magic of Glory heightens both power and identity. The more you live as an exemplar of your ideals, the more your power grows — but the harder it becomes to act with doubt or show weakness. Overuse leads to <em>Hubris Burn</em>, where the adept becomes enthralled by their own myth.</p>
  <p><strong>Warding protects against:</strong> All damaging attacks from enemies you can see.</p>
  <p><strong>Arts:</strong> Hero's Might (legendary burst), Valorsight/Dragonsight, Battle Hymn (inspire allies), On Dragon's Wings (dash/flight), The Dragon's Presence (awe enemies), Champion's Stand (refuse to fall), Miraculous Recovery, Chosen For Greatness (temporary ability boost), The Dragon's Descent (semi-intangible charge), Golden Resurgence (heal/restore), Breath of Glory (draconic blast), Sunwyrm Scales (golden scale armor), The Golden Hoard (draw power from renown), Living Myth, Thousand Victories, Legend's Echo</p>
  <p><strong>First Forging:</strong> Your presence is subtly grander; resistant to fear; posture, voice, and bearing naturally draw attention in a crowd. Bonus die to resist mundane intimidation. Spend 1 Magic to resist Composure loss, or to briefly inspire awe in those around you (bonus die on next social roll).</p>
</div>

<div class="boon-card">
  <h4>Horizon <span class="domain-tag">Unusual</span></h4>
  <p>Distance, far-seeing, travel, and the interplay of the known and unknown. Horizon adepts (Viamancers or Liminists) are often seen as unreliable (due to their tendency to be gone tomorrow) and as bearers of news from far-off places. The magic tends to behave differently in different times and places — a Liminist's perception of truth is thought to be relative to their present location, leading many to believe there is never a single unified truth about anything.</p>
  <p>The <strong>Law of Perspective</strong>: "Every step taken shifts the shape of the world." Changing your location changes both your perception and your magical context.</p>
  <p><strong>Warding protects against:</strong> Attacks from outside Close range.</p>
  <p><strong>Arts:</strong> Farstep (teleport), Farsight, Sight Beyond (scrying), Vanish to the Edge (become difficult to focus on), Pathfinder's Boon (safest route), Step Into the Beyond, Riftwind (sideways gravity portal), Denying the Way (block travel), Hour of Need (summon absent allies retroactively), Break the Chains of Place, Horizon Ward, Distortion Trap, Passing Through (extraspatial passage), Tear Down The Sky, All Roads Lead To Rhôv</p>
  <p><strong>First Forging:</strong> Never lose your sense of direction, even underground. You can almost always sense the direction to any place you've been before. Distance penalties for seeing things are halved. Spend 1 Magic to instantly find the quickest path toward a known destination within a few miles.</p>
</div>

<div class="boon-card">
  <h4>Shield <span class="domain-tag">Unusual</span></h4>
  <p>Protection. Some Arts use an actual shield; some don't. Rare outside the Legions, though Shield adepts are sought-after as bodyguards for the most wealthy.</p>
  <p><strong>Warding protects against:</strong> All attacks and hostile effects; also reduce all damage you take by one.</p>
  <p><strong>Arts:</strong> Aegis Radiance (magic barrier), Guardsight, Unstinting Defender (boost shield), Guardian's Wit (instant block), Unyielding Bulwark (can't be moved), Bastion of Will (ward against mental control), Shieldwave (knockback shockwave), Shall Not Pass (ward area), Mirror Guard (reflect attacks), Shed the Black Rain (ward against a chosen Domain), Adamant Bastion (momentarily indestructible), Ever At Your Side (teleport to ally)</p>
  <p><strong>First Forging:</strong> Armor fits you like ordinary clothing; when you carry a shield it practically becomes part of your body. Gain +1d of armor. Physical penalties for wearing armor and carrying a shield don't apply to you. Spend 1 Magic to add your Shield domain rank to your Defense for one tick.</p>
</div>

<div class="boon-card">
  <h4>Soulcraft <span class="domain-tag">Unusual</span> <span style="font-size:0.75rem;font-weight:normal">(it's rude to call it necromancy)</span></h4>
  <p>Imbuing fragments of ghoststuff (soulmotes) into inanimate objects to create "haunted" items, or animating objects. In some respects this is the Empire's most common use of magic — haunted armor for strength, weapons for a keener edge, carriages for stability, food crates for preservation. A soulcrafter's work resembles that of a craftsman more than the lifestyles of other adepts.</p>
  <p>Note: Ghosts in this setting are more like a substance than a creature — almost none are sentient. Most are shreds of spiritual essence with some emotional resonance; more an echo than a person. Risk: binding too many motes to an object can result in spontaneous generation of sentience, especially unpredictable with motes of differing resonance.</p>
  <p><strong>Warding protects against:</strong> Attacks from undead, or attempts to affect your soul or possession attempts.</p>
  <p><strong>Arts:</strong> Haunted Steel (bind ghoststuff to weapon/item), Soulsight, Whispering Phantasm (incorporeal servant), Soul Thread (link souls), Echoing Husk (animate armor/zombie), Essential Extraction (extract dying soul), Reaping the Spirit (combat: rip out soul), Spectral Sending (ghoststuff message), Grasp The Echo (capture ghostly resonance), A Vessel Filled (occupy empty body), Exorcism, Tithe of the Departed (drain energy of recently dead), The Bleak Huntsman (murderous specter)</p>
  <p><strong>First Forging:</strong> Spirits tend to see you as one of their own; you're mostly safe from dangerous hauntings. Your own soul is more resilient — take half damage from most soul-draining attacks.</p>
</div>

<div class="boon-card">
  <h4>Strife <span class="domain-tag">Unusual</span> <span style="font-size:0.75rem;font-weight:normal">("Fury" to elves)</span></h4>
  <p>Combat, weapons, hostility. Many Strife Arts require mastery of a martial maneuver before they can be used. Mildly associated with Ifrits, a martial and fiery type of djinn. <em>Rare.</em></p>
  <p>Uniquely, your <strong>maximum rank in Strife</strong> is limited to half your number of mastered Techniques.</p>
  <p><strong>Warding protects against:</strong> Physical attacks (anything targeting Defense), and attempts to inspire hostility.</p>
  <p><strong>Arts:</strong> The Deadly Strike (supernatural attack — requires Technique Mastery), The Dance of Blades (weapon enhancement), Strifesight, The Bonded Weapon (summon weapon), Counterstroke (instant retaliation), Crimson Rhythm (faster/deadlier with time), Furious Onslaught (whirlwind of strikes), Red Wake (multi-foe empowered strikes), The Boundless Strike (teleport melee attack), Battle-Tempered (fortify against attacks), The Red Mist of Fury, Bladewarding, Strike the Thread (disrupt ongoing magic), Nemesis (empower against one target), Colossus of War (animate armor), Ruin-Bringer</p>
  <p><strong>First Forging:</strong> Not yet detailed in source — ask your GM.</p>
</div>

<div class="boon-card">
  <h4>Time <span class="domain-tag">Unusual</span></h4>
  <p>Speed, stasis, prophecy. Actual time travel into the past is very difficult and breaks things in bizarre ways. Time adepts (Chronomancers) bend the flow of time around themselves and others. The domain tends to wear down the psyche: not by weight, but by dissonance. Hearing too many futures leads to detachment or madness.</p>
  <p>The <strong>Law of Consequence</strong>: The greater the weight of history on an event, the greater the cost of changing it. Undoing an action that only affected yourself and doing so in the instant it happens is the least-costly working; attempting to undo the death of an ancient Emperor would be unimaginably costly and destructive.</p>
  <p><strong>Warding protects against:</strong> The first attack to target you each round, as well as Time effects.</p>
  <p><strong>Arts:</strong> Temporal Shift (impossible speed), Timesight, Chronus Lock (stasis), Foresight's Shield (dodge unseen attacks), Echo of the Past (relive past event), Undoing (reverse recent action), Delaying (push down initiative), Blessed Hour (accomplish task faster), Slow the Sands (hindering time zone), Avalanche Of Moments (act twice/skip next turn), Hastening (accelerate effects/grant action), Lingering Future (store action for later), Expire (end ongoing effect), Eternal Moment (freeze all but yourself), Echo of Tomorrow (see location's future), Thread the Needle (impossible timing)</p>
  <p><strong>First Forging:</strong> You always know what time it is and how much time has passed since any event you remember. You're seldom late, can sometimes feel events coming in advance, and age more slowly than you should. Spend 1 Magic to add your Time domain rank to your first initiative roll in a scene, or to a Retcon roll.</p>
</div>

<div class="boon-card">
  <h4>Word <span class="domain-tag">Unusual</span></h4>
  <p>Power drawn from promises, contracts, and divine law. Communication, inspiration, history. Also known as the Logos Domain or Binding Tongue in old texts. The power centers on the truth-making force of meaning agreed upon. One of the most culturally dependent domains — and among the most dangerous in the hands of liars and lawyers. <em>Rare.</em></p>
  <p>The <strong>Law of Binding</strong>: words shape reality when they are believed, accepted, or ritually empowered. But they can also become prisons. Word adepts who overuse this magic may find themselves shackled by unintended promises or haunted by the penalties of broken mystical contracts they've since forgotten.</p>
  <p><strong>Warding protects against:</strong> Social attacks, legal attacks, curses (magical and not).</p>
  <p><strong>Arts:</strong> Binding Oath (enforce a spoken promise), Oathsight, Commanding Word (irresistible short order), Vicious Mockery (Composure-damaging taunt), Echo of Ages (message across time), Seal of Silence (prevent speech/spellcasting), Unbreakable Vow (promise grants bonuses), Shield of Peace, And Nothing But The Truth (compel honesty), Scarlet Letter (brand with knowledge of crime), Intrusive Thoughts (catchy tune distraction), Order's Bond (share magical conditions), Script of Kings (self-enforcing decree), Honor Among Thieves (theft-proof items), Thy Name Unspoken (strip title/identity), Lex Talionis (harm returns in kind), Words Made Real</p>
  <p><strong>First Forging:</strong> Not yet detailed in source — ask your GM.</p>
</div>

<h3>Tainted <span style="font-size:0.8rem;font-weight:normal;color:var(--text-dim)">(dangerous, restricted, or illegal)</span></h3>

<div class="boon-card">
  <h4>Aether <span class="domain-tag">Tainted</span> <span style="font-size:0.75rem;font-weight:normal">("Divine Fire" / "Warpfire")</span></h4>
  <p>The raw arcane energy of the Beyond, of which the Veil is composed. Destructive, transmutative, corruptive; Aether in its raw form is often wildly inimical to most forms of life (think: radiation). The Beyond is inhabited by dangerous spirits — rumored abandoned former servants of primordial gods — and a host of strange entities. Oddly, study of the Aether is foundational to the Academy's research and not usually illegal — but adepts have a reputation for being <em>peculiar.</em></p>
  <p><strong>Warding protects against:</strong> All magical attacks, and attempts to prevent you from using magic.</p>
  <p><strong>Arts:</strong> Arcane Torrent (chaotic magical blast), Aethersight, Warp Step (unpredictable short teleport), Veilbreach (weaken barrier between realms), Spell Flare (cause enemy spell to backfire), Devastation (aetherial fire rain), Seal The Breach (close portals, hinder magic), Aether Link (share mana/effects), Warpfire (corrosive green flames), Riftwarp (empower/mutate object or creature), Riftflare (tear rift into Aether), Wisdom from the Beyond (commune with aetherial spirit), Event Horizon (aetheric sinkhole/aether crystal), Reshape the Real, Blessings of the Aether, Vestige of the Beyond (conjure partial creature from aether)</p>
  <p><strong>First Forging:</strong> You're more closely connected to the Aether than usual. Increase by +1 the rate at which you regain Flow.</p>
</div>

<div class="boon-card">
  <h4>Blood <span class="domain-tag">Tainted</span></h4>
  <p>Horror movie shit. Largely limited to the nastiest types of cults (and sometimes ambitious vampires). Blood is the corrupted reflection of Life — its dark twin. Blood adepts (Hemomancers, Bloodwrights, or Sanguinarchs) draw power from sacrifice, treating flesh and essence as raw material and currency. Long-term use pervasively marks practitioners with unnatural vitality alongside erratic moods, gruesome compulsions, and bodily mutations.</p>
  <p>Associated with the dead god Ch'thon, whose forbidden cults claim was murdered by the gods who used his blood to spawn all life.</p>
  <p><strong>Warding protects against:</strong> Melee attacks from living creatures; piercing and cutting damage.</p>
  <p><strong>Arts:</strong> Sanguine Surge (burn blood for strength), Bloodsight, Bloodcurse (pain on action), Crimson Pact (empower art via blood sacrifice), Bloodletting (open veins; siphon blood), Bloodshard (blood blade/razor projectiles), Crimson Chains (blood chain appendages), Thirsting Blade (enchant weapon to siphon blood), Bloodseed (inject blood weakness), The Boiling Within (heat blood), Truth In Blood (blood-scrying), Bloody Harvest (heal by draining area injuries), From Thy Blood A Bounty (drain incapacitated target), The Baleful Gaze of Chthon (wither all in line of sight)</p>
  <p><strong>First Forging:</strong> Sense the pulse of living things near you. Gain a bonus die to detect hidden living creatures within a short distance. Minor bleeding wounds clot almost instantly; you don't take damage from normal bleeding. Spend 1 Magic to cancel magically-induced bleeding on yourself, or to harmlessly expel nonmagical poisons.</p>
</div>

<div class="boon-card">
  <h4>Hunger <span class="domain-tag">Tainted</span></h4>
  <p>Consumption, absorption, and taking power from others. Fills the adept with boundless craving for the life force of others. Rarely seen outside cannibal cultists and the undead — partly because attunement to the Hunger domain is a great way to end up undead. Associated with the Wendigo, a mythic creature representing desperation, ferocity, and hunger beyond death.</p>
  <p>Relatively little is known about Hunger magic, since there's little overlap between Hunger adepts and people inclined toward scholarly pursuits or academic legitimacy.</p>
  <p><strong>Warding protects against:</strong> Any attack from an injured creature.</p>
  <p><strong>Arts:</strong> Hunger's Reach (drain vitality/heal), Hollowsight, Spirit-Maw (consume magic/lifeforce), Insatiable Drive (unnatural stamina, ignore injuries), Devouring Need (empowered strikes at cost of life), Carrion Call (command scavengers), Devouring Splinter (parasite worms in wounds), Endless Want (spread unnatural hunger), Taste Your Fear (track enemy weaknesses), Sweet Sweet Prey (empower after kill), Feast of Echoes (consume memories/skills), Whisper of the Host (speak to all who've tasted your flesh), It Hungers Still (lingering area curse), The Guest Within (sapient internal parasite), The Hungering Host (blood parasites as wound-burst horrors), All Is Meat (devour magic/objects), Embrace The Ravager (channel Wendigo)</p>
  <p><strong>First Forging:</strong> You never suffer penalties from mundane hunger or thirst; your body draws strength greedily from what you consume. Spend 1 Magic to gain a temporary surge of vitality after consuming food, blood, or magical essence (temporarily gaining your Hunger rank in Life points).</p>
</div>

<div class="boon-card">
  <h4>Void <span class="domain-tag">Tainted</span> <span style="font-size:0.75rem;font-weight:normal">("Hate" to elves)</span></h4>
  <p>The power of the Blazing Abyss — entropy, eldritch malice, and vile transformations. Said to be tainted by the corpse of the dead god Ch'thon, cast into the Void after being murdered by the other gods to use his blood to seed the World's life. Seldom drawn upon by anyone but the Bloodsworn, Ch'thon's depraved cultists.</p>
  <p>Damage caused by arts of the Void domain typically <strong>ignores armor ratings</strong>, as the secrets of shielding against the crimson flames of entropy aren't included in most forging techniques.</p>
  <p><strong>Warding protects against:</strong> The Void does not protect. All who act against you and fail take 2d damage.</p>
  <p><strong>Arts:</strong> Unraveling Touch (dissolve objects/flesh), Voidsight, Abyssal Grasp (void tendrils), Devouring Silence (snuff sound/light/magic), Event Horizon (unmake everything in collapsing center), Blackened Soul (nihilism/will erosion/mental shield), Voidfire (black bolts of entropy), Curse of Unbeing (erase target's existence from memory), Blazing Doom (vent area into the Abyss), Abyssal Calling (rift for abyssal creatures), Black Benediction (corrupt power blessing), Chaos Be My Guide (mystical insight via destruction), The Worm Within (abyssal parasite), Entropic Sigil, The Dread Litany, Anathema (become avatar of cosmic horror)</p>
  <p><strong>First Forging:</strong> Void-tainted creatures tend to ignore you unless attacked first, and your armor does protect against Void damage. You're weirdly resistant to natural diseases and don't get pestered by small insects or parasites.</p>
</div>

<h3>Rare <span style="font-size:0.8rem;font-weight:normal;color:var(--text-dim)">(restricted to specific races or groups)</span></h3>

<div class="boon-card">
  <h4>Gold <span class="domain-tag">Rare</span></h4>
  <p>Refinement, improvement, transformation — the alchemical ideals around gold. Very rare outside the Gildbloods; limited in scope but powerful. In Gildblood tradition it's called the <em>Perfect Path</em>, rooted in alchemical mysticism: the transmutation of matter and spirit toward the ideal (<em>Aureation</em>). Gold adepts (Aureates) rarely wield flashy magic — they excel at enhancing, refining, and evolving. Given time and control, a Gold adept can make a blade cut cleaner, a plan work smoother, or a person embody their best self (at least by the adept's definition).</p>
  <p>Gold magic is intimately linked with status, purity, and legacy. In political or ceremonial settings, a Gildblood adept might sway entire courts with little more than presence and timing.</p>
  <p><strong>Warding protects against:</strong> Any attack made by a creature with fewer total Domain ranks (or equivalent).</p>
  <p><strong>Arts:</strong> Alchemist's Touch (transmute object/enhance tool), Aurasight/Perfected Sight, Gilded Resilience (skin like polished metal), Exalted Presence (inspire awe and admiration), Perfected Form (enhance physical attributes), Perfected Mind (boost mental attributes/Composure), Midas Curse (turn body to lifeless metal), Purity of Body (heal/reject hostile magic), Purity of Soul (steel against magical attacks), Purity of Effort (enhance next actions), Purity of Motion (agility or deadly accurate strike)</p>
  <p><strong>First Forging:</strong> Unnaturally healthy; immune to mundane diseases; age slowly. Nonmagical objects you carry rarely tarnish, corrode, or break. Your appearance and bearing always seem classier than they should; you're seldom refused entry somewhere fashionable. Spend 1 Magic to reroll a save against a magical disease, or to "refine" a mundane object (cleaner, sturdier, slightly more attractive).</p>
</div>

<div class="boon-card">
  <h4>Treachery <span class="domain-tag">Rare</span></h4>
  <p>Subterfuge, betrayal, and manipulation. There is no formal name for the Treachery domain, since no one who has it would admit it. Associated with faeries, the Rakshasa (malicious shapeshifting demon-things from the mysterious east), and the goddess Eris.</p>
  <p><strong>Warding protects against:</strong> Sneak attacks, trickery, and all attacks made by someone who can't see you.</p>
  <p><strong>Arts:</strong> False Accord (forge a forgettable agreement), Liesight/Liar's Gaze, Adverse Possession (aura of legitimate ownership), Shadowed Blade (strike from unseen angles), A Kiss Like Poison (lethal-looking-harmless unarmed strike), A Word Like Chains (bind target's attention), A Name Like Razors (bonus from true name), A Love Like Murder (damage transfer enchantment), Feign Weakness (lower guards), Duplicity's Veil (convincing lie/hide true intent/slip past guard), Backstabber's Boon, Conviction of Error (force belief reversal), Blamecasting, Trust Me (powerful lies/expires on truth), Up Your Sleeve (sequester object), A Face In The Crowd, Stolen Name (appear as someone else), Venomous Words, The Rewriting of Tales, Never Be Missed (erase target from memory)</p>
  <p><strong>First Forging:</strong> Your words slip easily into the minds of others; lies you tell sound slightly more plausible unless scrutinized. Gain a bonus die on your first roll to deceive someone in each scene. Spend 1 Magic to convince someone of a small, believable lie without an immediate contest, or to gain a bonus die on any attempt to lie.</p>
</div>
`};

