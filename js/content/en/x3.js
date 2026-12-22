/* English translation – Supplement 3: main-group inorganic chemistry (H, O, C–Si–B, P, noble gases); f block; iron & steel;
 * organometallics; petroleum; organic synthesis (C–C bond formation, retrosynthesis, heterocycles) */
(function () {
  var EN = window.Chem.EN, w = window.Chem.w;

  /* ===================== phikim (extension) ===================== */
  EN.lessons["phikim-4"] = {
    title: "Hydrogen – the first element",
    lead: "It makes up about 3/4 of the mass of ordinary matter in the universe, yet it is the hardest element to place in the periodic table.",
    body: `
<h2>1. A special position</h2>
<p>H has 1 electron (1s¹) like the alkali metals, but it is also just 1 electron short of a noble-gas configuration, like the halogens. It is a non-metal that forms both H⁺ ions (really H₃O⁺ in water) and H⁻ (hydride).</p>
<table><tr><th>Isotope</th><th>Nucleus</th><th>Notes</th></tr>
<tr><td>¹H (protium)</td><td>1p</td><td>~99.98%</td></tr>
<tr><td>²H = D (deuterium)</td><td>1p + 1n</td><td>~0.015%; D₂O “heavy water” moderates neutrons</td></tr>
<tr><td>³H = T (tritium)</td><td>1p + 2n</td><td>β-radioactive, t½ = 12.3 years; fusion fuel</td></tr></table>
<h2>2. Production</h2>
<div class="eq left">Laboratory: Zn + 2HCl → ZnCl₂ + H₂<br>Steam reforming: CH₄ + H₂O → CO + 3H₂ &nbsp; (Ni, ~800 °C, endothermic)<br>Water–gas shift: CO + H₂O → CO₂ + H₂<br>Electrolysis of water: 2H₂O → 2H₂ + O₂</div>
${w("balancer", { eq: "CH4 + H2O -> CO + H2" })}
<p>Today most hydrogen is made from natural gas and coal (“grey hydrogen”, emitting CO₂); less than 1% is “green hydrogen” from electrolysis powered by renewable electricity.</p>
<h2>3. Three kinds of hydride</h2>
<ul>
<li><b>Ionic hydrides</b> (alkali and alkaline-earth metals): NaH and CaH₂ contain H⁻ and react vigorously with water: NaH + H₂O → NaOH + H₂.</li>
<li><b>Covalent hydrides</b> (non-metals): CH₄, NH₃, H₂O, HF.</li>
<li><b>Metallic/interstitial hydrides</b>: palladium absorbs hundreds of times its own volume of H₂ – one route to hydrogen storage.</li>
</ul>
<h2>4. Uses & safety</h2>
<p>Ammonia synthesis (Haber–Bosch) and oil refining consume most hydrogen; it is also used to hydrogenate vegetable oils, make methanol and run fuel cells. H₂ burns with an almost invisible flame, and its mixtures with air explode over a very wide range of concentrations (4–75%) – the Hindenburg disaster (1937) ended the era of passenger airships.</p>
${w("mol3d", { ids: ["h2", "ch4", "nh3", "h2o"] })}`,
    key: ["H: 1s¹, forms H⁺ and H⁻; three isotopes H, D, T.", "Industry: reforming CH₄ + H₂O → CO + 3H₂; electrolysis of water gives green H₂.", "Ionic (NaH), covalent (CH₄) and metallic (Pd–H) hydrides.", "H₂ is flammable and explosive at 4–75% in air."],
    quiz: [
      { q: "A deuterium nucleus consists of:", o: ["1 proton", "1 proton + 1 neutron", "1 proton + 2 neutrons", "2 protons"], e: "²H: Z = 1, A = 2." },
      { q: "The percentage by mass of hydrogen in water (H = 1.008; O = 16.00) is:", e: "2.016 / 18.015 × 100% ≈ 11.19%." },
      { q: "In NaH, hydrogen has an oxidation number of:", o: ["+1", "0", "−1", "+2"], e: "NaH is an ionic hydride containing H⁻." },
      { q: "The reforming reaction CH₄ + H₂O → CO + 3H₂ is strongly exothermic.", e: "It is endothermic (ΔH ≈ +206 kJ), so it needs ~800 °C." }
    ]
  };

  EN.lessons["phikim-5"] = {
    title: "Oxygen, ozone & air",
    lead: "One in every 5 molecules of air you breathe is O₂ – and pale-blue liquid O₂ is attracted to a magnet.",
    body: `
<h2>1. Composition of dry air</h2>
<table><tr><th>Gas</th><th>% by volume</th><th>b.p. (°C)</th></tr>
<tr><td>N₂</td><td>78.08</td><td>−196</td></tr><tr><td>O₂</td><td>20.95</td><td>−183</td></tr>
<tr><td>Ar</td><td>0.93</td><td>−186</td></tr><tr><td>CO₂</td><td>≈ 0.042 (~420 ppm, rising)</td><td>sublimes −78.5</td></tr></table>
<p>Industry separates the gases by <b>fractional distillation of liquid air</b>: as the temperature rises, N₂ (lowest b.p.) evaporates first and O₂ is left until last.</p>
<h2>2. Preparing O₂ in the laboratory</h2>
<div class="eq left">2KClO₃ → 2KCl + 3O₂ &nbsp; (MnO₂ catalyst, heat)<br>2H₂O₂ → 2H₂O + O₂ &nbsp; (MnO₂ catalyst)<br>2KMnO₄ → K₂MnO₄ + MnO₂ + O₂</div>
${w("balancer", { eq: "KClO3 -> KCl + O2" })}
<h2>3. Types of oxide & oxygen compounds</h2>
<ul>
<li><b>Basic oxides</b> (reactive metals): Na₂O, CaO. <b>Acidic oxides</b> (non-metals): SO₃, P₄O₁₀, CO₂. <b>Amphoteric</b>: Al₂O₃, ZnO. <b>Neutral</b>: CO, NO, N₂O.</li>
<li><b>Peroxides</b> (O₂²⁻, O in oxidation state −1): H₂O₂, Na₂O₂. <b>Superoxides</b> (O₂⁻): KO₂ – used in breathing apparatus: 4KO₂ + 2CO₂ → 2K₂CO₃ + 3O₂.</li>
<li>O₂ is <b>paramagnetic</b> (2 unpaired electrons, explained by MO theory).</li>
</ul>
<h2>4. Ozone O₃</h2>
<p>A bent molecule (116.8°), a resonance hybrid, and a far stronger oxidant than O₂ (used to disinfect water and bleach). It forms when O₂ absorbs UV light or in electric discharges: 3O₂ → 2O₃.</p>
<ul>
<li><b>In the stratosphere</b> (15–35 km): the ozone layer absorbs harmful UV-B and UV-C – the Earth's “sunscreen”.</li>
<li><b>At ground level</b>: ozone is a pollutant in photochemical smog (NOₓ + volatile organic compounds + sunlight) that harms the lungs.</li>
</ul>
${w("mol3d", { ids: ["o2", "o3", "h2o2"] })}`,
    key: ["Dry air: N₂ 78%, O₂ 21%, Ar 0.93%, CO₂ ~0.04%.", "Distilling liquid air: N₂ evaporates first.", "Preparing O₂: heating KClO₃, KMnO₄; decomposing H₂O₂ (MnO₂ catalyst).", "Basic/acidic/amphoteric/neutral oxides; peroxide O₂²⁻, superoxide O₂⁻.", "O₃: good in the stratosphere, bad at ground level."],
    quiz: [
      { q: "24.5 g of KClO₃ (M = 122.5) is completely decomposed by heating. The mass of O₂ (g) obtained is:", e: "0.200 mol KClO₃ → 0.300 mol O₂ × 32.0 = 9.60 g." },
      { q: "As liquid air warms up, which gas evaporates first?", o: ["O₂", "Ar", "N₂", "CO₂"], e: "N₂ has the lowest boiling point (−196 °C)." },
      { q: "Which oxide is amphoteric?", o: ["CaO", "SO₃", "Al₂O₃", "CO"], e: "Al₂O₃ dissolves in both strong acids and strong bases." },
      { q: "Ground-level ozone is beneficial because it blocks ultraviolet rays.", e: "Only stratospheric ozone does that; at ground level it is a pollutant." },
      { q: "The oxidation number of O in Na₂O₂ is:", o: ["−2", "−1", "−½", "0"], e: "The peroxide ion O₂²⁻: each O carries −1." }
    ]
  };

  EN.lessons["phikim-6"] = {
    title: "Carbon, silicon & boron",
    lead: "In the same group 14, carbon builds life while silicon builds rocks and microchips. Boron next door is always “hungry” for electrons.",
    body: `
<h2>1. The allotropes of carbon</h2>
<table><tr><th>Form</th><th>Structure</th><th>Properties</th></tr>
<tr><td>Diamond</td><td>sp³ C, 3D tetrahedral network</td><td>Hardest natural material, electrical insulator, excellent heat conductor</td></tr>
<tr><td>Graphite</td><td>Hexagonal layers of sp² C, weakly bonded layers</td><td>Soft, slippery, conducts electricity (delocalised π electrons)</td></tr>
<tr><td>Graphene</td><td>A single layer of graphite</td><td>Extremely strong, excellent conductor</td></tr>
<tr><td>Fullerene C₆₀</td><td>A ball of 12 pentagons + 20 hexagons</td><td>Discovered in 1985 (Nobel 1996)</td></tr></table>
${w("mol3d", { ids: ["c60", "co2", "co3", "boricacid"] })}
<h2>2. The oxides of carbon</h2>
<ul>
<li><b>CO</b>: colourless, odourless and very toxic – it binds to haemoglobin about 200–250 times more tightly than O₂. Formed when fuel burns with too little air (charcoal stoves, generators in closed rooms).</li>
<li><b>CO₂</b>: an acidic oxide; CO₂ + H₂O ⇌ H₂CO₃; forms carbonate salts (CaCO₃ – limestone, seashells) and hydrogencarbonates (NaHCO₃ – baking soda).</li>
</ul>
<h2>3. Silicon & silicates</h2>
<p>Si is the second most abundant element in the Earth's crust (~28% by mass), always combined with oxygen. The basic unit: <b>SiO₄</b> tetrahedra linked through their O corners.</p>
<div class="eq">SiO₂ + 2C → Si + 2CO &nbsp;&nbsp; (electric arc furnace ~2000 °C)</div>
<ul>
<li>Ultra-pure Si is the basis of microchips and solar cells.</li>
<li><b>Ordinary (soda–lime) glass</b>: melting SiO₂ + Na₂CO₃ + CaCO₃. <b>Borosilicate glass</b> (with added B₂O₃) expands little on heating and resists thermal shock – used for laboratory glassware.</li>
<li><b>Portland cement</b>: heating limestone + clay to ~1450 °C gives clinker (calcium silicates). Cement production emits about 7–8% of global CO₂, mostly from CaCO₃ → CaO + CO₂.</li>
<li><b>Ceramics</b>: fired clay (aluminosilicates) – hard, heat-resistant, electrically insulating.</li>
</ul>
<h2>4. Boron – an electron-deficient element</h2>
<p>B (group 13) is a metalloid with only 3 valence electrons ⇒ BX₃ compounds are electron-deficient <b>Lewis acids</b>. Boric acid B(OH)₃ is a weak acid, but it doesn't release its own H⁺: it <b>accepts OH⁻</b> from water: B(OH)₃ + H₂O ⇌ [B(OH)₄]⁻ + H⁺ (pK<sub>a</sub> ≈ 9.2). Boron nitride comes in a hexagonal form (“white graphite”) and a cubic form (nearly as hard as diamond).</p>`,
    key: ["Diamond sp³ hard, insulating; graphite sp² conducting; graphene; C₆₀.", "CO is very toxic (binds haemoglobin); CO₂ is an acidic oxide.", "Silicates: SiO₄ tetrahedra; SiO₂ + 2C → Si + 2CO.", "Glass, cement and ceramics all come from silicates; cement emits a lot of CO₂.", "B is electron-deficient ⇒ BX₃ and B(OH)₃ are Lewis acids."],
    quiz: [
      { q: "Graphite conducts electricity because of:", o: ["Free ions", "Delocalised π electrons within the layers", "Hydrogen bonds", "Metal impurities"], e: "Each sp² C has one p electron left over that joins a π system delocalised over the whole layer." },
      { q: "The percentage by mass of Si in SiO₂ (Si = 28.09; O = 16.00) is:", e: "28.09 / 60.09 × 100% ≈ 46.7%." },
      { q: "Which gas causes poisoning when charcoal is burned in a closed room?", o: ["CO₂", "CO", "N₂", "O₃"], e: "CO binds tightly to haemoglobin and blocks O₂ transport." },
      { q: "Boric acid B(OH)₃ acts as an acid by accepting an OH⁻ ion (a Lewis acid).", e: "B(OH)₃ + H₂O ⇌ [B(OH)₄]⁻ + H⁺." },
      { q: "Adding B₂O₃ to glass makes borosilicate glass, whose advantage is:", o: ["It is cheaper", "It expands little on heating and resists thermal shock", "It is blue", "It conducts electricity"], e: "Used for laboratory beakers and flasks and for ovenware." }
    ]
  };

  EN.lessons["phikim-7"] = {
    title: "Phosphorus & its compounds",
    lead: "In 1669 Hennig Brand boiled down dozens of buckets of urine in search of the “philosopher's stone” – and obtained a substance that glowed in the dark.",
    body: `
<h2>1. Three allotropes</h2>
<table><tr><th>Form</th><th>Structure</th><th>Properties</th></tr>
<tr><td>White P</td><td>Tetrahedral P₄ molecules, highly strained 60° angles</td><td>Very reactive, ignites spontaneously at ~30 °C, glows, very toxic; stored under water</td></tr>
<tr><td>Red P</td><td>Polymer (ring-opened P₄ chains)</td><td>More stable, less toxic; used on matchbox strikers</td></tr>
<tr><td>Black P</td><td>Layers like graphite</td><td>The most stable; single layers (“phosphorene”) are a semiconductor material</td></tr></table>
${w("mol3d", { ids: ["p4", "h3po4", "atp"] })}
<h2>2. Production & reactions</h2>
<div class="eq left">2Ca₃(PO₄)₂ + 6SiO₂ + 10C → 6CaSiO₃ + 10CO + P₄ &nbsp; (electric furnace)<br>P₄ + 5O₂ → P₄O₁₀ &nbsp; (white smoke)<br>P₄O₁₀ + 6H₂O → 4H₃PO₄</div>
<p>P₄O₁₀ absorbs water extremely strongly – a drying agent. <b>H₃PO₄</b> is a triprotic acid of moderate strength (pK<sub>a1</sub> ≈ 2.1); it is found in cola drinks and is used to make fertilisers and detergents.</p>
<h2>3. Phosphate fertilisers</h2>
<p>Apatite ore Ca₃(PO₄)₂ is insoluble and hard for plants to absorb ⇒ it is converted into a soluble form:</p>
<div class="eq">Ca₃(PO₄)₂ + 2H₂SO₄ → Ca(H₂PO₄)₂ + 2CaSO₄ &nbsp; (single superphosphate)</div>
<p>There is also DAP fertiliser (NH₄)₂HPO₄, which supplies both N and P. Phosphate rock reserves are concentrated mainly in Morocco – phosphorus is a finite resource with no substitute in agriculture.</p>
<h2>4. Phosphorus and life</h2>
<p>The backbone of DNA/RNA is a sugar–phosphate chain; ATP stores energy in phosphoanhydride bonds; bones and teeth contain hydroxyapatite Ca₅(PO₄)₃OH. Excess phosphate from fertilisers running into lakes causes <b>eutrophication</b> – algal blooms and oxygen-starved water.</p>`,
    key: ["White P (P₄, very reactive), red P (matches), black P (most stable).", "P₄ + 5O₂ → P₄O₁₀; P₄O₁₀ + 6H₂O → 4H₃PO₄.", "H₃PO₄ is a triprotic acid.", "Superphosphate: Ca₃(PO₄)₂ + 2H₂SO₄ → Ca(H₂PO₄)₂ + 2CaSO₄.", "P in DNA, ATP, bones; excess causes eutrophication."],
    quiz: [
      { q: "The P–P–P bond angle in the P₄ molecule is (degrees):", e: "The four atoms sit at the corners of a regular tetrahedron: each face is an equilateral triangle ⇒ 60°." },
      { q: "The percentage by mass of P in Ca₃(PO₄)₂ (M = 310.2) is:", e: "2 × 30.97 / 310.2 × 100% ≈ 19.97%." },
      { q: "White phosphorus is stored under water because:", o: ["It dissolves in water", "It ignites spontaneously in air", "It absorbs moisture", "It evaporates"], e: "P₄ ignites at about 30 °C on contact with O₂." },
      { q: "H₃PO₄ is a triprotic acid.", e: "It has three H atoms bonded to O that can ionise one after another." }
    ]
  };

  EN.lessons["phikim-8"] = {
    title: "Noble gases – no longer “inert”",
    lead: "For 70 years textbooks called them the “inert gases”. In 1962 Neil Bartlett proved otherwise with a vial of orange-yellow powder.",
    body: `
${w("periodic", { only: [2, 10, 18, 36, 54, 86, 118], highlight: [2, 10, 18, 36, 54, 86], compact: true, noControls: true, title: "Group 18 – noble gases" })}
<h2>1. Discovery</h2>
<p>Lord Rayleigh noticed that N₂ separated from air was about 0.5% denser than N₂ made chemically. With William Ramsay he discovered <b>argon</b> (1894) – Ramsay then found He, Ne, Kr and Xe in turn and received the 1904 Nobel Prize in Chemistry. A whole new column was added to the periodic table.</p>
<h2>2. Properties & uses</h2>
<table><tr><th>Gas</th><th>Typical uses</th></tr>
<tr><td>He</td><td>Balloons and airships (non-flammable); liquid He (4.2 K) cools the superconducting magnets of MRI scanners; deep diving (heliox)</td></tr>
<tr><td>Ne</td><td>Red-orange advertising signs</td></tr>
<tr><td>Ar</td><td>Shielding gas for welding, filling incandescent bulbs; the cheapest because it makes up 0.93% of air</td></tr>
<tr><td>Kr, Xe</td><td>Headlamps, camera flashes; Xe is used as an anaesthetic and in spacecraft ion engines</td></tr>
<tr><td>Rn</td><td>Radioactive; accumulates indoors from soil and rock – the second leading cause of lung cancer after smoking</td></tr></table>
<p>A complete outer shell (ns²np⁶) ⇒ very high ionisation energies and almost no reactions. But going down the group, the atoms get bigger and the outer electrons are held less tightly ⇒ Xe is “soft” enough to react with very strong oxidants.</p>
<h2>3. Compounds of xenon</h2>
<p>Bartlett noticed that PtF₆ could oxidise O₂ to O₂⁺; the ionisation energy of Xe (1170 kJ/mol) is close to that of O₂ (1165 kJ/mol) ⇒ he tried Xe and made the first noble-gas compound. XeF₂, XeF₄, XeF₆ and XeO₃ were synthesised soon afterwards.</p>
${w("mol3d", { ids: ["xef2"] })}
${w("vsepr", { only: ["AX2E3", "AX4E2"] }, "XeF₂: 5 electron pairs around Xe, 3 lone pairs in the equatorial plane ⇒ linear. XeF₄: 6 pairs, 2 lone pairs opposite each other ⇒ square planar.")}`,
    key: ["Group 18: ns²np⁶, high ionisation energies, very unreactive.", "Ar discovered in 1894 (Rayleigh, Ramsay).", "Uses: He (MRI, balloons), Ne (signs), Ar (welding), Xe (anaesthesia, ion engines).", "Rn is radioactive – a lung-cancer risk.", "Bartlett 1962: the first Xe compound; XeF₂ linear, XeF₄ square planar."],
    quiz: [
      { q: "The XeF₂ molecule is:", o: ["Bent", "Linear", "Trigonal planar", "T-shaped"], e: "AX₂E₃: the 3 lone pairs occupy the equatorial plane ⇒ the two F atoms are in a straight line." },
      { q: "The total number of electron pairs (bonding + lone) around Xe in XeF₄ is:", e: "4 bonding pairs + 2 lone pairs (AX₄E₂)." },
      { q: "Helium is used in balloons instead of hydrogen mainly because:", o: ["He is lighter than H₂", "He doesn't burn", "He is cheaper", "He is coloured"], e: "H₂ is lighter but flammable and explosive; He is inert." },
      { q: "Radon is a radioactive noble gas that can accumulate indoors and cause lung cancer.", e: "The WHO ranks radon as the second leading cause of lung cancer." }
    ]
  };

  /* ===================== kimloai (extension) ===================== */
  EN.lessons["kimloai-5"] = {
    title: "The f block: lanthanides & actinides",
    lead: "Fifteen elements so alike that it took more than a century to separate them all. Today they're in every phone and wind turbine.",
    body: `
<h2>1. Position</h2>
<p>The two separate rows at the bottom of the periodic table are the <b>f block</b>: electrons fill the 4f subshell (lanthanides, La–Lu, Z = 57–71) and the 5f subshell (actinides, Ac–Lr, Z = 89–103). They are placed apart so that the table isn't too wide (32 columns).</p>
${w("periodic", { mode: "block", compact: true })}
<h2>2. Lanthanides (rare earths)</h2>
<ul>
<li>The 4f electrons lie deep inside and take little part in bonding ⇒ the lanthanides are chemically very alike, with the characteristic oxidation state <b>+3</b> (also Ce⁴⁺, Eu²⁺).</li>
<li><b>The lanthanide contraction</b>: radii decrease steadily from La to Lu because 4f electrons shield poorly. Consequence: Hf (after the lanthanide series) has almost the same radius as Zr ⇒ these two elements are extremely hard to separate.</li>
<li>The “rare earths” are the 15 lanthanides + Sc + Y; they are not actually very rare in the Earth's crust, but they are dispersed and hard to separate (solvent extraction or ion exchange over hundreds of stages).</li>
</ul>
<table><tr><th>Element</th><th>Uses</th></tr>
<tr><td>Nd</td><td>The strongest permanent magnets, Nd₂Fe₁₄B – electric-car motors, wind turbines, headphones</td></tr>
<tr><td>Eu, Tb</td><td>Red and green phosphors in screens and fluorescent lamps</td></tr>
<tr><td>Ce</td><td>CeO₂ in car catalytic converters, glass-polishing powder</td></tr>
<tr><td>Nd, Er</td><td>Nd:YAG lasers; Er amplifies signals in optical fibres</td></tr>
<tr><td>Gd</td><td>MRI contrast agents</td></tr></table>
<h2>3. Actinides</h2>
<ul>
<li>All are <b>radioactive</b>. Only Th and U occur in large amounts in nature (²³⁸U makes up 99.27% and ²³⁵U 0.72% of natural uranium).</li>
<li>The elements beyond U (transuranium elements) are made artificially. Glenn Seaborg proposed placing the actinides in a separate row (1944) and received the 1951 Nobel Prize.</li>
<li>Uses: ²³⁵U and ²³⁹Pu as nuclear fuel; ²³⁸Pu powers radioisotope thermoelectric generators for Voyager and the Mars rovers; ²⁴¹Am in smoke detectors.</li>
</ul>`,
    key: ["f block: lanthanides (4f, Z 57–71) and actinides (5f, Z 89–103).", "Lanthanides are alike, oxidation state +3; lanthanide contraction ⇒ Hf ≈ Zr.", "Rare earths = 15 lanthanides + Sc + Y; Nd in the strongest magnets.", "All actinides are radioactive; U and Pu are fuels; Am-241 in smoke detectors."],
    quiz: [
      { q: "How many elements are in the lanthanide series (La → Lu)?", e: "Z = 57 to 71." },
      { q: "The characteristic oxidation state of the lanthanides is:", o: ["+1", "+2", "+3", "+4"], e: "Loss of the 2 6s electrons and 1 5d/4f electron." },
      { q: "A consequence of the lanthanide contraction is:", o: ["Hf and Zr have almost equal radii", "The lanthanides are alkali metals", "The lanthanides don't react with water", "The actinides are stable"], e: "The shrinkage exactly cancels the increase from an extra shell ⇒ Hf ≈ Zr." },
      { q: "Today's strongest permanent magnets contain the rare-earth element:", o: ["Ce", "Nd", "Eu", "La"], e: "Neodymium magnets, Nd₂Fe₁₄B." },
      { q: "Every actinide has stable, non-radioactive isotopes.", e: "The opposite: every isotope of every actinide is radioactive." }
    ]
  };

  EN.lessons["kimloai-6"] = {
    title: "Making iron & steel",
    lead: "Steel is the most produced metallic material in the world – nearly 2 billion tonnes a year. It all starts in a blast furnace taller than a 10-storey building.",
    body: `
<h2>1. Blast-furnace raw materials</h2>
<ul>
<li><b>Iron ore</b>: haematite Fe₂O₃, magnetite Fe₃O₄.</li>
<li><b>Coke</b> (C): fuel and reducing agent.</li>
<li><b>Limestone</b> CaCO₃: a flux that forms slag and removes SiO₂ impurities.</li>
<li><b>Hot air</b> blown in from below.</li>
</ul>
<h2>2. The main reactions (from the bottom up)</h2>
<div class="eq left">C + O₂ → CO₂ &nbsp; (strongly exothermic, ~2000 °C at the bottom)<br>CO₂ + C → 2CO &nbsp; (forms the reducing agent)<br>Fe₂O₃ + 3CO → 2Fe + 3CO₂ &nbsp; (reduces the iron oxide)<br>CaCO₃ → CaO + CO₂;&nbsp; CaO + SiO₂ → CaSiO₃ (slag)</div>
${w("balancer", { eq: "Fe2O3 + CO -> Fe + CO2" })}
<p>Molten iron and slag (lighter, floating on top) are tapped off separately. The product is <b>pig iron</b>: about 4% C plus Si, Mn, P and S ⇒ brittle, used only for casting.</p>
<h2>3. Steelmaking</h2>
<ul>
<li><b>Basic oxygen furnace</b>: pure O₂ is blown into molten pig iron, burning off C (as CO), Si and P ⇒ steel with less than 2% C (usually 0.1–1.5%).</li>
<li><b>Electric arc furnace</b>: melts scrap steel – recycling with lower emissions.</li>
<li><b>Alloy steels</b>: stainless steel contains ≥ 10.5% Cr (commonly 18% Cr, 8% Ni) – Cr forms a thin, self-healing protective Cr₂O₃ layer; Mn steel resists impact; W steel makes cutting tools.</li>
</ul>
<table><tr><th>Material</th><th>% C</th><th>Properties</th></tr>
<tr><td>Cast iron</td><td>2–5</td><td>Hard, brittle, easy to cast</td></tr>
<tr><td>Low-carbon steel</td><td>&lt; 0.25</td><td>Ductile, easy to roll and weld – construction, car bodies</td></tr>
<tr><td>High-carbon steel</td><td>0.6–1.5</td><td>Hard – knives, springs, tools</td></tr></table>
<div class="callout fun"><b>Green steel</b>The steel industry emits about 7–9% of global CO₂. A solution under trial: using <b>hydrogen</b> instead of coke to reduce the ore: Fe₂O₃ + 3H₂ → 2Fe + 3H₂O – the only by-product is water, provided the H₂ is made with renewable electricity.</div>`,
    key: ["Blast furnace: iron ore + coke + limestone + hot air.", "The main reducing agent is CO: Fe₂O₃ + 3CO → 2Fe + 3CO₂.", "CaO + SiO₂ → CaSiO₃ (slag).", "Pig iron ~4% C, brittle; steel < 2% C; stainless steel ≥ 10.5% Cr.", "Green steel: reducing the ore with H₂."],
    quiz: [
      { q: "The maximum mass of iron (kg) obtainable from 1000 kg of Fe₂O₃ (Fe = 55.85; O = 16.00) is:", e: "%Fe = 2 × 55.85 / 159.7 ≈ 69.9% ⇒ 699 kg." },
      { q: "The role of limestone in the blast furnace is:", o: ["Reducing agent", "Fuel", "To form slag and remove SiO₂", "To form alloys"], e: "CaCO₃ → CaO, CaO + SiO₂ → CaSiO₃ (slag)." },
      { q: "The main substance that directly reduces iron oxide in the blast furnace is:", o: ["C", "CO", "CO₂", "H₂"], e: "CO, formed from CO₂ + C at high temperature." },
      { q: "Pig iron contains more carbon than steel.", e: "Pig/cast iron ~2–5% C; steel below 2% C." },
      { q: "Stainless steel resists corrosion mainly thanks to the element:", o: ["Carbon", "Chromium", "Manganese", "Sulfur"], e: "Cr forms a thin, durable, self-healing Cr₂O₃ film." }
    ]
  };

  /* ===================== phoitri (extension) ===================== */
  EN.lessons["phoitri-2"] = {
    title: "Organometallic chemistry & homogeneous catalysis",
    lead: "When metals shake hands directly with carbon, organic chemistry gains tools that have earned more than a dozen Nobel Prizes.",
    body: `
<h2>1. Organometallic compounds</h2>
<p>Compounds containing a <b>metal–carbon bond</b>. Early examples: Zeise's salt K[PtCl₃(C₂H₄)] (1827); Ni(CO)₄ (Mond, 1890) – used to purify nickel: Ni + 4CO ⇌ Ni(CO)₄ at ~50 °C, decomposing again at ~230 °C. In nature: vitamin B₁₂ has a Co–C bond.</p>
<h2>2. The 18-electron rule</h2>
<p>Stable organometallic complexes usually have a total of 18 valence electrons around the metal (filling ns, np and (n−1)d – analogous to the octet). Neutral counting: the metal's electrons (its group number) + the electrons donated by the ligands (CO: 2; C₅H₅: 5; PR₃: 2; H, Cl, CH₃: 1).</p>
<table><tr><th>Complex</th><th>Metal</th><th>Ligands</th><th>Total</th></tr>
<tr><td>Cr(CO)₆</td><td>6</td><td>6 × 2</td><td>18</td></tr>
<tr><td>Fe(CO)₅</td><td>8</td><td>5 × 2</td><td>18</td></tr>
<tr><td>Ni(CO)₄</td><td>10</td><td>4 × 2</td><td>18</td></tr>
<tr><td>Fe(C₅H₅)₂ (ferrocene)</td><td>8</td><td>2 × 5</td><td>18</td></tr></table>
<p><b>Ferrocene</b> (1951) has a “sandwich” structure: an Fe atom held between two aromatic cyclopentadienyl rings. Solving this structure launched modern organometallic chemistry (Nobel 1973: Fischer, Wilkinson).</p>
${w("mol3d", { ids: ["ferrocene"] })}
<h2>3. Organometallic reagents in synthesis</h2>
<ul>
<li><b>Grignard reagents</b> RMgX (Nobel 1912): the carbon carries a partial negative charge ⇒ a strong nucleophile that attacks C=O to form a new C–C bond. Dry ether solvents are essential – water destroys them at once: RMgX + H₂O → RH + Mg(OH)X.</li>
<li>Organolithiums RLi: even stronger bases and nucleophiles; cuprates R₂CuLi add 1,4 to enones.</li>
</ul>
<h2>4. Homogeneous catalysis – a string of Nobel Prizes</h2>
<table><tr><th>Process</th><th>Metal</th><th>Use</th><th>Nobel</th></tr>
<tr><td>Ziegler–Natta polymerisation</td><td>Ti/Al</td><td>Polyethylene, polypropylene</td><td>1963</td></tr>
<tr><td>Hydrogenation (Wilkinson's catalyst), asymmetric hydrogenation</td><td>Rh, Ru</td><td>Single-enantiomer drugs (L-DOPA)</td><td>2001</td></tr>
<tr><td>Olefin metathesis</td><td>Ru, Mo</td><td>Polymers, pharmaceuticals</td><td>2005</td></tr>
<tr><td>Heck, Negishi, Suzuki cross-coupling</td><td>Pd</td><td>Joining two carbon fragments – drugs, OLEDs</td><td>2010</td></tr></table>
<p>A typical Pd catalytic cycle: <b>oxidative addition</b> (Pd⁰ inserts into the C–X bond) → <b>transmetallation</b> (the second R group transfers from B/Zn to Pd) → <b>reductive elimination</b> (forms the new C–C bond and regenerates Pd⁰).</p>
<div class="callout warn"><b>The dark side</b>Tetraethyllead Pb(C₂H₅)₄ was added to petrol as an anti-knock agent for half a century, causing worldwide lead poisoning; it is now banned everywhere (the last country stopped selling it in 2021).</div>`,
    key: ["Organometallics: metal–carbon bonds.", "18-electron rule: Cr(CO)₆, Fe(CO)₅, Ni(CO)₄, ferrocene.", "Ferrocene: sandwich structure.", "Grignard RMgX is a carbon nucleophile and needs dry conditions.", "Catalysis: Ziegler–Natta, metathesis, Pd coupling (oxidative addition – transmetallation – reductive elimination)."],
    quiz: [
      { q: "Count the total valence electrons around the metal in Cr(CO)₆:", e: "Cr (group 6) gives 6 e + 6 CO × 2 e = 18." },
      { q: "Ferrocene has a structure that is:", o: ["Tetrahedral", "Square planar", "A sandwich – Fe between two C₅H₅ rings", "Linear"], e: "Two parallel cyclopentadienyl rings with Fe in between." },
      { q: "The 2010 Nobel Prize was awarded for cross-coupling reactions catalysed by:", o: ["Ni", "Pd", "Pt", "Fe"], e: "Heck, Negishi, Suzuki – palladium." },
      { q: "Grignard reactions must be carried out under anhydrous conditions.", e: "Water protonates RMgX to RH, destroying the reagent." },
      { q: "The Mond process uses Ni(CO)₄ to:", o: ["Make CO", "Purify nickel", "Make medicines", "Prevent engine knock"], e: "Ni forms volatile Ni(CO)₄ while the impurities don't; it is then decomposed to give pure Ni." }
    ]
  };

  /* ===================== hydrocarbon (extension) ===================== */
  EN.lessons["hydrocarbon-4"] = {
    title: "Petroleum, natural gas & refining",
    lead: "A barrel of crude oil is a mixture of thousands of hydrocarbons. A refinery separates and “remoulds” them into petrol, plastics and medicines.",
    body: `
<h2>1. Fractional distillation</h2>
<p>Crude oil is heated (~400 °C) and fed into a distillation column: small molecules (low boiling points) rise to the top, large molecules stay at the bottom.</p>
<table><tr><th>Fraction</th><th>Carbon number</th><th>b.p. (≈ °C)</th><th>Uses</th></tr>
<tr><td>Gases</td><td>C₁–C₄</td><td>&lt; 25</td><td>LPG (propane, butane), fuel</td></tr>
<tr><td>Petrol, naphtha</td><td>C₅–C₁₀</td><td>40–200</td><td>Petrol, petrochemical feedstock</td></tr>
<tr><td>Kerosene</td><td>C₁₀–C₁₆</td><td>150–275</td><td>Jet fuel</td></tr>
<tr><td>Diesel</td><td>C₁₄–C₂₀</td><td>250–350</td><td>Diesel engines</td></tr>
<tr><td>Fuel oil, lubricating oil</td><td>C₂₀–C₅₀</td><td>&gt; 350</td><td>Ships, lubrication</td></tr>
<tr><td>Residue (bitumen)</td><td>&gt; C₅₀</td><td>—</td><td>Road asphalt</td></tr></table>
<h2>2. Processing</h2>
<ul>
<li><b>Cracking</b>: breaking large (low-value) molecules into small ones – petrol and alkenes. Catalytic cracking uses zeolites; steam cracking produces ethylene and propylene for the plastics industry.</li>
<li><b>Reforming</b>: converting straight-chain alkanes into branched and cyclic alkanes and arenes (benzene, toluene, xylenes – “BTX”).</li>
<li><b>Desulfurisation</b> with H₂ to reduce SO₂ on combustion.</li>
</ul>
${w("balancer", { eq: "C10H22 -> C8H18 + C2H4" })}
<h2>3. Octane number</h2>
<p>Measures a petrol's resistance to knocking (premature self-ignition). The reference scale: <b>isooctane</b> (2,2,4-trimethylpentane, branched) = 100; <b>heptane</b> (straight-chain) = 0. RON 95 petrol resists knocking like a mixture of 95% isooctane + 5% heptane. Branched, cyclic and aromatic hydrocarbons have high octane numbers – hence the need for reforming.</p>
${w("mol3d", { ids: ["c4h10", "isobutane", "cyclohexane", "toluene"] })}
<h2>4. Natural gas</h2>
<p>Mostly CH₄ (70–90%) with ethane and propane. Liquefied at −162 °C to <b>LNG</b>, shrinking its volume about 600 times for transport by ship. CH₄ burns more cleanly than coal (less CO₂ per unit of energy), but leaked CH₄ is itself a powerful greenhouse gas.</p>`,
    key: ["Fractional distillation separates crude oil by boiling point (carbon number).", "Cracking: large molecules → petrol + alkenes; reforming: more branching, arenes.", "Octane: isooctane 100, heptane 0.", "Natural gas is mostly CH₄; LNG at −162 °C."],
    quiz: [
      { q: "A petrol sample resists knocking like a mixture of 92% isooctane and 8% heptane. Its octane number is:", e: "By definition of the octane scale." },
      { q: "The main purpose of cracking is:", o: ["To remove water from oil", "To increase the yield of petrol and alkenes from heavy fractions", "To make asphalt", "To remove sulfur"], e: "Surplus heavy fractions are broken into more valuable products." },
      { q: "Which fraction has the lowest boiling point?", o: ["Diesel", "Kerosene", "C₁–C₄ gases", "Lubricating oil"], e: "The smallest molecules, with the weakest van der Waals forces." },
      { q: "Branched alkanes have higher octane numbers than their straight-chain isomers.", e: "Isooctane (100) versus straight-chain octane (negative)." },
      { q: "Balance C₁₆H₃₄ → C₈H₁₈ + x C₂H₄. The value of x is:", e: "C: 16 = 8 + 2x ⇒ x = 4; H: 34 = 18 + 16 ✓." }
    ]
  };

  /* ===================== tonghop ===================== */
  EN.lessons["tonghop-1"] = {
    title: "C–C bond-forming reactions",
    lead: "Organic chemistry is the art of joining carbon fragments. These are the most important “welds” in the toolbox.",
    body: `
<h2>1. The principle: carbon nucleophile + carbon electrophile</h2>
<p>A new C–C bond forms when an electron-rich carbon (a carbanion, enolate or organometallic) attacks an electron-poor carbon (C=O, C–X).</p>
<h2>2. Grignard reagents</h2>
<div class="eq left">R–MgX + H₂C=O → (after hydrolysis) RCH₂OH &nbsp; (primary alcohol)<br>R–MgX + R'CHO → RR'CHOH &nbsp; (secondary)<br>R–MgX + R'COR'' → RR'R''COH &nbsp; (tertiary)<br>R–MgX + CO₂ → RCOOH &nbsp; (carboxylic acid, one extra C)</div>
<div class="ex"><b>Example:</b> CH₃MgBr + acetone (CH₃COCH₃), then H₃O⁺ ⇒ (CH₃)₃COH – <i>2-methylpropan-2-ol</i>.</div>
<h2>3. The aldol reaction</h2>
<p>A base removes an H from the α carbon to form an <b>enolate</b>; the enolate adds to the C=O of another molecule ⇒ a <b>β-hydroxy carbonyl</b>; on heating it loses water to give an α,β-unsaturated carbonyl.</p>
<div class="eq">2CH₃CHO → CH₃CH(OH)CH₂CHO (3-hydroxybutanal) → CH₃CH=CHCHO + H₂O</div>
<p>Variants: the Claisen condensation (between two esters) and the Michael addition (an enolate adding 1,4 to an enone). The body uses the aldol reaction itself in glycolysis and glucose synthesis.</p>
<h2>4. The Diels–Alder reaction [4+2]</h2>
<p>A conjugated diene + a dienophile ⇒ a six-membered ring, forming <b>2 C–C σ bonds</b> at once in a single step, with high stereoselectivity (Nobel 1950).</p>
<div class="eq">CH₂=CH–CH=CH₂ + CH₂=CH₂ → cyclohexene</div>
${w("mol3d", { ids: ["butadiene", "c2h4", "cyclohexene"] })}
<h2>5. Modern tools</h2>
<ul>
<li><b>Wittig</b> (Nobel 1979): a phosphorus ylide turns C=O into C=C exactly where you want it.</li>
<li><b>Suzuki coupling</b> (Nobel 2010): Ar–B(OH)₂ + Ar'–Br → Ar–Ar' (Pd catalyst, base) – one of the most used reactions in the pharmaceutical industry.</li>
<li><b>Olefin metathesis</b> (Nobel 2005): “swapping dance partners” between two C=C bonds.</li>
</ul>`,
    key: ["C–C bonds: carbon nucleophile + carbon electrophile.", "Grignard + HCHO/aldehyde/ketone → primary/secondary/tertiary alcohol; + CO₂ → RCOOH.", "Aldol: enolate + carbonyl → β-hydroxy carbonyl → enone.", "Diels–Alder: diene + dienophile → 6-membered ring, 2 new σ bonds.", "Wittig (C=O → C=C), Suzuki (Ar–Ar', Pd)."],
    quiz: [
      { q: "CH₃MgBr reacting with acetone followed by acid hydrolysis gives:", o: ["Propan-2-ol", "2-methylpropan-2-ol", "Butan-2-one", "Ethanoic acid"], e: "Ketone + Grignard ⇒ tertiary alcohol (CH₃)₃COH." },
      { q: "How many new C–C σ bonds does a Diels–Alder reaction form at once?", e: "The two ends of the diene bond to the two carbons of the dienophile." },
      { q: "The aldol product of two molecules of ethanal is:", o: ["Butanal", "3-hydroxybutanal", "But-2-ene", "Ethyl acetate"], e: "The enolate of CH₃CHO adds to the C=O of the second molecule." },
      { q: "To convert CH₃CH₂Br into CH₃CH₂COOH (one extra C), you can use:", o: ["Mg/ether, then CO₂, then H₃O⁺", "Dilute NaOH", "KMnO₄", "H₂/Ni"], e: "Form the Grignard reagent, then carboxylate it with CO₂." },
      { q: "Grignard reagents can be used in water as the solvent.", e: "Water destroys RMgX immediately." }
    ]
  };

  EN.lessons["tonghop-2"] = {
    title: "Retrosynthesis, protecting groups & yield",
    lead: "Want to build a 30-step drug molecule? Start from the destination and work backwards.",
    body: `
<h2>1. Retrosynthesis</h2>
<p>E. J. Corey (Nobel 1990) systematised the approach: starting from the target molecule, “cut” (disconnect) bonds one by one, each the reverse of a known reaction, until you reach cheap, available starting materials. The symbol is a retrosynthetic arrow ⇒.</p>
<div class="ex"><b>Example:</b> Paracetamol (4-acetamidophenol) ⇒ disconnect the amide bond ⇒ 4-aminophenol + acetic anhydride. Aspirin ⇒ disconnect the ester bond ⇒ salicylic acid + acetic anhydride.</div>
${w("mol3d", { ids: ["paracetamol", "aspirin"] })}
<h2>2. Selectivity & protecting groups</h2>
<p>Molecules with several functional groups ⇒ we need <b>chemoselectivity</b> (the right functional group), <b>regioselectivity</b> and <b>stereoselectivity</b>. When that's impossible, we temporarily “mask” a sensitive group with a <b>protecting group</b> and remove it later.</p>
<table><tr><th>Group to protect</th><th>Protecting group</th><th>Removed by</th></tr>
<tr><td>–OH</td><td>Silyl ether (TBS)</td><td>F⁻ ions</td></tr>
<tr><td>C=O (aldehyde, ketone)</td><td>Acetal (with ethylene glycol)</td><td>Dilute aqueous acid</td></tr>
<tr><td>–NH₂</td><td>Boc / Fmoc</td><td>Acid (Boc) / base (Fmoc)</td></tr></table>
<p>Boc and Fmoc are an <b>orthogonal</b> pair: one can be removed without affecting the other – the basis of solid-phase peptide synthesis (Merrifield, Nobel 1984).</p>
<h2>3. Yield & atom economy</h2>
<div class="eq left">Overall yield (linear synthesis) = product of the step yields<br>Atom economy = M(desired product) / Σ M(all reactants) × 100%</div>
<p>10 steps at 90% each ⇒ 0.9¹⁰ ≈ 35%. That's why <b>convergent synthesis</b> is preferred: make the fragments in parallel and join them at the end.</p>
<div class="ex"><b>Example:</b> C₇H₆O₃ (salicylic acid, 138.12) + C₄H₆O₃ (acetic anhydride, 102.09) → C₉H₈O₄ (aspirin, 180.16) + CH₃COOH.<br>Atom economy = 180.16 / 240.21 ≈ 75%.</div>
<div class="callout fun"><b>The summit</b>Taxol (an anticancer drug) was totally synthesised by the Holton and Nicolaou groups in 1994 in dozens of steps. Today AI helps propose retrosynthetic routes, but chemists still have to stand at the bench.</div>`,
    key: ["Retrosynthesis: disconnect bonds from the target back to available starting materials.", "Protecting groups: TBS (–OH), acetal (C=O), Boc/Fmoc (–NH₂) – orthogonal.", "Overall yield = product of step yields; prefer convergent synthesis.", "Atom economy = M(product)/ΣM(reactants)."],
    quiz: [
      { q: "A 5-step linear synthesis has a yield of 80% per step. The overall yield (%) is:", e: "0.8⁵ = 0.328 ⇒ 32.8%." },
      { q: "The atom economy (%) of making aspirin from salicylic acid (138.12) and acetic anhydride (102.09), with aspirin 180.16 as the product:", e: "180.16 / 240.21 ≈ 75.0%." },
      { q: "A suitable protecting group for an aldehyde before using a Grignard reagent elsewhere in the molecule is:", o: ["Acetal", "Boc", "Ester", "Nitro"], e: "Acetals are stable to bases/nucleophiles and removed with dilute acid." },
      { q: "Retrosynthetic disconnection of paracetamol's amide bond gives:", o: ["Phenol + ammonia", "4-aminophenol + an acetylating agent", "Benzene + acetic acid", "Aniline + methanol"], e: "Paracetamol is manufactured by acetylating 4-aminophenol." },
      { q: "Two orthogonal protecting groups can be removed separately without affecting each other.", e: "For example Boc (removed by acid) and Fmoc (removed by base)." }
    ]
  };

  EN.lessons["tonghop-3"] = {
    title: "Heterocyclic compounds",
    lead: "More than half of the FDA-approved small-molecule drugs contain a nitrogen-containing ring. So do DNA, coffee and nicotine.",
    body: `
<h2>1. Definition</h2>
<p>A <b>heterocycle</b> is a ring containing at least one atom other than carbon (usually N, O or S). Many five- and six-membered heterocycles are <b>aromatic</b> by Hückel's rule (4n + 2 π electrons, a planar conjugated ring).</p>
${w("mol3d", { ids: ["pyridine", "pyrrole", "furan", "adenine", "caffeine"] })}
<h2>2. Pyridine and pyrrole – two kinds of nitrogen</h2>
<table><tr><th></th><th>Pyridine C₅H₅N</th><th>Pyrrole C₄H₄NH</th></tr>
<tr><td>N lone pair</td><td>In an sp² orbital in the ring plane, <b>not</b> part of the π system</td><td><b>Part of</b> the aromatic 6-π-electron system</td></tr>
<tr><td>Basicity</td><td>Weak base (pK<sub>a</sub> of the conjugate acid ≈ 5.2)</td><td>Almost none (pK<sub>a</sub> ≈ −3.8)</td></tr>
<tr><td>Electrophilic substitution</td><td>Harder than benzene (N withdraws electrons)</td><td>Easier than benzene (electron-rich ring)</td></tr></table>
<p><b>Furan</b> (O) and <b>thiophene</b> (S) resemble pyrrole: one lone pair of the heteroatom joins the aromatic system. <b>Imidazole</b> has both kinds of N – in the side chain of histidine it both accepts and donates H⁺ at physiological pH, acting as the catalytic “hand” of many enzymes.</p>
<h2>3. Heterocycles in life & medicine</h2>
<ul>
<li><b>Purines</b> (adenine, guanine) and <b>pyrimidines</b> (cytosine, thymine, uracil) – the bases of DNA/RNA.</li>
<li><b>Indole</b>: tryptophan, serotonin, melatonin. <b>Porphyrins</b>: haem in haemoglobin, chlorophyll.</li>
<li>Caffeine is a purine derivative; nicotine contains a pyridine ring; penicillin contains a four-membered β-lactam ring; many antifungal drugs contain imidazole/triazole rings.</li>
</ul>
<div class="callout tip"><b>Counting pyrrole's π electrons</b>The 4 carbons contribute 4 electrons (2 double bonds) + the N lone pair contributes 2 ⇒ 6 = 4(1) + 2 ⇒ aromatic.</div>`,
    key: ["Heterocycles have N, O or S in the ring; many are aromatic (4n + 2).", "Pyridine: N lone pair outside the π system ⇒ basic; pyrrole: lone pair in the π system ⇒ not basic.", "Furan and thiophene are aromatic; imidazole in histidine.", "Purines and pyrimidines are nucleic bases; N-heterocycles are common in drugs."],
    quiz: [
      { q: "The number of π electrons in pyrrole's aromatic system is:", e: "4 from the two C=C bonds + 2 from the N lone pair." },
      { q: "Which is the stronger base?", o: ["Pyrrole", "Pyridine", "Equal", "Furan"], e: "Pyridine's N lone pair is free to accept H⁺; pyrrole's is already part of the aromatic system." },
      { q: "Caffeine is a derivative of the heterocycle:", o: ["Pyridine", "Purine", "Furan", "Indole"], e: "Caffeine = 1,3,7-trimethylxanthine, a purine skeleton." },
      { q: "Furan is an aromatic compound.", e: "A planar ring with 6 π electrons (one pair from O)." },
      { q: "The imidazole ring is found in the amino acid:", o: ["Glycine", "Histidine", "Alanine", "Serine"], e: "Histidine's side chain is imidazole." }
    ]
  };
})();
