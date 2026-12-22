/* English translation – Part I (a): Matter – Atoms – Electron shells – Periodic table */
(function () {
  var EN = window.Chem.EN, w = window.Chem.w;

  /* ===================== CHAPTER 1 – chat ===================== */
  EN.lessons["chat-1"] = {
    title: "What is chemistry? The substances around us",
    lead: "Everything you touch – air, water, your body, your phone – is made of substances. Chemistry is the science of substances.",
    body: `
<h2>1. What does chemistry study?</h2>
<p><b>Chemistry</b> is the science that studies the <b>composition, structure, properties and transformations of substances</b>, together with the energy that accompanies those changes.</p>
<div class="callout key"><b>Objects and substances</b>An object is anything that has a shape and takes up space (a cup, a pen, a cloud). A <b>substance</b> is what the object is made of: the cup is made of <i>glass</i>, the pencil lead of <i>graphite</i>, the cloud of droplets of <i>water</i>.</div>
<ul>
<li><b>Natural objects</b>: found in nature – sugar cane, iron ore, sea water.</li>
<li><b>Man-made objects</b>: made by people – bicycles, plastic bottles, tablets.</li>
<li><b>Living / non-living</b>: a cat (living) – a stone (non-living).</li>
</ul>
<h2>2. Properties of substances</h2>
<p>Every substance has its own properties that let us identify it:</p>
<table><tr><th>Physical properties</th><th>Chemical properties</th></tr>
<tr><td>State (solid, liquid, gas), colour, odour, taste, density, melting point, boiling point, solubility, electrical and thermal conductivity…</td>
<td>The ability to <b>turn into other substances</b>: being flammable, rusting, decomposing on heating, reacting with acids…</td></tr>
<tr><td>Example: water boils at 100 °C (at 1 atm) and freezes at 0 °C.</td><td>Example: iron left in moist air rusts; alcohol burns to give carbon dioxide and water vapour.</td></tr></table>
<h2>3. Three “levels” for understanding chemistry</h2>
<p>Chemists always think on three levels at once – make it a habit from the very start:</p>
<ol>
<li><b>Macroscopic</b> – what the eye sees: ice melts into liquid water.</li>
<li><b>Sub-microscopic (particle)</b> – what happens to the molecules: H₂O molecules leave their fixed positions and slide past each other.</li>
<li><b>Symbolic</b> – the shorthand: H₂O(s) → H₂O(l).</li>
</ol>
${w("atom", { Z: 8, build: false })}
<h2>4. Chemistry all around us</h2>
<p>Cooking (proteins denature when you fry an egg), medicine (painkillers, vaccines), energy (lithium-ion batteries, fuels), agriculture (fertilisers), materials (plastics, steel, semiconductors), the environment (water treatment, cutting emissions)… Understanding chemistry helps you use substances <b>safely</b> and <b>effectively</b>.</p>
<h2>5. Laboratory safety</h2>
<div class="callout warn"><b>Golden rules</b>
<ul style="margin:0">
<li>Never eat, drink or taste chemicals; smell them by gently wafting the vapour towards your nose.</li>
<li>Wear safety goggles, gloves and a lab coat; tie long hair back.</li>
<li>Read labels and hazard pictograms carefully: flammable 🔥, corrosive, toxic ☠️, hazardous to the environment.</li>
<li>When diluting concentrated acid: <b>add the acid slowly to the water</b>, never the other way round.</li>
<li>Report any accident to the teacher at once; rinse skin that touched a chemical under running water for several minutes.</li>
</ul></div>`,
    key: ["Chemistry studies the composition, structure, properties and transformations of substances.", "Objects are made of substances.", "Physical properties do not change the substance; chemical properties describe its ability to turn into other substances.", "Always think on 3 levels: macroscopic – particle – symbolic."],
    quiz: [
      { q: "In the sentence “The pot is made of aluminium”, which is the <b>substance</b>?", o: ["The pot", "Aluminium", "Both", "Neither"], e: "The pot is an object; aluminium is the substance it is made of." },
      { q: "Which of the following is a <b>chemical</b> property?", o: ["Copper conducts electricity well", "Sugar dissolves in water", "Wood can burn", "Water boils at 100 °C"], e: "Burning produces new substances (CO₂, H₂O…), so “can burn” is a chemical property. The others are physical properties." },
      { q: "Which object is <b>man-made</b>?", o: ["Bauxite ore", "A rice plant", "A brick", "Rainwater"], e: "A brick is fired by people from clay – a man-made object." },
      { q: "When diluting concentrated sulfuric acid, we pour water into the acid.", e: "False and very dangerous! Always add the acid slowly to the water: dissolving releases a lot of heat, and water poured into acid can boil violently and spray acid out." },
      { q: "Writing “H₂O(s) → H₂O(l)” describes melting ice at which level?", o: ["Macroscopic", "Sub-microscopic", "Symbolic", "Energetic"], e: "This is a representation using chemical symbols (formula + state)." }
    ]
  };

  EN.lessons["chat-2"] = {
    title: "The three states of matter & changes of state",
    lead: "Water can be ice, liquid water or steam. What is different at the particle level?",
    body: `
<h2>1. The three basic states</h2>
<table><tr><th></th><th>Solid</th><th>Liquid</th><th>Gas</th></tr>
<tr><td><b>Particle arrangement</b></td><td>Very close, ordered</td><td>Close, disordered</td><td>Very far apart</td></tr>
<tr><td><b>Particle motion</b></td><td>Vibrate in place</td><td>Slide past each other</td><td>Random, very fast</td></tr>
<tr><td><b>Shape</b></td><td>Fixed</td><td>Takes the container's shape</td><td>Takes the container's shape</td></tr>
<tr><td><b>Volume</b></td><td>Fixed</td><td>Fixed</td><td>Fills the whole container</td></tr>
<tr><td><b>Compressible?</b></td><td>Hardly at all</td><td>Very slightly</td><td>Easily</td></tr></table>
<p>Drag the temperature slider below to watch water molecules change their arrangement and motion:</p>
${w("states", { T: -20 })}
<h2>2. Changes of state</h2>
<div class="eq">Solid ⇄ Liquid ⇄ Gas</div>
<ul>
<li><b>Melting</b>: solid → liquid (ice melts at 0 °C). The reverse is <b>freezing</b> (solidification).</li>
<li><b>Evaporation</b>: liquid → gas, happening at the surface at any temperature (clothes drying on a line). <b>Boiling</b> is vigorous vaporisation throughout the liquid at a definite temperature (water: 100 °C at 1 atm).</li>
<li><b>Condensation</b>: gas → liquid (steam forming droplets on a pot lid).</li>
<li><b>Sublimation</b>: solid → gas directly (mothballs, “dry ice” – solid CO₂ at −78.5 °C). The reverse is <b>deposition</b> (forming frost).</li>
</ul>
<div class="callout key"><b>Why do changes of state happen?</b>On heating, the particles gain energy, move faster and can break free of the attractions between them. While a change of state is taking place (e.g. ice melting), the temperature <b>stays constant</b>, because the energy supplied is used to overcome the attractions between particles rather than to speed the particles up.</div>
<div class="callout fun"><b>A fourth state?</b>At extremely high temperatures (the Sun, lightning, neon lamps), atoms lose electrons and form <b>plasma</b> – a mixture of ions and free electrons. Plasma makes up most of the visible matter in the universe!</div>
<div class="callout tip"><b>Boiling point depends on pressure</b>On the summit of a high mountain (Fansipan, ≈ 3,143 m), atmospheric pressure is lower, so water boils at about 90 °C – rice takes longer to cook. Conversely, a pressure cooker raises the pressure so water boils at ~120 °C and food cooks faster.</div>`,
    key: ["Solid: particles close, ordered, vibrating in place. Liquid: particles close, sliding past each other. Gas: particles far apart, moving randomly.", "Melting ⇄ freezing; evaporation/boiling ⇄ condensation; sublimation ⇄ deposition.", "During a change of state, the temperature of a pure substance stays constant."],
    quiz: [
      { q: "In which state are particles farthest apart and most easily compressed?", o: ["Solid", "Liquid", "Gas", "All the same"], e: "In a gas, the distances between particles are huge compared with the particles themselves, so gases are easily compressed." },
      { q: "Mothballs in a wardrobe shrink and eventually disappear. What is this process?", o: ["Melting", "Evaporation", "Sublimation", "Condensation"], e: "Mothballs (naphthalene) go directly from solid to gas – sublimation." },
      { q: "While ice is melting at 1 atm, the temperature of the ice–water mixture stays at 0 °C.", e: "True. The energy absorbed is used to overcome the attractions between molecules, so the temperature stays at 0 °C until all the ice has melted." },
      { q: "Which describes a liquid?", o: ["Fixed shape and fixed volume", "Fixed volume, takes the shape of its container", "No fixed volume", "Particles arranged in order"], e: "A liquid keeps its volume but flows to take the shape of its container." },
      { q: "High in the mountains, water boils at…", o: ["above 100 °C", "below 100 °C", "exactly 100 °C", "it cannot boil"], e: "Atmospheric pressure is lower, so water molecules escape more easily – the boiling point falls." }
    ]
  };

  EN.lessons["chat-3"] = {
    title: "Pure substances, mixtures & separation techniques",
    lead: "Sea water, air and milk are all mixtures. How do we get salt from sea water or alcohol from wine?",
    body: `
<h2>1. Pure substances and mixtures</h2>
<ul>
<li>A <b>pure substance</b> consists of only one substance and has definite properties (distilled water boils at exactly 100 °C at 1 atm).</li>
<li>A <b>mixture</b> contains two or more substances mixed together; each keeps its own properties, and the mixture's properties vary with composition (salt water boils above 100 °C).</li>
</ul>
<p>Pure substances are further divided into:</p>
<ul>
<li><b>Elements</b> (elemental substances): made of <b>one</b> element – O₂, Fe, Cu, N₂, diamond (C).</li>
<li><b>Compounds</b>: made of <b>two or more elements</b> – H₂O, NaCl, CO₂, C₁₂H₂₂O₁₁ (sucrose).</li>
</ul>
${w("mol3d", { ids: ["o2", "n2", "h2o", "co2", "nh3", "ch4"] }, "Elements (O₂, N₂) and compounds (H₂O, CO₂, NH₃, CH₄)")}
<h2>2. Types of mixtures</h2>
<table><tr><th>Type</th><th>Features</th><th>Examples</th></tr>
<tr><td><b>Homogeneous</b> (solution)</td><td>Same composition throughout; the separate substances cannot be seen</td><td>Salt water, air, vinegar</td></tr>
<tr><td><b>Heterogeneous</b></td><td>Boundaries between components are visible</td><td>Water + sand, oil + water</td></tr>
<tr><td>• Suspension</td><td><i>Solid</i> particles dispersed in a liquid; they settle on standing</td><td>Muddy river water, starch in water</td></tr>
<tr><td>• Emulsion</td><td><i>Liquid</i> droplets dispersed in another liquid</td><td>Milk, shaken oil-and-vinegar dressing, mayonnaise</td></tr></table>
<p>In a solution, the dissolved substance is the <b>solute</b> and the liquid that dissolves it is the <b>solvent</b> (usually water).</p>
<h2>3. Separating mixtures</h2>
<p>Principle: exploit <b>differences in physical properties</b> of the components.</p>
<table><tr><th>Method</th><th>Based on</th><th>Example</th></tr>
<tr><td><b>Filtration</b></td><td>Insoluble solid is retained on the filter paper</td><td>Separating sand from water</td></tr>
<tr><td><b>Evaporation (crystallisation)</b></td><td>The solvent evaporates, leaving the solid solute</td><td>Making salt from sea water</td></tr>
<tr><td><b>Distillation</b></td><td>Different boiling points</td><td>Separating ethanol (b.p. 78 °C) from water; refining crude oil</td></tr>
<tr><td><b>Separating funnel</b></td><td>Two immiscible liquids of different density</td><td>Separating cooking oil from water</td></tr>
<tr><td><b>Magnet</b></td><td>Magnetism</td><td>Separating iron filings from sulfur powder</td></tr>
<tr><td><b>Chromatography</b></td><td>Different speeds of travel over a stationary phase</td><td>Separating the dyes in ink or the pigments in leaves</td></tr></table>
<div class="ex"><b>Example:</b> How would you separate table salt and sand from a salt + sand mixture?
<details><summary>Show solution</summary><div>(1) Dissolve the mixture in water – the salt dissolves, the sand does not. (2) <b>Filter</b> to keep the sand on the filter paper; wash and dry it. (3) <b>Evaporate</b> the filtrate to recover the salt.</div></details></div>`,
    key: ["Pure substance = 1 substance (element or compound); mixture = several substances mixed together.", "Elements contain 1 kind of atom; compounds contain ≥ 2 elements.", "Mixtures are homogeneous (solutions) or heterogeneous (suspensions, emulsions…).", "Separation uses differences in physical properties: filtration, evaporation, distillation, separating funnel…"],
    quiz: [
      { q: "Which is a <b>compound</b>?", o: ["O₃ (ozone)", "Fe", "NaCl", "Cl₂"], e: "NaCl is made of 2 elements, Na and Cl → compound. O₃, Fe and Cl₂ each contain only one element → elements." },
      { q: "Fresh milk is an example of…", o: ["A solution", "A suspension", "An emulsion", "A pure substance"], e: "Milk consists of liquid fat droplets dispersed in water → an emulsion." },
      { q: "The best method to separate ethanol from an ethanol–water solution is:", o: ["Filtration", "Distillation", "Separating funnel", "Magnet"], e: "Ethanol boils at 78 °C and water at 100 °C → distillation, based on the difference in boiling points." },
      { q: "Air is a pure substance.", e: "Air is a mixture (mainly N₂ ~78%, O₂ ~21%, Ar, CO₂, water vapour…)." },
      { q: "Cooking oil and water do not mix. The right apparatus to separate them is:", o: ["A separating funnel", "Filter paper", "A magnet", "An evaporating dish"], e: "A separating funnel lets you run off the (denser) water layer at the bottom first, leaving the oil on top." }
    ]
  };

  EN.lessons["chat-4"] = {
    title: "Physical changes and chemical changes",
    lead: "Tearing a sheet of paper and burning it both make the paper “disappear”, but only one of them creates new substances.",
    body: `
<h2>1. Telling the two kinds of change apart</h2>
<table><tr><th>Physical change</th><th>Chemical change (chemical reaction)</th></tr>
<tr><td>The substance <b>remains the same</b>; only its state, shape or size changes…</td><td><b>New substances are formed</b> with properties completely different from the starting ones.</td></tr>
<tr><td>Ice melting; cutting copper wire; dissolving sugar in water; blowing molten glass into a bottle.</td><td>Burning alcohol; iron rusting; food going off; quicklime meeting water; cooking an egg.</td></tr></table>
<div class="callout key"><b>The key question</b>“Has a new substance been formed?” – if yes, it is a chemical change.</div>
<h2>2. Signs of a chemical reaction</h2>
<ul>
<li>🎨 <b>Colour change</b>: an iron nail in blue copper(II) sulfate solution, CuSO₄, becomes coated with red copper and the solution gradually fades.</li>
<li>🫧 <b>A gas is produced</b> (fizzing): vinegar + baking soda.</li>
<li>⬇️ <b>A precipitate forms</b> (an insoluble solid): breathing into limewater → it turns milky with CaCO₃.</li>
<li>🔥 <b>Heat and light are given out</b>: burning charcoal, fireworks.</li>
</ul>
<div class="callout warn"><b>Careful!</b>Signs are only hints: boiling water also bubbles (physical); dissolving NaOH also releases heat (mostly physical). The deciding test is whether a new substance forms.</div>
<h2>3. When do chemical reactions happen?</h2>
<p>The reactants must <b>come into contact</b>; many reactions need <b>heating</b> (charcoal must be lit) or a <b>catalyst</b> (enzymes help digest starch). At heart, during a reaction <b>the bonds between atoms change</b> and atoms are rearranged into new molecules – but <b>the number of atoms of each kind stays the same</b>.</p>
${w("energy", { dH: -60, Ea: 80 }, "Most reactions have to get over an energy “hill” – that is why charcoal must be lit before it starts to burn")}`,
    key: ["A chemical change forms new substances; a physical change does not.", "Signs: colour change, gas, precipitate, heat/light given out.", "In a reaction, atoms are rearranged – none are destroyed or created."],
    quiz: [
      { q: "Which is a <b>chemical</b> change?", o: ["Alcohol evaporating from an open bottle", "Table salt dissolving in water", "Milk turning sour", "A chocolate bar melting"], e: "Milk sours because bacteria convert lactose into lactic acid – a new substance is formed." },
      { q: "Breathing into clear limewater turns it milky. The sign of reaction here is:", o: ["A gas forms", "A precipitate forms", "Light is given out", "An indicator changes colour"], e: "CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O; insoluble CaCO₃ makes the water cloudy (a precipitate)." },
      { q: "Every process that produces gas bubbles is a chemical reaction.", e: "False. Boiling water bubbles (steam) – a physical change; opening a fizzy drink releases dissolved CO₂ – also physical." },
      { q: "In a chemical reaction, what does <b>not</b> change?", o: ["The bonds between atoms", "The kinds of molecules", "The number of atoms of each element", "The properties of the substances"], e: "Atoms are only rearranged; the number of atoms of each kind is conserved – the basis of the law of conservation of mass." }
    ]
  };

  /* ===================== CHAPTER 2 – nguyentu ===================== */
  EN.lessons["nguyentu-1"] = {
    title: "Atomic structure: protons, neutrons, electrons",
    lead: "Atoms are so small that one drop of water contains about 5×10²¹ of them. What is inside an atom?",
    body: `
<h2>1. What is an atom made of?</h2>
<p>An atom is an extremely small, <b>electrically neutral</b> particle consisting of:</p>
<ul>
<li>A <b>nucleus</b> at the centre, positively charged, containing <b>protons (p)</b> and <b>neutrons (n)</b>.</li>
<li>An <b>electron cloud</b> of negatively charged <b>electrons (e)</b> moving very fast around the nucleus.</li>
</ul>
<table><tr><th>Particle</th><th>Symbol</th><th>Charge</th><th>Mass (amu)</th><th>Mass (kg)</th></tr>
<tr><td>Proton</td><td>p</td><td>+1</td><td>≈ 1</td><td>1.673×10⁻²⁷</td></tr>
<tr><td>Neutron</td><td>n</td><td>0</td><td>≈ 1</td><td>1.675×10⁻²⁷</td></tr>
<tr><td>Electron</td><td>e</td><td>−1</td><td>≈ 0.00055</td><td>9.109×10⁻³¹</td></tr></table>
<p>1 amu (atomic mass unit) = 1/12 of the mass of a carbon-12 atom ≈ 1.6605×10⁻²⁷ kg. The charges +1/−1 are multiples of the elementary charge e = 1.602×10⁻¹⁹ C.</p>
<div class="callout key"><b>Two things to remember</b>
① A neutral atom has <b>number of p = number of e</b>. ② An electron is about <b>1,836 times</b> lighter than a proton → almost all of an atom's mass is in the nucleus.</div>
<h2>2. Build an atom yourself</h2>
<p>Add or remove particles one at a time and watch: the number of protons decides <b>which element</b> it is, the number of neutrons gives different <b>isotopes</b>, and an electron count different from the proton count gives an <b>ion</b>.</p>
${w("atom", { Z: 3, build: true })}
<h2>3. How “empty” is an atom?</h2>
<p>An atom is about 10⁻¹⁰ m (0.1 nm) across, while the nucleus is only 10⁻¹⁵ – 10⁻¹⁴ m – roughly <b>10,000 – 100,000 times</b> smaller.</p>
<div class="callout fun"><b>Picture it</b>If an atom were blown up to the size of a football stadium, the nucleus would be a pea on the centre spot and the electrons would be out in the stands. Most of an atom is empty space! So why doesn't your hand pass through the table? Because of the electrostatic repulsion between electron clouds.</div>
<div class="ex"><b>Example:</b> A sodium atom has 11 protons and 12 neutrons. Find the total number of particles and the approximate mass of the atom (amu).
<details><summary>Show solution</summary><div>Number of e = number of p = 11. Total particles = 11 + 12 + 11 = <b>34</b>. Mass ≈ (11 + 12) × 1 amu = <b>23 amu</b> (ignoring the electrons' mass).</div></details></div>`,
    key: ["Atom = nucleus (p⁺, n⁰) + electron cloud (e⁻).", "A neutral atom: number of p = number of e.", "Atomic mass ≈ number of p + n (amu); electrons are almost negligible.", "The nucleus is 10⁴ – 10⁵ times smaller than the atom."],
    quiz: [
      { q: "Which particle is <b>uncharged</b>?", o: ["Proton", "Neutron", "Electron", "Nucleus"], e: "The neutron is electrically neutral. The nucleus is positive because it contains protons." },
      { q: "An aluminium atom has 13 protons. How many electrons does it have?", unit: "electrons", e: "The atom is neutral, so number of e = number of p = 13." },
      { q: "The mass of an atom is concentrated mainly in…", o: ["The electron cloud", "The nucleus", "Spread evenly", "Empty space"], e: "Protons and neutrons are ~1,836 times heavier than electrons and both sit in the nucleus." },
      { q: "Atom X has 40 particles in total, and there are 12 more charged particles than uncharged ones. How many protons does X have?", hint: "Let p = e = Z and n = N: 2Z + N = 40 and 2Z − N = 12", e: "2Z + N = 40; 2Z − N = 12 ⇒ 4Z = 52 ⇒ Z = 13 (aluminium), N = 14." },
      { q: "The diameter of an atom is about 10 times that of its nucleus.", e: "False: it is about 10⁴ – 10⁵ times larger. An atom is mostly empty space." }
    ]
  };

  EN.lessons["nguyentu-2"] = {
    title: "Chemical elements, atomic number and mass number",
    lead: "Every atom with 6 protons is carbon – whether it has 6, 7 or 8 neutrons. The proton number is an element's “ID card”.",
    body: `
<h2>1. Chemical elements</h2>
<p>A <b>chemical element</b> is the set of all atoms with the <b>same number of protons</b> in the nucleus. <b>118 elements</b> are known today (94 occur in nature; the rest were made artificially).</p>
<h2>2. Atomic number Z and mass number A</h2>
<div class="eq">Z = number of protons = nuclear charge number = number of electrons (neutral atom)</div>
<div class="eq">A = Z + N &nbsp;&nbsp;(N = number of neutrons)</div>
<h2>3. Nuclide notation</h2>
<div class="eq" style="font-size:22px"><sup>A</sup><sub>Z</sub>X</div>
<p>For example <sup>23</sup><sub>11</sub>Na: Z = 11 → 11 protons, 11 electrons; A = 23 → N = 23 − 11 = 12 neutrons.</p>
<p>Element symbols have 1 or 2 letters, the first one capitalised: C, Ca, Cl, Co, Cu… Many symbols come from Latin names: Na (<i>natrium</i>), K (<i>kalium</i>), Fe (<i>ferrum</i>), Cu (<i>cuprum</i>), Ag (<i>argentum</i>), Au (<i>aurum</i>), Pb (<i>plumbum</i>), Hg (<i>hydrargyrum</i>).</p>
<div class="callout tip"><b>IUPAC nomenclature</b>This app follows the international (IUPAC) spellings: <i>aluminium</i> (US: aluminum), <i>sulfur</i> (older British: sulphur), <i>caesium</i> (US: cesium). Symbols are the same everywhere, so if a name looks unfamiliar, check the symbol.</div>
<h2>4. Ions – when electrons and protons differ</h2>
<ul>
<li>An atom that <b>loses</b> electrons → a <b>cation</b> (positive ion): Na → Na⁺ + e (11p, 10e).</li>
<li>An atom that <b>gains</b> electrons → an <b>anion</b> (negative ion): Cl + e → Cl⁻ (17p, 18e).</li>
</ul>
<p>Try it with chlorine: add 1 electron to a Cl atom to make a Cl⁻ ion.</p>
${w("atom", { Z: 17, E: 17, build: true })}
<div class="ex"><b>Example:</b> How many protons, neutrons and electrons does the ion <sup>56</sup><sub>26</sub>Fe<sup>3+</sup> have?
<details><summary>Show solution</summary><div>p = Z = 26; n = 56 − 26 = 30; a 3+ ion has lost 3 electrons, so e = 26 − 3 = <b>23</b>.</div></details></div>`,
    key: ["Element = all atoms with the same proton number Z.", "A = Z + N; notation ᴬ_Z X.", "Cation: lost e (e < p); anion: gained e (e > p).", "Use IUPAC names (aluminium, sulfur, caesium…)."],
    quiz: [
      { q: "What decides which element an atom belongs to?", o: ["Number of neutrons", "Mass number", "Number of protons", "Number of electrons"], e: "The element is defined by its proton number (Z). Neutron and electron numbers can vary (isotopes, ions)." },
      { q: "How many neutrons does <sup>35</sup><sub>17</sub>Cl have?", unit: "neutrons", e: "N = A − Z = 35 − 17 = 18." },
      { q: "How many electrons does the S²⁻ ion (Z = 16) have?", unit: "electrons", e: "S²⁻ has gained 2 e: 16 + 2 = 18 electrons (like the noble gas argon)." },
      { q: "The chemical symbol of potassium is:", o: ["P", "Po", "K", "Pt"], e: "K – from the Latin <i>kalium</i>. P is phosphorus, Po is polonium, Pt is platinum." },
      { q: "The Mg²⁺ ion has more electrons than the Mg atom.", e: "Mg²⁺ is a cation that has lost 2 electrons: 12 → 10 electrons." },
      { q: "Atom X has 19 protons and 20 neutrons. The correct notation is:", o: ["<sup>19</sup><sub>20</sub>K", "<sup>39</sup><sub>19</sub>K", "<sup>20</sup><sub>19</sub>K", "<sup>39</sup><sub>20</sub>Ca"], e: "Z = 19 (potassium), A = 19 + 20 = 39 ⇒ ³⁹₁₉K." }
    ]
  };

  EN.lessons["nguyentu-3"] = {
    title: "Isotopes and average atomic mass",
    lead: "Why is the atomic mass of chlorine 35.45 rather than a whole number? The answer lies in isotopes.",
    body: `
<h2>1. Isotopes</h2>
<p><b>Isotopes</b> are atoms of the same element (same Z) with <b>different numbers of neutrons</b> → different mass numbers A. Isotopes have almost identical chemical properties (same electron configuration) and differ only in mass and nuclear properties.</p>
<table><tr><th>Isotopes of hydrogen</th><th>p</th><th>n</th><th>Notes</th></tr>
<tr><td>¹H – protium</td><td>1</td><td>0</td><td>~99.98%</td></tr>
<tr><td>²H (D) – deuterium</td><td>1</td><td>1</td><td>Found in “heavy water” D₂O</td></tr>
<tr><td>³H (T) – tritium</td><td>1</td><td>2</td><td>Radioactive, t½ ≈ 12.3 years</td></tr></table>
<p>Some isotopes are <b>stable</b>, others <b>radioactive</b> (they decay spontaneously). Try changing carbon's neutrons: ¹²C and ¹³C are stable, while ¹⁴C is radioactive – used to date ancient objects.</p>
${w("atom", { Z: 6, N: 6, build: true })}
<h2>2. Average atomic mass</h2>
<p>In nature, an element is a mixture of isotopes in almost constant proportions. The average atomic mass is:</p>
<div class="eq">Ā = (x₁·A₁ + x₂·A₂ + …) / 100 &nbsp;&nbsp;(x: % of atoms)</div>
<div class="ex"><b>Example 1:</b> Chlorine has 2 isotopes: ³⁵Cl (75.77%) and ³⁷Cl (24.23%). Calculate Ā.
<details><summary>Show solution</summary><div>Ā = (75.77 × 35 + 24.23 × 37) / 100 = <b>35.48</b> (the accurate value is 35.45, because real isotopic masses are not exactly equal to the mass numbers). In exercises we usually take Cl = 35.5.</div></details></div>
<div class="ex"><b>Example 2 (reverse problem):</b> Copper has 2 isotopes, ⁶³Cu and ⁶⁵Cu, with Ā = 63.54. Find the % of ⁶³Cu.
<details><summary>Show solution</summary><div>Let x be the % of ⁶³Cu: 63x + 65(100 − x) = 6354 ⇒ 6500 − 2x = 6354 ⇒ x = <b>73%</b>; ⁶⁵Cu is 27%.</div></details></div>
<div class="callout fun"><b>Uses of isotopes</b>¹⁴C: dating fossils (up to ~50,000 years). ¹³¹I: diagnosing and treating thyroid disease. ⁶⁰Co: cancer radiotherapy. ²³⁵U: nuclear fuel. ²H: studying reaction mechanisms.</div>`,
    key: ["Isotopes: same Z, different N (different A).", "Isotopes have almost identical chemical properties.", "Ā = Σ(xᵢ·Aᵢ)/100.", "Exercises usually take Cl = 35.5; Cu = 64."],
    quiz: [
      { q: "¹⁶₈O and ¹⁸₈O are isotopes because they have:", o: ["The same mass number", "The same number of neutrons", "The same number of protons but different numbers of neutrons", "The same number of neutrons but different numbers of protons"], e: "Both have Z = 8, but N is 8 and 10 respectively." },
      { q: "Boron has 2 isotopes: ¹⁰B (19.9%) and ¹¹B (80.1%). The average atomic mass of boron is:", hint: "Ā = (19.9×10 + 80.1×11)/100", e: "Ā = (199 + 881.1)/100 = 10.801 ≈ 10.8." },
      { q: "Isotopes of the same element have almost identical chemical properties.", e: "True – chemical properties are set by the electrons, and isotopes have the same number of electrons." },
      { q: "Element X has 2 isotopes, ⁷⁹X and ⁸¹X, with Ā = 79.92. The percentage of ⁷⁹X atoms is:", hint: "79x + 81(100 − x) = 7992", e: "8100 − 2x = 7992 ⇒ x = 54%. (This is bromine.)" },
      { q: "Which isotope is used to date ancient objects of biological origin?", o: ["¹²C", "¹⁴C", "²³⁵U", "²H"], e: "¹⁴C is radioactive with a half-life of 5,730 years; measuring how much ¹⁴C remains tells us how long ago the organism died." }
    ]
  };

  EN.lessons["nguyentu-4"] = {
    title: "The journey to discover the atom",
    lead: "The model of the atom changed five times in just over 100 years. Each time, a clever experiment overturned the old idea.",
    body: `
<h2>Timeline</h2>
<table>
<tr><th>Year</th><th>Scientist</th><th>Discovery / Model</th></tr>
<tr><td>~400 BCE</td><td>Democritus</td><td>A philosophical idea: matter consists of indivisible particles – “atomos”.</td></tr>
<tr><td>1803</td><td>John Dalton</td><td>Atoms are solid, indivisible spheres; atoms of the same element are identical; reactions are rearrangements of atoms.</td></tr>
<tr><td>1897</td><td>J. J. Thomson</td><td>The <b>cathode-ray tube</b> experiment discovered the <b>electron</b>. “Plum pudding” model: electrons scattered in a sphere of positive charge.</td></tr>
<tr><td>1911</td><td>Ernest Rutherford</td><td>The <b>gold foil (α-particle scattering)</b> experiment: most particles passed straight through, a very few bounced back ⇒ the atom is mostly empty with a small, dense, positive <b>nucleus</b>. “Planetary” model.</td></tr>
<tr><td>1913</td><td>Niels Bohr</td><td>Electrons move in <b>orbits of definite energy</b>; jumping between orbits absorbs/emits light of a definite wavelength (explaining hydrogen's line spectrum).</td></tr>
<tr><td>1919 / 1932</td><td>Rutherford / Chadwick</td><td>Discovery of the <b>proton</b> / <b>neutron</b>.</td></tr>
<tr><td>1926</td><td>Schrödinger, Heisenberg</td><td><b>Quantum-mechanical model</b>: an electron's exact path cannot be known, only the <b>probability</b> of finding it – that region is called an <b>orbital</b> (electron cloud).</td></tr></table>
<h2>The gold foil experiment – why it matters</h2>
<p>If Thomson's model were right, the α-particles (heavy and positively charged) should pass through the gold foil almost undeflected. In fact, about 1 in 8,000 was deflected through a large angle, some bouncing straight back. Rutherford's words: “It was as if you fired a 15-inch shell at a piece of tissue paper and it came back and hit you!” – explicable only if the positive charge and mass are concentrated in a tiny nucleus.</p>
<h2>From orbits to orbitals</h2>
<p>Bohr's model (circles) is very intuitive and still used to count electrons by shell. But the modern model describes the electron as a probability cloud. Here is hydrogen's 2p orbital – try rotating it:</p>
${w("orbital", { orb: "2p_z" })}
<div class="callout key"><b>A lesson about science</b>A scientific model is not the “final truth” but a tool for explaining experimental data. When new data don't fit, the model is revised or replaced.</div>`,
    key: ["Dalton (solid sphere) → Thomson (electron, 1897) → Rutherford (nucleus, 1911) → Bohr (energy orbits, 1913) → quantum model (orbitals, 1926).", "The gold foil experiment proved that the atom has a small, positive nucleus.", "Chadwick discovered the neutron in 1932."],
    quiz: [
      { q: "What did Rutherford's α-particle gold foil experiment prove?", o: ["Atoms contain electrons", "Atoms have a small, positively charged nucleus", "Electrons move in circular orbits", "The nucleus contains neutrons"], e: "Most α-particles went straight through (the atom is mostly empty); a few were strongly deflected (they hit a small, dense, positive nucleus)." },
      { q: "Who discovered the electron?", o: ["Dalton", "Thomson", "Chadwick", "Bohr"], e: "J. J. Thomson, 1897, with the cathode-ray tube experiment." },
      { q: "According to the modern model, electrons move in definite circular orbits around the nucleus.", e: "False – that is Bohr's model. The quantum model only gives the probability of finding an electron (an orbital)." },
      { q: "Which particle was discovered last?", o: ["Electron", "Proton", "Neutron", "Nucleus"], e: "The neutron was discovered by Chadwick in 1932 – late, because it carries no charge and is hard to detect." }
    ]
  };

  /* ===================== CHAPTER 3 – electron ===================== */
  EN.lessons["electron-1"] = {
    title: "Shells, subshells and orbitals",
    lead: "Electrons are not “scattered at random”: they live on “floors” (shells), in “rooms” (subshells) and in “beds” (orbitals), each with a fixed capacity.",
    body: `
<h2>1. Atomic orbitals</h2>
<p>An <b>atomic orbital</b> is the region of space around the nucleus where the probability of finding an electron is greatest (about 90%). Each orbital holds <b>at most 2 electrons</b> (with opposite spins).</p>
${w("orbital", { orb: "1s" })}
<ul>
<li><b>s</b> orbital: spherical.</li>
<li><b>p</b> orbital: dumbbell-shaped (two lobes); there are 3 p orbitals, p<sub>x</sub>, p<sub>y</sub>, p<sub>z</sub>, at right angles to each other.</li>
<li><b>d</b> and <b>f</b> orbitals: more complex shapes (four-leaf clovers…).</li>
</ul>
<h2>2. Electron shells (n)</h2>
<p>Electrons with similar energies belong to the same <b>shell</b>. The shell closest to the nucleus has the lowest energy.</p>
<table><tr><th>n</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th></tr>
<tr><td>Shell letter</td><td>K</td><td>L</td><td>M</td><td>N</td><td>O</td><td>P</td><td>Q</td></tr></table>
<h2>3. Subshells</h2>
<p>Each shell is divided into <b>subshells</b> s, p, d, f. Shell n has <b>n subshells</b>:</p>
<table><tr><th>Shell</th><th>Subshells</th><th>Orbitals</th><th>Max e</th></tr>
<tr><td>n = 1 (K)</td><td>1s</td><td>1</td><td>2</td></tr>
<tr><td>n = 2 (L)</td><td>2s, 2p</td><td>1 + 3 = 4</td><td>8</td></tr>
<tr><td>n = 3 (M)</td><td>3s, 3p, 3d</td><td>1 + 3 + 5 = 9</td><td>18</td></tr>
<tr><td>n = 4 (N)</td><td>4s, 4p, 4d, 4f</td><td>1 + 3 + 5 + 7 = 16</td><td>32</td></tr></table>
<div class="callout key"><b>Formulas</b>The s, p, d, f subshells hold at most 2, 6, 10, 14 electrons. Shell n has n² orbitals and holds at most <b>2n²</b> electrons.</div>
<div class="callout fun"><b>Why s, p, d, f?</b>The letters come from the names of classical spectral lines: <i>sharp</i>, <i>principal</i>, <i>diffuse</i>, <i>fundamental</i>.</div>`,
    key: ["Each orbital holds at most 2 e.", "s/p/d/f subshells have 1/3/5/7 orbitals → at most 2/6/10/14 e.", "Shell n has n subshells, n² orbitals and at most 2n² electrons.", "s orbitals are spherical, p orbitals dumbbell-shaped."],
    quiz: [
      { q: "What is the maximum number of electrons in a d subshell?", unit: "electrons", e: "A d subshell has 5 orbitals × 2 e = 10 e." },
      { q: "What is the maximum number of electrons in the M shell (n = 3)?", unit: "electrons", e: "2n² = 2 × 3² = 18." },
      { q: "Which subshells make up the L shell (n = 2)?", o: ["2s", "2s, 2p", "2s, 2p, 2d", "2p, 2d"], e: "Shell n has n subshells; shell 2 has 2s and 2p. There is no 2d subshell." },
      { q: "An s orbital is spherical.", e: "True – the probability of finding the electron depends only on the distance from the nucleus, not on direction." },
      { q: "How many orbitals does the 4th shell have?", unit: "orbitals", e: "n² = 16 orbitals (1 s + 3 p + 5 d + 7 f)." }
    ]
  };

  EN.lessons["electron-2"] = {
    title: "Rules for writing electron configurations",
    lead: "Three simple rules – master them and you can write the electron configuration of almost all 118 elements.",
    body: `
<h2>1. The Aufbau principle</h2>
<p>Electrons occupy orbitals in order of <b>increasing energy</b>. The energy order (Madelung / Klechkowski rule, by increasing n + l):</p>
<div class="eq">1s 2s 2p 3s 3p <b>4s 3d</b> 4p 5s 4d 5p 6s 4f 5d 6p 7s 5f 6d 7p</div>
<div class="callout tip"><b>Memory aid</b>Write the subshells in rows by shell, then draw diagonals from top right to bottom left:<br>
<span class="mono">1s<br>2s 2p<br>3s 3p 3d<br>4s 4p 4d 4f<br>5s 5p 5d 5f<br>6s 6p 6d<br>7s 7p</span><br>Read along the diagonals ↙: 1s → 2s → 2p 3s → 3p 4s → 3d 4p 5s → …</div>
<h2>2. The Pauli exclusion principle</h2>
<p>Each orbital holds <b>at most 2 electrons</b>, and these two electrons have <b>opposite spins</b>, shown as ↑↓.</p>
<h2>3. Hund's rule</h2>
<p>Within a subshell, electrons spread over the orbitals so that <b>the number of unpaired electrons is maximised</b>, with the unpaired electrons having parallel spins. Like passengers boarding a bus: everyone takes an empty double seat first before anyone sits next to someone!</p>
<p>Pick an element and press <b>▶ Fill step by step</b> to watch the electrons being filled according to the three rules:</p>
${w("econfig", { Z: 8 })}
<h2>4. How to write a configuration</h2>
<ol><li>Find the number of electrons (= Z for a neutral atom).</li><li>Fill in order of energy.</li><li>Rewrite in shell order (grouping subshells of the same shell).</li></ol>
<div class="ex"><b>Example:</b> Fe (Z = 26)
<details><summary>Show solution</summary><div>Filling by energy: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁶.<br>Written by shell: <b>1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶ 4s²</b>, abbreviated [Ar]3d⁶4s². Electrons per shell: 2, 8, 14, 2.</div></details></div>
<h2>5. Exceptions worth remembering</h2>
<p><b>Half-filled (d⁵)</b> and <b>completely filled (d¹⁰)</b> d subshells are especially stable, so one 4s electron “moves” into 3d:</p>
<div class="eq">Cr (Z = 24): [Ar]3d⁵4s¹ &nbsp;(not 3d⁴4s²)</div>
<div class="eq">Cu (Z = 29): [Ar]3d¹⁰4s¹ &nbsp;(not 3d⁹4s²)</div>
<div class="callout warn"><b>Transition-metal ions</b>When ions form, the <b>4s electrons are lost before</b> the 3d electrons: Fe²⁺ is [Ar]3d⁶, Fe³⁺ is [Ar]3d⁵ (half-filled → fairly stable).</div>`,
    key: ["Aufbau: fill from lowest to highest energy (4s before 3d).", "Pauli: each orbital holds at most 2 e with opposite spins.", "Hund: maximise unpaired electrons within a subshell.", "Exceptions: Cr 3d⁵4s¹, Cu 3d¹⁰4s¹.", "Transition-metal ions lose their 4s electrons first."],
    quiz: [
      { q: "The electron configuration of sulfur (Z = 16) is:", o: ["1s² 2s² 2p⁶ 3s² 3p⁴", "1s² 2s² 2p⁶ 3s² 3p⁶", "1s² 2s² 2p⁶ 3s⁴ 3p²", "1s² 2s² 2p⁸ 3s² 3p²"], e: "2 + 2 + 6 + 2 + 4 = 16 electrons; the 3s subshell fills (2 e), then 3p⁴." },
      { q: "Which subshell is filled first?", o: ["3d", "4s", "4p", "At the same time"], e: "By n + l: 4s has n + l = 4 and 3d has n + l = 5 ⇒ 4s is lower in energy and fills first." },
      { q: "How many unpaired electrons does a nitrogen atom (Z = 7) have?", e: "N: 1s² 2s² 2p³. By Hund's rule, the 3 electrons occupy 3 different 2p orbitals, one each ⇒ 3 unpaired electrons." },
      { q: "The electron configuration of Cu (Z = 29) is [Ar]3d⁹4s².", e: "False. Because a filled d¹⁰ subshell is more stable, the actual configuration is [Ar]3d¹⁰4s¹." },
      { q: "The configuration of the Fe³⁺ ion (Z = 26) is:", o: ["[Ar]3d⁶4s²", "[Ar]3d³4s²", "[Ar]3d⁵", "[Ar]3d⁶"], e: "Fe: [Ar]3d⁶4s². It loses the 2 4s electrons first, then 1 3d electron ⇒ [Ar]3d⁵." },
      { q: "An atom has the configuration 1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹. Its atomic number is:", e: "Total e = 2 + 2 + 6 + 2 + 6 + 1 = 19 (potassium)." }
    ]
  };

  EN.lessons["electron-3"] = {
    title: "Outer-shell electrons & the properties of elements",
    lead: "The chemistry of an element is decided mainly by the few electrons in its outermost shell.",
    body: `
<h2>1. Valence electrons</h2>
<p>The electrons in the <b>outermost shell</b> (and, for transition metals, also the unfilled d subshell just inside it) take part in bonding – they are called <b>valence electrons</b>. They are farthest from the nucleus, most weakly held and most easily exchanged.</p>
<h2>2. The number of outer electrons decides the properties</h2>
<table><tr><th>Outer e</th><th>Tendency</th><th>Type of element</th><th>Examples</th></tr>
<tr><td>1, 2, 3</td><td>Readily <b>lose</b> e</td><td>Metals (except H, He, B)</td><td>Na, Mg, Al</td></tr>
<tr><td>4</td><td>Depends on the element</td><td>Non-metal or metal</td><td>C, Si (non-metals); Sn, Pb (metals)</td></tr>
<tr><td>5, 6, 7</td><td>Readily <b>gain</b> e</td><td>Non-metals (usually)</td><td>N, O, Cl</td></tr>
<tr><td>8 (He: 2)</td><td>Very stable, hardly react</td><td>Noble gases</td><td>Ne, Ar</td></tr></table>
<div class="callout key"><b>The noble-gas configuration – every atom's goal</b>An outer shell of 8 electrons (ns²np⁶; for He, 1s²) is very stable. Other atoms tend to lose, gain or share electrons to reach this configuration – the basis of the <b>octet rule</b> and of chemical bonding.</div>
<p>Compare sodium (1 outer e, very easily lost) with chlorine (7 outer e, very easily gains one more):</p>
${w("ionic", { M: "Na", X: "Cl" })}
<div class="ex"><b>Example:</b> X has Z = 15. Is X a metal, a non-metal or a noble gas?
<details><summary>Show solution</summary><div>1s² 2s² 2p⁶ 3s² 3p³ → 5 outer-shell electrons ⇒ X is a <b>non-metal</b> (phosphorus).</div></details></div>`,
    key: ["Outer-shell electrons determine chemical properties.", "1–3 outer e: usually metals; 5–7 e: usually non-metals; 8 e: noble gases.", "Atoms tend to reach the stable configuration of a noble gas."],
    quiz: [
      { q: "How many outer-shell electrons does a Mg atom (Z = 12) have?", e: "Mg: 1s² 2s² 2p⁶ 3s² → 2 electrons in the outer shell (shell 3)." },
      { q: "The element with Z = 17 is a:", o: ["Metal", "Non-metal", "Noble gas", "Metalloid"], e: "Z = 17: [Ne]3s²3p⁵ → 7 outer electrons ⇒ non-metal (chlorine)." },
      { q: "Hydrogen has 1 outer electron, so it is a metal.", e: "False – H is an exception: it is a non-metal (as are He and B)." },
      { q: "Noble gases are very unreactive because:", o: ["They have few electrons", "Their outer shell is full and stable (8 e, or 2 e for He)", "They have no nucleus", "They have no neutrons"], e: "The ns²np⁶ configuration (He: 1s²) is very stable, so noble gases hardly ever lose or gain electrons." }
    ]
  };

  /* ===================== CHAPTER 4 – bangtuanhoan ===================== */
  EN.lessons["bangtuanhoan-1"] = {
    title: "The structure of the periodic table",
    lead: "In 1869, Mendeleev arranged the 63 known elements into a table and left gaps for elements nobody had yet found. He was right.",
    body: `
<h2>1. Ordering principles</h2>
<ol>
<li>Elements are arranged in order of <b>increasing nuclear charge Z</b>.</li>
<li>Elements with the <b>same number of electron shells</b> are placed in a row – a <b>period</b>.</li>
<li>Elements with <b>similar valence electron configurations</b> (and similar properties) are placed in a column – a <b>group</b>.</li>
</ol>
<h2>2. The element box</h2>
<p>Each box shows the atomic number Z, the symbol, the name, the average atomic mass (and often the electronegativity and electron configuration). The box number = Z.</p>
<h2>3. Periods</h2>
<p>There are <b>7 periods</b>; the period number = <b>the number of electron shells</b>. Period 1 has 2 elements; periods 2 and 3 have 8; periods 4 and 5 have 18; periods 6 and 7 have 32 (including the lanthanides and actinides – the two separate rows at the bottom).</p>
<h2>4. Groups and blocks</h2>
<p>The table has 18 columns. IUPAC numbers them <b>1 → 18</b>. The older system, still common in many textbooks, uses <b>8 A groups</b> (IA → VIIIA) and <b>8 B groups</b> (IIIB → IIB, with group VIIIB spanning 3 columns).</p>
<ul>
<li><b>s block</b> (groups 1, 2 / IA, IIA): the last electron enters an s subshell.</li>
<li><b>p block</b> (groups 13 → 18 / IIIA → VIIIA): the last electron enters a p subshell.</li>
<li><b>d block</b> (groups 3 → 12 / B groups – transition metals).</li>
<li><b>f block</b> (lanthanides, actinides).</li>
</ul>
${w("periodic", { mode: "block" })}
<div class="callout key"><b>For main-group (A) elements</b>The A-group number = the number of outer-shell electrons = the number of valence electrons (in IUPAC numbering, groups 13–18 have 3–8 valence electrons).</div>
<div class="ex"><b>Example:</b> Locate the elements with Z = 17 and Z = 26.
<details><summary>Show solution</summary><div>
Z = 17: 1s² 2s² 2p⁶ 3s² 3p⁵ → 3 shells ⇒ <b>period 3</b>; last e in a p subshell, 7 outer e ⇒ <b>group VIIA (17)</b>, p block. That is chlorine.<br>
Z = 26: [Ar]3d⁶4s² → 4 shells ⇒ <b>period 4</b>; last e in 3d ⇒ d block; total e (3d + 4s) = 8 ⇒ <b>group VIIIB</b> (column 8). That is iron.</div></details></div>
<p>Open the <b>🧱 Table</b> tab below to explore all 118 elements.</p>`,
    key: ["Ordered by increasing Z; same number of shells → same period; similar valence electrons → same group.", "7 periods; period number = number of electron shells.", "A groups: group number = number of outer-shell electrons.", "s and p blocks (A groups), d block (B groups), f block (lanthanides, actinides)."],
    quiz: [
      { q: "An element with the configuration 1s² 2s² 2p⁶ 3s² 3p¹ is in which period and group?", o: ["Period 3, group IA", "Period 3, group IIIA", "Period 2, group IIIA", "Period 3, group IIIB"], e: "3 electron shells ⇒ period 3; 3 outer e (3s²3p¹), p block ⇒ group IIIA / 13 (aluminium)." },
      { q: "The period number equals:", o: ["The number of outer-shell electrons", "The number of electron shells", "The number of protons", "The number of neutrons"], e: "Period = number of electron shells." },
      { q: "The element in period 4, group IIA has the atomic number:", hint: "Its configuration ends in 4s²", e: "Period 4, group IIA: [Ar]4s² ⇒ Z = 18 + 2 = 20 (calcium)." },
      { q: "All transition metals are in the d or f block.", e: "True – transition metals are the B-group (d-block) elements, while the lanthanides/actinides (f block) are called inner transition metals." },
      { q: "How many A groups does the modern periodic table have?", e: "8 A groups: IA → VIIIA (columns 1, 2, 13 → 18)." }
    ]
  };

  EN.lessons["bangtuanhoan-2"] = {
    title: "Periodic trends: radius, electronegativity, metallic character",
    lead: "Moving left to right or top to bottom across the periodic table, properties change in regular ways. Understand the cause and you won't need to memorise.",
    body: `
<h2>1. Two “forces” behind every trend</h2>
<ul>
<li><b>Nuclear charge</b> (effective): the larger it is, the more strongly electrons are attracted.</li>
<li><b>Number of electron shells</b>: the more shells, the farther the outer electrons are from the nucleus and the more they are “shielded” by the inner shells.</li>
</ul>
<h2>2. Atomic radius</h2>
<ul>
<li>Across a <b>period</b> (left → right): the number of shells is constant but Z increases ⇒ the nucleus pulls the electrons harder ⇒ <b>radius decreases</b>.</li>
<li>Down an <b>A group</b> (top → bottom): the number of shells increases ⇒ <b>radius increases</b>.</li>
</ul>
${w("periodic", { mode: "radius", compact: true })}
<h2>3. Electronegativity (χ)</h2>
<p><b>Electronegativity</b> measures an atom's ability to <b>attract the bonding electron pair</b> in a molecule. On the Pauling scale, F is highest (3.98) and Cs is ~0.79.</p>
<ul><li>Across a period: <b>increases</b> from left to right.</li><li>Down an A group: <b>decreases</b> from top to bottom.</li></ul>
${w("periodic", { mode: "en", compact: true })}
<h2>4. Ionisation energy</h2>
<p>The first ionisation energy (I₁) is the minimum energy needed to remove 1 electron from a gaseous atom. It follows the same trend as electronegativity: it increases across a period and decreases down a group. Noble gases have the highest I₁ in their period; alkali metals the lowest.</p>
<h2>5. Metallic and non-metallic character</h2>
<table><tr><th></th><th>Period (left → right)</th><th>A group (top → bottom)</th></tr>
<tr><td>Radius</td><td>Decreases ↓</td><td>Increases ↑</td></tr>
<tr><td>Electronegativity, I₁</td><td>Increases ↑</td><td>Decreases ↓</td></tr>
<tr><td>Metallic character (loses e easily)</td><td>Decreases ↓</td><td>Increases ↑</td></tr>
<tr><td>Non-metallic character (gains e easily)</td><td>Increases ↑</td><td>Decreases ↓</td></tr></table>
<div class="callout key"><b>Two “corners” of the table</b>The most reactive metals are in the <b>bottom-left corner</b> (Cs, Fr). The most reactive non-metal is in the <b>top-right corner</b> (F) – excluding the noble gases.</div>
<div class="ex"><b>Example:</b> Arrange Na, Mg and K in order of increasing radius.
<details><summary>Show solution</summary><div>Na and Mg are both in period 3: Mg (larger Z) has the smaller radius. Na and K are both in group IA: K (more shells) is larger than Na. ⇒ <b>Mg &lt; Na &lt; K</b>.</div></details></div>`,
    key: ["Across a period →: radius decreases; electronegativity, ionisation energy and non-metallic character increase.", "Down an A group ↓: radius increases; electronegativity decreases; metallic character increases.", "F has the highest electronegativity; the most reactive metals are in the bottom-left corner."],
    quiz: [
      { q: "In period 3, the element with the largest atomic radius is:", o: ["Na", "Al", "S", "Cl"], e: "Across a period, radius decreases from left to right; Na is first in period 3, so it is the largest." },
      { q: "The element with the highest electronegativity is:", o: ["O", "Cl", "F", "N"], e: "Fluorine: χ = 3.98 (Pauling scale) – the highest of all elements." },
      { q: "In group IA, going from Li to Cs, metallic character increases.", e: "True – the radius increases, so the outer electron is removed more easily." },
      { q: "Which sequence is in order of increasing electronegativity?", o: ["F < O < N < C", "C < N < O < F", "N < C < F < O", "O < F < C < N"], e: "All in period 2; electronegativity increases from left to right: C (2.55) < N (3.04) < O (3.44) < F (3.98)." },
      { q: "Why does the radius decrease across a period?", o: ["The number of electron shells decreases", "Nuclear charge increases while the number of shells stays the same", "The number of neutrons decreases", "Electrons get lighter"], e: "Same number of shells but larger Z ⇒ the nucleus attracts the outer electrons more strongly ⇒ the atom shrinks." }
    ]
  };

  EN.lessons["bangtuanhoan-3"] = {
    title: "The periodic law & its significance",
    lead: "The periodic table is not just for looking things up – it lets us predict the properties of elements we have never seen.",
    body: `
<h2>1. The periodic law</h2>
<div class="callout key"><b>Statement</b>The properties of the elements and their elemental substances, as well as the composition and properties of the compounds they form, <b>vary periodically with increasing nuclear charge</b>.</div>
<p>The underlying reason: the outer-shell electron configuration <b>repeats periodically</b> in each period (ns¹ → ns²np⁶).</p>
<h2>2. Highest oxides and hydroxides in period 3</h2>
<table><tr><th>Group</th><th>IA</th><th>IIA</th><th>IIIA</th><th>IVA</th><th>VA</th><th>VIA</th><th>VIIA</th></tr>
<tr><td>Element</td><td>Na</td><td>Mg</td><td>Al</td><td>Si</td><td>P</td><td>S</td><td>Cl</td></tr>
<tr><td>Highest oxide</td><td>Na₂O</td><td>MgO</td><td>Al₂O₃</td><td>SiO₂</td><td>P₂O₅</td><td>SO₃</td><td>Cl₂O₇</td></tr>
<tr><td>Hydroxide</td><td>NaOH</td><td>Mg(OH)₂</td><td>Al(OH)₃</td><td>H₂SiO₃</td><td>H₃PO₄</td><td>H₂SO₄</td><td>HClO₄</td></tr>
<tr><td>Character</td><td>strong base</td><td>weak base</td><td><b>amphoteric</b></td><td>very weak acid</td><td>moderate acid</td><td>strong acid</td><td>very strong acid</td></tr></table>
<p>⇒ Across a period, as Z increases: <b>the basic character of the oxides/hydroxides decreases and their acidic character increases</b>.</p>
<div class="callout tip"><b>Valence</b>For main-group elements: the highest valence towards oxygen = <b>the group number</b>. For non-metals, the valence in the gaseous hydride = <b>8 − the group number</b> (CH₄, NH₃, H₂S, HCl).</div>
<h2>3. Predictive power: the story of “eka-silicon”</h2>
<p>Mendeleev left the box below silicon empty and predicted an element, “eka-silicon”, with atomic mass ≈ 72, density ≈ 5.5 g/cm³ and oxide EsO₂. In 1886 Winkler discovered <b>germanium</b>: atomic mass 72.6, density 5.35 g/cm³, oxide GeO₂ – an astonishing match!</p>
${w("periodic", { mode: "cat", highlight: [14, 32, 31, 21] })}
<h2>4. Application: from position to properties</h2>
<div class="ex"><b>Example:</b> Element X is in period 4, group VIIA. Predict the properties of X.
<details><summary>Show solution</summary><div>X has 4 electron shells and 7 outer e ⇒ a non-metal (halogen) – it is bromine. Highest valence towards O is VII (oxide X₂O₇, acid HXO₄); its hydride is HX. Its non-metallic character is weaker than Cl's (same group, below it) but stronger than Se's (same period, to its left).</div></details></div>`,
    key: ["Properties vary periodically with Z because the outer electron configuration repeats.", "Across a period →: basic character of oxides/hydroxides decreases, acidic character increases; Al₂O₃ and Al(OH)₃ are amphoteric.", "A groups: highest valence towards O = group number; valence towards H (non-metals) = 8 − group number.", "Mendeleev correctly predicted germanium (eka-silicon)."],
    quiz: [
      { q: "The highest oxide of a group VIA element has the general formula:", o: ["RO", "RO₂", "RO₃", "R₂O₇"], e: "Highest valence towards O = 6 ⇒ RO₃ (e.g. SO₃)." },
      { q: "Which hydroxide is <b>amphoteric</b>?", o: ["NaOH", "Mg(OH)₂", "Al(OH)₃", "H₂SO₄"], e: "Al(OH)₃ reacts with both acids and strong bases." },
      { q: "Element R is in group VA. The formula of its gaseous hydride is:", o: ["RH", "RH₂", "RH₃", "RH₄"], e: "Valence towards H = 8 − 5 = 3 ⇒ RH₃ (e.g. NH₃, PH₃)." },
      { q: "In period 3, the acidity of the highest hydroxide increases from Na to Cl.", e: "True: NaOH (strong base) … HClO₄ (very strong acid)." },
      { q: "The element Mendeleev called “eka-silicon” is now known as:", o: ["Gallium", "Germanium", "Scandium", "Tin"], e: "Germanium (Ge) – discovered by Winkler in 1886 with properties matching the prediction." }
    ]
  };
})();
