/* English translation – Supplement 4: biochemistry; medicinal & food chemistry; environmental chemistry & safety;
 * analytical chemistry; physical chemistry (photochemistry, surfaces & catalysis); materials science */
(function () {
  var EN = window.Chem.EN, w = window.Chem.w;

  /* ===================== hoasinh ===================== */
  EN.lessons["hoasinh-1"] = {
    title: "Nucleic acids: DNA & RNA",
    lead: "Four letters – A, T, G, C – repeated about 3.1 billion times are the instructions for making you.",
    body: `
<h2>1. Nucleotides – the building blocks of nucleic acids</h2>
<p>Each nucleotide has three parts: a <b>nitrogenous base</b> + a <b>five-carbon sugar</b> (deoxyribose in DNA, ribose in RNA) + a <b>phosphate group</b>. Nucleotides are joined by phosphodiester bonds, forming a “sugar–phosphate” backbone.</p>
<table><tr><th>Base</th><th>Type</th><th>Found in</th></tr>
<tr><td>Adenine (A), Guanine (G)</td><td>Purine (2 rings)</td><td>DNA and RNA</td></tr>
<tr><td>Cytosine (C)</td><td>Pyrimidine (1 ring)</td><td>DNA and RNA</td></tr>
<tr><td>Thymine (T)</td><td>Pyrimidine</td><td>DNA only</td></tr>
<tr><td>Uracil (U)</td><td>Pyrimidine</td><td>RNA only</td></tr></table>
${w("mol3d", { ids: ["adenine", "thymine", "guanine", "cytosine", "uracil"] })}
<h2>2. The double helix</h2>
<p>In 1953 Watson and Crick proposed the double-helix model, based on Rosalind Franklin's X-ray diffraction data (“Photo 51”) and <b>Chargaff's rules</b>: %A = %T, %G = %C.</p>
<ul>
<li>The two strands are <b>antiparallel</b> (5'→3' and 3'→5'), with the sugar–phosphate backbone outside and the bases inside.</li>
<li>Complementary base pairing by hydrogen bonds: <b>A=T (2 bonds)</b>, <b>G≡C (3 bonds)</b> ⇒ G–C-rich DNA is more heat-stable.</li>
<li>The stacked bases (π–π interactions) contribute much of the stability.</li>
</ul>
<h2>3. The central dogma</h2>
<div class="eq">DNA —(replication)→ DNA &nbsp;&nbsp; DNA —(transcription)→ mRNA —(translation)→ protein</div>
<p>The genetic code uses <b>triplets</b> (codons): 4³ = 64 codons encode 20 amino acids and stop signals. For example AUG = methionine (the start codon).</p>
<div class="callout fun"><b>Chemistry transforms medicine</b>PCR (Mullis, Nobel 1993) copies DNA billions of times in a few hours; CRISPR–Cas9 (Charpentier & Doudna, Nobel 2020) “cuts and pastes” genes precisely; mRNA vaccines use modified uridine to avoid destruction by the immune system (Kariko & Weissman, Nobel Prize in Medicine 2023).</div>`,
    key: ["Nucleotide = base + sugar (deoxyribose/ribose) + phosphate.", "Purines: A, G; pyrimidines: C, T (DNA), U (RNA).", "Antiparallel double helix; A=T (2 H bonds), G≡C (3).", "Chargaff: %A = %T, %G = %C.", "DNA → mRNA → protein; 64 codons."],
    quiz: [
      { q: "A sample of double-stranded DNA contains 30% adenine. The percentage of guanine is:", e: "%A = %T = 30% ⇒ %G + %C = 40% ⇒ %G = 20%." },
      { q: "The number of hydrogen bonds in a G–C pair is:", e: "G≡C has 3 hydrogen bonds, A=T has 2." },
      { q: "Which base is found in RNA but not in DNA?", o: ["Thymine", "Uracil", "Adenine", "Cytosine"], e: "RNA uses U instead of T." },
      { q: "How many different codons (triplets) can be made from 4 kinds of nucleotide?", e: "4³ = 64." },
      { q: "The two strands of DNA run parallel in the same 5'→3' direction.", e: "They are antiparallel: one strand runs 5'→3', the other 3'→5'." }
    ]
  };

  EN.lessons["hoasinh-2"] = {
    title: "Enzymes & Michaelis–Menten kinetics",
    lead: "Carbonic anhydrase processes about a million CO₂ molecules per second. No artificial catalyst comes close.",
    body: `
<h2>1. Enzymes are biological catalysts</h2>
<ul>
<li>Most are proteins (some are RNA – ribozymes). They speed up reactions by factors of millions to trillions of trillions by <b>lowering the activation energy</b>.</li>
<li>They don't change ΔG or the equilibrium constant – they only help reach equilibrium faster.</li>
<li>The <b>active site</b> has a specific shape and chemical environment ⇒ high specificity. Fischer's “lock and key” model was refined by Koshland's “induced fit” model: the enzyme changes shape as it binds the substrate.</li>
</ul>
<h2>2. Michaelis–Menten kinetics</h2>
<div class="eq">E + S ⇌ ES → E + P &nbsp;&nbsp;&nbsp; v = V<sub>max</sub>[S] / (K<sub>M</sub> + [S])</div>
<ul>
<li>Small [S] ⇒ v is proportional to [S] (first order); large [S] ⇒ the enzyme is saturated, v → V<sub>max</sub> (zero order).</li>
<li><b>K<sub>M</sub></b> = the [S] at which v = V<sub>max</sub>/2. Small K<sub>M</sub> ⇒ high affinity for the substrate.</li>
<li><b>k<sub>cat</sub></b> = V<sub>max</sub>/[E]<sub>total</sub> (the turnover number); k<sub>cat</sub>/K<sub>M</sub> measures catalytic efficiency.</li>
</ul>
${w("michaelis", {}, "Try the different types of inhibitor and switch to the Lineweaver–Burk plot (1/v against 1/[S]).")}
<h2>3. Inhibitors</h2>
<table><tr><th>Type</th><th>Binds to</th><th>V<sub>max</sub></th><th>K<sub>M</sub></th><th>Example</th></tr>
<tr><td>Competitive</td><td>The active site</td><td>Unchanged</td><td>Increases</td><td>Methanol vs ethanol at alcohol dehydrogenase</td></tr>
<tr><td>Non-competitive</td><td>Another site</td><td>Decreases</td><td>Unchanged</td><td>Many heavy-metal ions</td></tr>
<tr><td>Irreversible</td><td>Covalent bond</td><td colspan="2">Enzyme permanently inactivated</td><td>Aspirin (COX), penicillin</td></tr></table>
<h2>4. Effects of temperature & pH</h2>
<p>The rate rises with temperature up to an optimum (~37 °C in humans), then falls quickly as the protein is <b>denatured</b>. Each enzyme has an optimum pH: pepsin in the stomach ~2, trypsin in the small intestine ~8. Many enzymes need <b>cofactors</b> (metal ions such as Zn²⁺, Mg²⁺) or <b>coenzymes</b> (often vitamin derivatives: NAD⁺ from niacin, FAD from riboflavin).</p>`,
    key: ["Enzymes lower Ea without changing K; specific thanks to the active site.", "v = Vmax[S]/(KM + [S]); KM = [S] when v = Vmax/2.", "Competitive inhibition: KM increases; non-competitive: Vmax decreases.", "Optimum temperature and pH; overheating ⇒ denaturation.", "Cofactors (metal ions), coenzymes (from vitamins)."],
    quiz: [
      { q: "An enzyme has Vmax = 100 µM/s and KM = 2.0 mM. The rate (µM/s) at [S] = 6.0 mM is:", e: "v = 100 × 6 / (2 + 6) = 75 µM/s." },
      { q: "When [S] = KM, v equals:", o: ["Vmax", "Vmax/2", "Vmax/4", "0"], e: "v = Vmax·KM/(2KM) = Vmax/2." },
      { q: "A competitive inhibitor causes:", o: ["Vmax to fall, KM unchanged", "The apparent KM to rise, Vmax unchanged", "Both to fall", "No effect"], e: "It can be overcome by raising the substrate concentration ⇒ Vmax stays the same." },
      { q: "Enzymes change the equilibrium constant of a reaction.", e: "Catalysts only speed up the approach to equilibrium." },
      { q: "Methanol poisoning is treated with ethanol (or fomepizole) because:", o: ["Ethanol neutralises methanol", "Ethanol competes for the active site of alcohol dehydrogenase", "Ethanol evaporates the methanol", "Ethanol is an antibiotic"], e: "Methanol is then not converted into toxic formaldehyde/formic acid and is gradually excreted." }
    ]
  };

  EN.lessons["hoasinh-3"] = {
    title: "Metabolism & ATP energy",
    lead: "Every day your body makes and uses an amount of ATP roughly equal to your own body mass.",
    body: `
<h2>1. Catabolism & anabolism</h2>
<p><b>Catabolism</b>: breaking large molecules (glucose, fats) into small ones, releasing energy. <b>Anabolism</b>: building large molecules (proteins, DNA, glycogen), consuming energy. The “energy currency” connecting the two is <b>ATP</b>.</p>
${w("mol3d", { ids: ["atp", "glucose"] })}
<div class="eq">ATP + H₂O → ADP + Pᵢ &nbsp;&nbsp; ΔG°' ≈ −30.5 kJ/mol</div>
<p>The energy comes from reduced repulsion between the negatively charged phosphate groups, plus the better resonance stabilisation and hydration of the products.</p>
<h2>2. Cellular respiration</h2>
<div class="eq">C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O &nbsp;&nbsp; ΔG°' ≈ −2870 kJ/mol</div>
${w("balancer", { eq: "C6H12O6 + O2 -> CO2 + H2O" })}
<table><tr><th>Stage</th><th>Location</th><th>Main products</th></tr>
<tr><td>Glycolysis</td><td>Cytoplasm</td><td>1 glucose → 2 pyruvate + 2 ATP (net) + 2 NADH</td></tr>
<tr><td>Citric acid (Krebs) cycle</td><td>Mitochondrial matrix</td><td>CO₂, NADH, FADH₂, GTP</td></tr>
<tr><td>Electron transport chain & oxidative phosphorylation</td><td>Inner mitochondrial membrane</td><td>Most of the ATP; O₂ accepts electrons to form H₂O</td></tr></table>
<p>In total about <b>30–32 ATP</b> per glucose. The electron transport chain pumps H⁺ across the membrane; the H⁺ flowing back through the enzyme ATP synthase – a spinning “molecular turbine” – makes ATP (Mitchell's chemiosmotic theory, Nobel 1978).</p>
<div class="ex"><b>Estimated efficiency</b> (under standard conditions): 30 × 30.5 / 2870 ≈ 32%. In real cells ΔG for ATP hydrolysis is larger (~−50 kJ/mol), so the actual efficiency is higher – still better than many internal-combustion engines.</div>
<h2>3. Fermentation & photosynthesis</h2>
<ul>
<li>Without O₂: pyruvate → lactate (tired muscles) or → ethanol + CO₂ (yeast making beer and bread). Only 2 ATP per glucose.</li>
<li><b>Photosynthesis</b> is the reverse process: 6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂ (ΔG ≈ +2870 kJ/mol, “paid for” with photon energy). The O₂ we breathe comes from water splitting in photosystem II.</li>
</ul>`,
    key: ["Catabolism releases energy, anabolism consumes it; ATP is the energy currency.", "ATP → ADP + Pᵢ: ΔG°' ≈ −30.5 kJ/mol.", "Glycolysis (2 net ATP, 2 NADH) → Krebs → electron transport chain (~30–32 ATP in total).", "ATP synthase uses the H⁺ flow (Mitchell).", "Fermentation gives only 2 ATP; photosynthesis is the reverse of respiration."],
    quiz: [
      { q: "The net number of ATP obtained from glycolysis of one glucose molecule is:", e: "4 ATP made, 2 ATP used in the early steps ⇒ net 2." },
      { q: "If complete oxidation of 1 glucose makes 32 ATP (each storing 30.5 kJ/mol), the efficiency (%) relative to 2870 kJ/mol is:", e: "32 × 30.5 / 2870 ≈ 34%." },
      { q: "The stage that makes the most ATP in aerobic respiration is:", o: ["Glycolysis", "The Krebs cycle", "Oxidative phosphorylation", "Fermentation"], e: "The electron transport chain + ATP synthase make most of the ATP." },
      { q: "Anabolism is the process of building large molecules, and it consumes energy.", e: "The opposite of catabolism." },
      { q: "The source of the O₂ released in photosynthesis is:", o: ["CO₂", "H₂O", "Glucose", "Air"], e: "Photosystem II splits water: 2H₂O → O₂ + 4H⁺ + 4e⁻ (shown with the ¹⁸O isotope)." }
    ]
  };

  /* ===================== hoaduoc ===================== */
  EN.lessons["hoaduoc-1"] = {
    title: "Medicinal chemistry: how do drugs work?",
    lead: "A 500 mg aspirin tablet contains about 1.7 × 10²¹ molecules – and each molecule has to find exactly the right enzyme to lock up.",
    body: `
<h2>1. Drug targets</h2>
<p>Drugs usually bind to a <b>target protein</b>: an enzyme (inhibition), a receptor (activating it – an <i>agonist</i>, or blocking it – an <i>antagonist</i>), an ion channel or a transporter. Binding relies on hydrogen bonds, ionic interactions, van der Waals forces and hydrophobic effects – like “a key that fits a lock”.</p>
${w("mol3d", { ids: ["aspirin", "paracetamol", "ibuprofen", "penicillin", "caffeine"] })}
<table><tr><th>Drug</th><th>Mechanism</th><th>Notes</th></tr>
<tr><td>Aspirin</td><td>Irreversibly acetylates the COX enzyme ⇒ less prostaglandin</td><td>Synthesised in 1897 (Bayer); low doses prevent blood clots</td></tr>
<tr><td>Ibuprofen</td><td>Reversible COX inhibitor</td><td>Chiral: the (S) form is active; sold as the racemate</td></tr>
<tr><td>Paracetamol</td><td>Pain relief and fever reduction, complex (central) mechanism</td><td>Overdose causes liver necrosis</td></tr>
<tr><td>Penicillin</td><td>Its strained β-lactam ring acylates the enzyme that builds the bacterial cell wall</td><td>Fleming 1928; Nobel 1945</td></tr>
<tr><td>Caffeine</td><td>Adenosine-receptor antagonist</td><td>Structure similar to adenine</td></tr></table>
<h2>2. Drug resistance</h2>
<p>Bacteria evolve <b>β-lactamase</b> enzymes that hydrolyse the β-lactam ring, or alter the target protein. Misusing antibiotics (incomplete doses, using them for viral illnesses) drives the selection of resistant bacteria – one of the greatest global health threats.</p>
<h2>3. Hormones</h2>
<ul>
<li><b>Steroids</b> (a four-ring skeleton from cholesterol): testosterone, estradiol, cortisol – lipid-soluble, they pass through cell membranes.</li>
<li><b>Peptides</b>: insulin (51 amino acids) regulates blood sugar; today it is made by genetically modified bacteria.</li>
<li><b>Amino-acid derivatives</b>: adrenaline, thyroxine (which contains iodine).</li>
</ul>
${w("mol3d", { ids: ["cholesterol"] })}
<h2>4. From molecule to tablet</h2>
<p><b>Lipinski's</b> rule of five (for well-absorbed oral drugs): M ≤ 500 g/mol, logP ≤ 5, ≤ 5 H-bond donors, ≤ 10 H-bond acceptors. A drug must also pass ADME (absorption, distribution, metabolism, excretion) and toxicity testing. Developing a new drug takes 10–15 years on average.</p>
<div class="callout warn"><b>The lesson of thalidomide</b>In the late 1950s thalidomide was given to pregnant women for morning sickness and caused birth defects in more than 10,000 children. One enantiomer causes the malformations, and the two enantiomers interconvert in the body. The disaster led to strict drug-testing rules and to attention to stereochemistry in pharmaceuticals.</div>`,
    key: ["Drugs bind target proteins: enzymes, receptors (agonist/antagonist).", "Aspirin acetylates COX; penicillin uses its β-lactam ring.", "Resistance: β-lactamase, target mutations.", "Steroid hormones (from cholesterol), peptide hormones (insulin).", "Lipinski: M ≤ 500, logP ≤ 5, HBD ≤ 5, HBA ≤ 10."],
    quiz: [
      { q: "The molar mass (g/mol) of aspirin C₉H₈O₄ (C 12.011; H 1.008; O 15.999) is:", e: "9(12.011) + 8(1.008) + 4(15.999) ≈ 180.16." },
      { q: "Which ring is penicillin's “weapon”?", o: ["Benzene", "The four-membered β-lactam", "Pyridine", "Furan"], e: "The highly strained four-membered ring opens easily to acylate the bacterial enzyme." },
      { q: "By Lipinski's rule, the maximum molar mass of a “typical” oral drug is:", e: "M ≤ 500 g/mol." },
      { q: "The two enantiomers of a chiral drug always have the same biological effect.", e: "Receptors and enzymes are chiral ⇒ the two enantiomers may act very differently (thalidomide)." },
      { q: "Which hormone is a steroid?", o: ["Insulin", "Adrenaline", "Testosterone", "Thyroxine"], e: "Testosterone has the four-ring steroid skeleton, made from cholesterol." }
    ]
  };

  EN.lessons["hoaduoc-2"] = {
    title: "Food chemistry",
    lead: "The aroma of toast, the browning of seared meat, the umami of a good stock – all of them are chemical reactions.",
    body: `
<h2>1. Energy from food</h2>
<table><tr><th>Nutrient</th><th>kJ/g</th><th>kcal/g</th></tr>
<tr><td>Carbohydrate</td><td>17</td><td>4</td></tr><tr><td>Protein</td><td>17</td><td>4</td></tr>
<tr><td>Fat</td><td>37</td><td>9</td></tr><tr><td>Ethanol</td><td>29</td><td>7</td></tr></table>
<p>Fats are richer in energy because their carbon is more reduced (many C–H bonds, little O). These values are measured with a bomb calorimeter and then corrected for the indigestible part.</p>
<h2>2. Vitamins</h2>
<ul>
<li><b>Water-soluble</b>: the B group and C – not stored for long, so they need regular intake.</li>
<li><b>Fat-soluble</b>: A, D, E, K – stored in fatty tissue; excess can be toxic.</li>
<li>Vitamin C (ascorbic acid) is an antioxidant that humans can't make for themselves. Vitamin C deficiency caused scurvy among 18th-century sailors.</li>
</ul>
${w("mol3d", { ids: ["vitaminc", "glucose"] })}
<h2>3. Reactions in cooking</h2>
<ul>
<li><b>The Maillard reaction</b> (Louis-Camille Maillard, 1912): reducing sugars + amino acids at high temperature (~140–165 °C) ⇒ hundreds of compounds that create brown colours and aromas (bread crust, roasted coffee, grilled meat). The downside: asparagine + sugars can form acrylamide in burnt chips.</li>
<li><b>Caramelisation</b>: sugar heated on its own (~160 °C for sucrose) decomposes and polymerises.</li>
<li><b>Protein denaturation</b>: egg white sets, meat firms up when cooked.</li>
<li><b>Rancidity of fats</b>: unsaturated fats are oxidised by O₂ via a free-radical mechanism ⇒ unpleasant smells.</li>
</ul>
<h2>4. Food preservation – each method is a chemical principle</h2>
<table><tr><th>Method</th><th>Principle</th></tr>
<tr><td>Chilling, freezing</td><td>Slows reactions and microbial growth (kinetics)</td></tr>
<tr><td>Salting, sugaring</td><td>High osmotic pressure draws water out of bacteria</td></tr>
<tr><td>Pickling, vinegar</td><td>Low pH inhibits bacteria</td></tr>
<tr><td>Drying</td><td>Lowers water activity</td></tr>
<tr><td>Preservatives: sodium benzoate (E211), sorbate (E202), nitrite (E250), sulfite</td><td>Inhibit microbes; nitrite keeps cured meats red and prevents botulism-causing bacteria</td></tr>
<tr><td>Antioxidants: vitamin C (E300), vitamin E, BHT (E321)</td><td>Trap free radicals, prevent rancidity</td></tr></table>
<p>Europe's <b>E-number</b> system codes additives that have been assessed as safe. MSG (monosodium glutamate, E621) gives the <b>umami</b> taste – the fifth basic taste, discovered by Ikeda Kikunae in 1908.</p>`,
    key: ["Carbohydrate/protein 17 kJ/g; fat 37 kJ/g; ethanol 29 kJ/g.", "Water-soluble (B, C) and fat-soluble (A, D, E, K) vitamins.", "Maillard: reducing sugar + amino acid → browning, aroma.", "Preservation relies on kinetics, osmosis, pH, water activity, antioxidants."],
    quiz: [
      { q: "A cereal bar has 10 g of fat, 15 g of carbohydrate and 5 g of protein. Its estimated energy (kJ) is:", e: "10 × 37 + 15 × 17 + 5 × 17 = 370 + 255 + 85 = 710 kJ." },
      { q: "Which group of vitamins is fat-soluble?", o: ["B and C", "A, D, E, K", "C only", "B, C, D"], e: "A, D, E and K dissolve in lipids and are stored in fatty tissue." },
      { q: "The Maillard reaction takes place between:", o: ["Fat and water", "Reducing sugars and amino acids", "Salt and acid", "Vitamin C and O₂"], e: "The sugar's carbonyl group reacts with the amine group." },
      { q: "Salting preserves fish mainly because osmotic pressure draws water out of bacterial cells.", e: "The hypertonic environment dehydrates the bacteria." },
      { q: "A refrigerator slows food spoilage because it:", o: ["Kills all bacteria", "Slows chemical and biological reaction rates", "Raises the pH", "Removes oxygen"], e: "By Arrhenius, lowering the temperature sharply reduces rate constants." }
    ]
  };

  /* ===================== moitruong ===================== */
  EN.lessons["moitruong-1"] = {
    title: "The atmosphere: ozone, greenhouse gases & the carbon cycle",
    lead: "In 1985 scientists discovered a “hole” in the ozone layer over Antarctica. In 1987 the whole world signed a treaty to mend it – and it is healing.",
    body: `
<h2>1. The ozone layer and CFCs</h2>
<p>In the stratosphere, O₃ is continuously formed and destroyed (the Chapman cycle), absorbing harmful UV light. <b>CFCs</b> (such as CF₂Cl₂ – freon-12) are very stable in the lower atmosphere, drift up to the stratosphere and are split by UV:</p>
<div class="eq left">CF₂Cl₂ + UV → CF₂Cl• + Cl•<br>Cl• + O₃ → ClO• + O₂<br>ClO• + O → Cl• + O₂ &nbsp;&nbsp; (Cl• is regenerated!)</div>
<p>Cl• is a <b>catalyst</b>: a single atom can destroy tens of thousands of O₃ molecules. Molina, Rowland and Crutzen received the 1995 Nobel Prize in Chemistry for this discovery. <b>The Montreal Protocol (1987)</b> phased out CFCs; the ozone layer over Antarctica is forecast to return to 1980 levels around 2066.</p>
${w("mol3d", { ids: ["cfc12", "o3", "co2", "ch4"] })}
<h2>2. The greenhouse effect</h2>
<p>The Sun sends down visible light; the Earth radiates infrared (IR) back out. Molecules whose vibrations <b>change the dipole moment</b> absorb IR: CO₂, H₂O, CH₄, N₂O, CFCs. N₂ and O₂ (two identical atoms) do <b>not</b> absorb IR.</p>
<table><tr><th>Gas</th><th>Global warming potential GWP (100 years)</th><th>Main sources</th></tr>
<tr><td>CO₂</td><td>1 (reference)</td><td>Burning fossil fuels, deforestation, cement</td></tr>
<tr><td>CH₄</td><td>≈ 28</td><td>Livestock, rice paddies, gas leaks, landfills</td></tr>
<tr><td>N₂O</td><td>≈ 270</td><td>Nitrogen fertilisers</td></tr></table>
<p>The CO₂ concentration has risen from ~280 ppm (pre-industrial) to more than 420 ppm today – the highest in at least 800,000 years (from ice cores).</p>
<h2>3. The carbon cycle & ocean acidification</h2>
<p>Carbon moves between the atmosphere (CO₂), the biosphere (photosynthesis/respiration), the oceans (dissolved CO₂, HCO₃⁻, CO₃²⁻) and the lithosphere (limestone, fossil fuels). The oceans absorb about ¼ of the CO₂ emitted by humans:</p>
<div class="eq">CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻; &nbsp; H⁺ + CO₃²⁻ → HCO₃⁻</div>
<p>Surface-ocean pH has fallen from ~8.2 to ~8.1 (i.e. [H⁺] has risen by about 25–30%), and CO₃²⁻ has decreased ⇒ corals and shellfish find it harder to build CaCO₃ shells.</p>
<h2>4. Acid rain & smog</h2>
<p>Natural rainwater has pH ≈ 5.6 (because of CO₂). Acid rain (pH &lt; 5.6) is caused by SO₂ and NOₓ from coal power stations and vehicles: 2SO₂ + O₂ → 2SO₃; SO₃ + H₂O → H₂SO₄. Solutions: flue-gas desulfurisation with limestone, and catalytic converters for cars.</p>`,
    key: ["Cl• from CFCs destroys O₃ in a catalytic cycle; Montreal Protocol 1987.", "Greenhouse gases absorb IR when vibrations change the dipole moment; N₂ and O₂ don't absorb.", "CO₂: 280 → >420 ppm; CH₄ GWP ~28; N₂O ~270.", "Oceans absorb CO₂ ⇒ lower pH, harder to form CaCO₃.", "Acid rain pH < 5.6 from SO₂ and NOₓ."],
    quiz: [
      { q: "If ocean pH falls by 0.10 units, [H⁺] rises by about what percentage?", e: "10^0.10 ≈ 1.26 ⇒ an increase of ~26%." },
      { q: "Which gas is NOT a greenhouse gas?", o: ["CO₂", "CH₄", "N₂", "H₂O"], e: "N₂ has no dipole moment and its vibration creates none ⇒ it doesn't absorb IR." },
      { q: "In the ozone-destruction cycle, the Cl atom acts as:", o: ["A reactant that is used up", "A catalyst that is regenerated", "The final product", "An inhibitor"], e: "Cl• is regenerated after each cycle ⇒ one atom destroys a great many O₃ molecules." },
      { q: "Unpolluted rainwater has a pH of exactly 7.", e: "Dissolved CO₂ gives natural rainwater a pH ≈ 5.6." },
      { q: "The international treaty that phased out ozone-depleting substances is the:", o: ["Kyoto Protocol", "Montreal Protocol", "Paris Agreement", "Basel Convention"], e: "Montreal (1987) – considered the most successful environmental treaty." }
    ]
  };

  EN.lessons["moitruong-2"] = {
    title: "Water: hardness & water treatment",
    lead: "Only about 2.5% of the Earth's water is fresh, and most of that is locked in ice. Turning river water into drinking water is a chain of chemical reactions.",
    body: `
<h2>1. Hard water</h2>
<p>Water rich in Ca²⁺ and Mg²⁺: it leaves scale in kettles and makes soap lather poorly (forming precipitates of calcium salts of fatty acids).</p>
<ul>
<li><b>Temporary hardness</b> (Ca(HCO₃)₂, Mg(HCO₃)₂): removed by boiling: Ca(HCO₃)₂ → CaCO₃↓ + CO₂ + H₂O – the white scale in a kettle.</li>
<li><b>Permanent hardness</b> (CaSO₄, MgCl₂): not removed by boiling; use Na₂CO₃ (Ca²⁺ + CO₃²⁻ → CaCO₃↓) or an <b>ion-exchange resin</b> (swapping Ca²⁺ for Na⁺).</li>
</ul>
${w("balancer", { eq: "Ca(HCO3)2 -> CaCO3 + CO2 + H2O" })}
<h2>2. The water-treatment plant</h2>
<ol>
<li><b>Screening</b> – removes large objects.</li>
<li><b>Coagulation – flocculation</b>: alum Al₂(SO₄)₃ or PAC is added; Al³⁺ hydrolyses to fluffy Al(OH)₃ flocs that neutralise the colloids' charges and sweep up the dirt.</li>
<li><b>Sedimentation</b> and <b>filtration</b> through sand; activated carbon adsorbs odours and organic matter.</li>
<li><b>Disinfection</b>: Cl₂ + H₂O ⇌ HCl + HOCl. HOCl (hypochlorous acid) kills bacteria; a residual amount of chlorine is kept to protect the pipes. Ozone or UV light can be used instead.</li>
</ol>
<h2>3. Wastewater & pollution</h2>
<ul>
<li><b>BOD</b> (biochemical oxygen demand) and <b>COD</b> (chemical oxygen demand) measure organic matter – the higher, the dirtier the water.</li>
<li>Primary treatment (settling), secondary (microbes break down organic matter – activated sludge), tertiary (removing N and P to prevent eutrophication).</li>
<li><b>Heavy metals</b>: mercury (the Minamata disaster in Japan – methylmercury accumulating through the food chain), lead, and arsenic in groundwater. The WHO guideline limits for arsenic and lead are both 10 µg/L.</li>
</ul>
<h2>4. Desalination</h2>
<p><b>Reverse osmosis</b>: forcing seawater through a semipermeable membrane at a pressure above its osmotic pressure (~27 bar for seawater) – currently the most common desalination technology. Distillation uses more energy.</p>`,
    key: ["Hard water: Ca²⁺, Mg²⁺; temporary (HCO₃⁻) removed by boiling; permanent with Na₂CO₃ or ion exchange.", "Water treatment: coagulation (alum) → sedimentation → filtration → disinfection (HOCl).", "BOD/COD measure organic pollution.", "WHO: As, Pb ≤ 10 µg/L.", "Desalination by reverse osmosis."],
    quiz: [
      { q: "Temporarily hard water can be softened by:", o: ["Boiling", "Adding NaCl", "Cooling", "Filtering through paper"], e: "Ca(HCO₃)₂ → CaCO₃↓ + CO₂ + H₂O on heating." },
      { q: "The main disinfecting agent when chlorine is added to water is:", o: ["Cl⁻", "HOCl", "HCl", "Cl₂O₇"], e: "Hypochlorous acid HOCl is uncharged and easily penetrates bacterial membranes." },
      { q: "A water sample contains 120 mg of CaCO₃ (equivalent) in 1.0 L. Its hardness in ppm is:", e: "For dilute water: 1 mg/L ≈ 1 ppm." },
      { q: "Alum clarifies water because Al³⁺ hydrolyses to fluffy Al(OH)₃ flocs that drag the sediment down.", e: "The highly charged Al³⁺ also coagulates negatively charged colloids effectively." },
      { q: "The WHO guideline limit for arsenic in drinking water is:", o: ["1 mg/L", "10 µg/L", "100 µg/L", "10 mg/L"], e: "10 µg/L = 0.01 mg/L." }
    ]
  };

  EN.lessons["moitruong-3"] = {
    title: "Chemical safety, fire & explosions",
    lead: "“All things are poison; only the dose makes a thing not a poison” – Paracelsus, 16th century.",
    body: `
<h2>1. The fire triangle</h2>
<p>A fire needs all three elements: <b>fuel</b>, an <b>oxidiser</b> (usually O₂) and <b>heat</b> (an ignition source) – plus the free-radical chain reaction (the “fire tetrahedron”). Putting out a fire = removing one element: cooling (water), smothering O₂ (CO₂, foam, a blanket), cutting off the fuel, or trapping the radicals (dry powder).</p>
<ul>
<li><b>Flash point</b>: the lowest temperature at which a liquid's vapour can ignite. Petrol ≈ −43 °C ⇒ always dangerous; diesel &gt; 52 °C.</li>
<li><b>Explosive limits</b>: CH₄ only burns explosively at 5–15% by volume in air; mixtures that are too lean or too rich don't explode.</li>
<li><b>Dust explosions</b>: flour, coal dust and aluminium powder have huge surface areas ⇒ they burn almost instantly when suspended in air.</li>
</ul>
<div class="callout warn"><b>Never use water</b>on fat or oil fires (the water flashes to steam and throws burning oil around), electrical fires (electrocution) or alkali-metal and Mg fires (they react to form H₂). Use a fire blanket, CO₂, dry powder or sand.</div>
<h2>2. Explosives</h2>
<p>An explosion is an extremely fast redox reaction that produces an enormous volume of gas in an instant. The molecules often contain both the reducing agent (C, H) and the oxidising agent (–NO₂, –ONO₂ groups):</p>
<div class="eq">4C₃H₅N₃O₉(l) → 12CO₂ + 10H₂O + 6N₂ + O₂ &nbsp;&nbsp; (nitroglycerin)</div>
${w("balancer", { eq: "C3H5N3O9 -> CO2 + H2O + N2 + O2" })}
<p>Alfred Nobel tamed nitroglycerin as dynamite (1867) and used his fortune to found the Nobel Prizes. Improperly stored ammonium nitrate (a fertiliser) caused the 2020 Beirut port explosion (about 2750 tonnes).</p>
<h2>3. Toxicology & working safely</h2>
<ul>
<li><b>LD₅₀</b>: the dose that kills 50% of test animals (mg/kg) – the smaller, the more toxic.</li>
<li>The <b>safety data sheet (SDS)</b> has 16 sections: hazard identification, first aid, fire-fighting, storage, disposal…</li>
<li><b>Never mix cleaning products</b>: bleach (NaClO) + ammonia ⇒ toxic chloramines; bleach + acid (toilet cleaner) ⇒ Cl₂ gas.</li>
<li>Store oxidisers away from flammables and acids away from bases, and label everything clearly with GHS pictograms.</li>
</ul>`,
    key: ["Fire triangle: fuel + oxidiser + heat; extinguishing = removing one element.", "Flash point, explosive limits (CH₄ 5–15%), dust explosions.", "Never use water on oil, electrical or alkali-metal fires.", "Explosives: extremely fast redox reactions that produce lots of gas.", "LD₅₀, 16-section SDS; never mix bleach with ammonia or acid."],
    quiz: [
      { q: "Methane can explode when its concentration in air is in the range:", o: ["0.1–1%", "5–15%", "30–50%", "Any concentration"], e: "Below 5% it is too lean; above 15% there isn't enough O₂." },
      { q: "How many sections does a GHS safety data sheet (SDS) have?", e: "16 standardised sections." },
      { q: "Mixing bleach with an acidic cleaner releases:", o: ["O₂", "Cl₂", "H₂", "CO₂"], e: "ClO⁻ + Cl⁻ + 2H⁺ → Cl₂ + H₂O." },
      { q: "Using water to put out a burning pan of oil is the right thing to do.", e: "The water flashes to steam and throws the burning oil out. Cover it with a lid or a fire blanket." },
      { q: "Compared with a substance of LD₅₀ = 5000 mg/kg, one with LD₅₀ = 5 mg/kg is:", o: ["Less toxic", "More toxic", "Equally toxic", "Not comparable"], e: "A dose 1000 times smaller is lethal ⇒ far more toxic." }
    ]
  };

  /* ===================== phantich ===================== */
  EN.lessons["phantich-1"] = {
    title: "Redox titration, EDTA & gravimetric analysis",
    lead: "A burette, a few drops of indicator and a ratio calculation – still the standard way to measure the iron in a supplement or the hardness of water.",
    body: `
<h2>1. The general principle</h2>
<p>A standard solution (of accurately known concentration) is reacted exactly with the substance being determined. At the <b>equivalence point</b>, the moles of standard and analyte are in the exact ratio of the equation; the <b>end point</b> is when the indicator changes colour (the closer to the equivalence point the better). Standard solutions are standardised against a <b>primary standard</b> (pure, stable, high M): KHP (potassium hydrogen phthalate), Na₂CO₃, K₂Cr₂O₇.</p>
<h2>2. Types of titration</h2>
<table><tr><th>Type</th><th>Reaction</th><th>Indicator</th></tr>
<tr><td>Permanganate</td><td>MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O</td><td>Self-indicating: one excess drop turns the solution pale pink</td></tr>
<tr><td>Iodine – thiosulfate</td><td>I₂ + 2S₂O₃²⁻ → 2I⁻ + S₄O₆²⁻</td><td>Starch (blue-black → colourless)</td></tr>
<tr><td>Complexometric (EDTA)</td><td>M²⁺ + EDTA⁴⁻ → [M(EDTA)]²⁻ (always 1 : 1)</td><td>Eriochrome Black T (wine red → blue), pH 10 buffer</td></tr>
<tr><td>Precipitation (Mohr)</td><td>Ag⁺ + Cl⁻ → AgCl↓</td><td>CrO₄²⁻: brick-red Ag₂CrO₄ precipitate when Ag⁺ is in excess</td></tr></table>
${w("balancer", { eq: "KMnO4 + FeSO4 + H2SO4 -> K2SO4 + MnSO4 + Fe2(SO4)3 + H2O" })}
<div class="ex"><b>Example:</b> Titrating the Fe²⁺ in one tablet needs 20.00 mL of 0.0200 M KMnO₄.<br>n(MnO₄⁻) = 4.00 × 10⁻⁴ mol ⇒ n(Fe²⁺) = 5 × 4.00 × 10⁻⁴ = 2.00 × 10⁻³ mol ⇒ m(Fe) = 0.112 g.</div>
<h2>3. Gravimetric analysis</h2>
<p>The analyte is converted into a precipitate of definite composition that is sparingly soluble and easy to filter ⇒ filter, wash, dry/ignite, weigh. Examples: sulfate → BaSO₄; chloride → AgCl; Ni²⁺ → its (red) complex with dimethylglyoxime. It is an “absolute” method – no calibration curve needed – once used to determine the accurate atomic masses of many elements (T. W. Richards, Nobel 1914).</p>
<div class="ex"><b>Example:</b> Precipitating the sulfate in a sample gives 0.2335 g of BaSO₄ (M = 233.39) ⇒ n = 1.000 × 10⁻³ mol ⇒ m(SO₄²⁻) = 0.0961 g.</div>`,
    key: ["Equivalence point ≠ end point; standardise against a primary standard (KHP, Na₂CO₃).", "KMnO₄ is self-indicating: MnO₄⁻ : Fe²⁺ = 1 : 5.", "Iodine – thiosulfate with starch; EDTA forms 1 : 1 complexes.", "Mohr: Ag⁺ with CrO₄²⁻ indicator.", "Gravimetry: precipitate → filter → dry → weigh."],
    quiz: [
      { q: "20.00 mL of 0.0200 M KMnO₄ reacts exactly with Fe²⁺. The mass of Fe (g) is (Fe = 55.85):", e: "n(Fe²⁺) = 5 × 0.02000 × 0.0200 = 2.00 × 10⁻³ mol ⇒ 0.112 g." },
      { q: "The mole ratio of EDTA to metal ion in the complex is:", o: ["1 : 1", "1 : 2", "2 : 1", "Depends on the metal"], e: "EDTA is a hexadentate ligand that wraps around a single metal ion." },
      { q: "The indicator used in iodine – thiosulfate titrations is:", o: ["Phenolphthalein", "Starch", "Methyl orange", "Litmus"], e: "Starch forms a blue-black complex with I₂." },
      { q: "0.4669 g of BaSO₄ (M = 233.39) is obtained. The amount of sulfate in mmol is:", e: "0.4669 / 233.39 = 2.000 × 10⁻³ mol." },
      { q: "No indicator needs to be added in titrations with KMnO₄.", e: "MnO₄⁻ is purple and Mn²⁺ is almost colourless ⇒ the first excess drop turns the solution pink." }
    ]
  };

  EN.lessons["phantich-2"] = {
    title: "Chromatography: TLC, column, GC & HPLC",
    lead: "In 1903 the botanist Mikhail Tsvet separated leaf extract into coloured bands on a column of chalk – and named the technique “colour writing”.",
    body: `
<h2>1. The principle</h2>
<p>A mixture is carried by a <b>mobile phase</b> (liquid or gas) through a <b>stationary phase</b> (a solid, or a liquid coated on a support). Substances that interact strongly with the stationary phase move slowly, those that prefer the mobile phase move fast ⇒ the substances separate into distinct zones.</p>
<h2>2. Thin-layer chromatography (TLC)</h2>
<div class="eq">R<sub>f</sub> = distance moved by the substance / distance moved by the solvent &nbsp;&nbsp; (0 ≤ R<sub>f</sub> ≤ 1)</div>
<p>The silica stationary phase is polar ⇒ <b>less polar</b> substances have <b>larger</b> R<sub>f</sub>. Making the solvent more polar ⇒ every spot travels further. TLC is fast and cheap – used to follow reactions, check purity and compare with standards.</p>
${w("chroma", { mix: "leaf" }, "Run the chromatogram and change the polarity of the mobile phase; try the “Painkiller” set to identify the components by comparing R<sub>f</sub> values.")}
<h2>3. Column chromatography</h2>
<p>The same principle on a larger scale: silica is packed into a column, solvent is run through it and fractions are collected one by one ⇒ purifying synthetic products.</p>
<h2>4. Gas chromatography (GC)</h2>
<ul>
<li>The mobile phase is an inert gas (He, N₂, H₂); the stationary phase is a liquid film coating a capillary column tens of metres long, kept in an oven.</li>
<li>Only for <b>volatile</b>, heat-stable substances. Each substance leaves the column at a characteristic <b>retention time</b>; a flame-ionisation detector (FID) or mass spectrometer (GC–MS) records it.</li>
<li>Uses: analysing essential oils, petrol, blood alcohol, banned substances in sport, forensics.</li>
</ul>
<h2>5. High-performance liquid chromatography (HPLC)</h2>
<ul>
<li>A high-pressure pump forces the solvent through a column of very fine particles ⇒ fast, high-resolution separations, for non-volatile substances (drugs, proteins, vitamins).</li>
<li>The most common mode is <b>reversed phase</b>: a hydrophobic stationary phase (C18) and a water – methanol/acetonitrile mobile phase ⇒ <b>polar substances elute first</b> (the opposite of silica).</li>
</ul>
<div class="callout fun"><b>Nobel 1952</b>Martin and Synge received the Nobel Prize in Chemistry for partition chromatography – the foundation of modern GC and HPLC, indispensable tools in every pharmaceutical, food and environmental testing laboratory.</div>`,
    key: ["Separation is based on partitioning between stationary and mobile phases.", "Rf = substance distance / solvent distance; on silica: less polar ⇒ larger Rf.", "GC: volatile substances, retention time, FID/MS.", "Reversed-phase HPLC (C18): polar substances elute first."],
    quiz: [
      { q: "A spot travels 3.0 cm while the solvent front travels 7.5 cm. Rf equals:", e: "3.0 / 7.5 = 0.40." },
      { q: "On a silica plate, which substance has the largest Rf?", o: ["A carboxylic acid", "An alcohol", "A hydrocarbon", "An amino acid"], e: "The hydrocarbon is the least polar and sticks to silica least." },
      { q: "In reversed-phase HPLC (C18), which substance leaves the column first?", o: ["The least polar", "The most polar", "The heaviest", "All at once"], e: "The hydrophobic stationary phase holds less polar substances longer." },
      { q: "Gas chromatography can be used for any substance, including proteins.", e: "GC is only for volatile, heat-stable substances; proteins need HPLC or electrophoresis." }
    ]
  };

  EN.lessons["phantich-3"] = {
    title: "Data handling & instrumental analysis",
    lead: "An analytical result without its uncertainty is just a number. With it, it becomes a measurement.",
    body: `
<h2>1. Basic statistics</h2>
<div class="eq left">Mean: x̄ = Σxᵢ / n<br>Standard deviation: s = √[Σ(xᵢ − x̄)² / (n − 1)]<br>Relative standard deviation: RSD = s / x̄ × 100%<br>Confidence interval: μ = x̄ ± t·s/√n</div>
<div class="ex"><b>Example:</b> 5 measurements: 10.1; 10.3; 10.2; 10.4; 10.0 mg ⇒ x̄ = 10.2 mg; s = √(0.10/4) ≈ 0.16 mg; RSD ≈ 1.6%.</div>
<p><b>Random</b> errors shrink with repeated measurements; <b>systematic</b> errors don't – they must be found using certified reference materials or an independent method.</p>
<h2>2. Calibration curves</h2>
<p>Measure the signal (absorbance, peak area…) of a series of standard solutions ⇒ linear regression y = mx + b ⇒ interpolate the sample concentration: x = (y − b)/m.</p>
<ul>
<li><b>Limit of detection</b> LOD ≈ 3·s<sub>blank</sub>/m; <b>limit of quantification</b> LOQ ≈ 10·s<sub>blank</sub>/m.</li>
<li>For complex sample matrices: <b>standard addition</b> or an <b>internal standard</b>.</li>
</ul>
<h2>3. Instrumental methods</h2>
<table><tr><th>Method</th><th>Principle</th><th>Uses</th></tr>
<tr><td>UV-Vis</td><td>Beer–Lambert law: A = ε·b·c</td><td>Concentrations of coloured substances, proteins, DNA</td></tr>
<tr><td>Atomic absorption spectroscopy (AAS)</td><td>Free atoms absorb characteristic lines</td><td>Heavy metals in water and food</td></tr>
<tr><td>ICP-OES / ICP-MS</td><td>A ~8000 K plasma atomises and ionises</td><td>Many elements at once, down to ppt levels</td></tr>
<tr><td>Potentiometry (ion-selective electrodes)</td><td>The Nernst equation</td><td>pH, F⁻, Na⁺</td></tr>
<tr><td>Mass spectrometry (MS)</td><td>Separates ions by m/z</td><td>Identification, trace quantification</td></tr></table>
<div class="ex"><b>Example:</b> Calibration curve A = 0.0500·c + 0.002 (c in mg/L). A sample with A = 0.302 ⇒ c = (0.302 − 0.002)/0.0500 = 6.00 mg/L.</div>`,
    key: ["x̄, s (divide by n − 1), RSD, confidence interval x̄ ± ts/√n.", "Random errors shrink with repetition; systematic errors don't.", "Calibration y = mx + b; LOD ≈ 3s/m, LOQ ≈ 10s/m.", "Beer–Lambert A = εbc; AAS and ICP for metals; MS for identification."],
    quiz: [
      { q: "The standard deviation s of 10.1; 10.3; 10.2; 10.4; 10.0 is:", e: "x̄ = 10.2; Σ(xᵢ − x̄)² = 0.10; s = √(0.10/4) ≈ 0.158." },
      { q: "Calibration curve A = 0.0500c + 0.002. A sample has A = 0.302. Its concentration (mg/L) is:", e: "c = 0.300/0.0500 = 6.00 mg/L." },
      { q: "A solution has ε = 1.5 × 10⁴ L/(mol·cm), a 1.00 cm cuvette and A = 0.45. Its concentration (mol/L) is:", e: "c = A/(εb) = 0.45/1.5 × 10⁴ = 3.0 × 10⁻⁵ M." },
      { q: "Repeating a measurement many times eliminates systematic error.", e: "It only reduces random error; systematic error repeats identically every time." },
      { q: "The best method for determining many trace metals in water simultaneously at ppt levels is:", o: ["EDTA titration", "ICP-MS", "TLC", "pH measurement"], e: "ICP-MS is extremely sensitive and multi-element." }
    ]
  };

  /* ===================== hoali ===================== */
  EN.lessons["hoali-1"] = {
    title: "Photochemistry",
    lead: "You can see these words thanks to a photochemical reaction in your retina that takes only about 200 femtoseconds.",
    body: `
<h2>1. The basic laws</h2>
<ul>
<li><b>Grotthuss–Draper</b>: only light that is <b>absorbed</b> can cause chemical change.</li>
<li><b>Stark–Einstein</b>: each absorbed photon excites one molecule (in the primary step).</li>
</ul>
<div class="eq">E(1 mol of photons) = N<sub>A</sub>·h·c / λ ≈ 119,600 / λ(nm) &nbsp; kJ/mol</div>
<p>500 nm photons carry ~239 kJ/mol – the same order of magnitude as chemical bond energies (Cl–Cl 242 kJ/mol). That's why violet and UV light can break bonds.</p>
<div class="eq">Quantum yield Φ = (molecules reacting) / (photons absorbed)</div>
<p>Φ &gt; 1 means a <b>chain reaction</b>: an illuminated H₂ + Cl₂ mixture can reach Φ ~ 10⁶ and explode.</p>
<h2>2. The Jablonski diagram – the fate of an excited molecule</h2>
<table><tr><th>Process</th><th>Transition</th><th>Timescale</th></tr>
<tr><td>Absorption</td><td>S₀ → S₁, S₂</td><td>~10⁻¹⁵ s</td></tr>
<tr><td>Internal conversion (heat released)</td><td>S₂ → S₁</td><td>~10⁻¹² s</td></tr>
<tr><td><b>Fluorescence</b></td><td>S₁ → S₀ + photon</td><td>~10⁻⁹ s (ns)</td></tr>
<tr><td>Intersystem crossing (spin flip)</td><td>S₁ → T₁</td><td>ns–µs</td></tr>
<tr><td><b>Phosphorescence</b></td><td>T₁ → S₀ + photon (spin-“forbidden”)</td><td>ms to hours</td></tr></table>
<p>The emitted photon always has less energy than the absorbed one (the Stokes shift) ⇒ fluorescent substances absorb UV and emit blue light (optical brighteners in laundry, highlighter pens). “Glow-in-the-dark” toys use phosphorescence.</p>
<h2>3. Photochemistry in nature & technology</h2>
<ul>
<li><b>Vision</b>: 11-<i>cis</i>-retinal absorbs a photon and isomerises to all-<i>trans</i> ⇒ the protein rhodopsin changes shape ⇒ a nerve signal.</li>
<li><b>Photosynthesis</b>: chlorophyll absorbs red and blue light (which is why leaves are green).</li>
<li><b>Photocatalysis</b>: TiO₂ under UV creates electron–hole pairs that break down dirt (self-cleaning glass) and split water.</li>
<li><b>Sunscreens</b> absorb UV and release the energy as heat; <b>photolithography</b> makes microchips; the fluorescent protein GFP (Nobel 2008) “lights up” living cells.</li>
</ul>`,
    key: ["Only absorbed light causes reactions; 1 photon – 1 molecule (primary step).", "E(mol of photons) ≈ 119,600/λ(nm) kJ/mol.", "Φ > 1 ⇒ chain reaction.", "Jablonski: fluorescence (S₁→S₀, ns), phosphorescence (T₁→S₀, slow).", "Vision: retinal cis → trans; TiO₂ photocatalysis."],
    quiz: [
      { q: "The energy (kJ) of 1 mol of photons with λ = 500 nm is:", e: "E = 6.022 × 10²³ × 6.626 × 10⁻³⁴ × 2.998 × 10⁸ / 500 × 10⁻⁹ ≈ 2.39 × 10⁵ J." },
      { q: "The longest wavelength (nm) that can dissociate Cl₂ (bond energy 242 kJ/mol) is about:", e: "λ = 119,600 / 242 ≈ 494 nm." },
      { q: "Phosphorescence lasts longer than fluorescence because:", o: ["The molecules are heavier", "The T₁ → S₀ transition requires a spin flip (it is “forbidden”)", "The photons are slower", "Of the temperature"], e: "Transitions between states of different spin multiplicity have a very low probability." },
      { q: "A quantum yield greater than 1 shows that a chain reaction is occurring.", e: "One photon initiates, then the propagation steps keep themselves going." },
      { q: "Which molecule in the eye changes configuration when it absorbs light?", o: ["Haemoglobin", "Retinal", "Glucose", "Cholesterol"], e: "11-cis-retinal → all-trans-retinal." }
    ]
  };

  EN.lessons["hoali-2"] = {
    title: "Surfaces, adsorption & heterogeneous catalysis",
    lead: "About 90% of industrial chemical processes use catalysts – and most of the reactions happen on the first few atomic layers of a solid surface.",
    body: `
<h2>1. Adsorption</h2>
<table><tr><th></th><th>Physisorption</th><th>Chemisorption</th></tr>
<tr><td>Forces</td><td>van der Waals</td><td>Chemical bonds</td></tr>
<tr><td>Heat of adsorption</td><td>Small (~20–40 kJ/mol)</td><td>Large (~80–400 kJ/mol)</td></tr>
<tr><td>Layers</td><td>Multilayer</td><td>Monolayer</td></tr>
<tr><td>Reversibility</td><td>Easy</td><td>Difficult; may break bonds in the adsorbed molecule</td></tr></table>
<div class="eq">Langmuir isotherm: θ = K·P / (1 + K·P)</div>
<p>θ is the fraction of the surface covered. Small P ⇒ θ ≈ KP; large P ⇒ θ → 1 (a saturated monolayer). The <b>BET</b> method (N₂ adsorption at 77 K) measures specific surface area: activated carbon has about 500–1500 m²/g – a spoonful of it has the area of a football pitch.</p>
<h2>2. How does heterogeneous catalysis work?</h2>
<ol><li>Reactants diffuse to and <b>adsorb</b> on active sites.</li><li>Bonds weaken/break and a <b>surface reaction</b> takes place.</li><li>Products <b>desorb</b>, freeing the sites.</li></ol>
<p><b>The Sabatier principle</b>: the best catalyst binds the reactants “just right” – too weakly and it can't activate them, too strongly and the products won't leave (the “volcano” plot). Gerhard Ertl (Nobel 2007) unravelled each step of NH₃ synthesis on an iron surface.</p>
<h2>3. Catalysts in industry</h2>
<table><tr><th>Process</th><th>Reaction</th><th>Catalyst</th></tr>
<tr><td>Haber–Bosch</td><td>N₂ + 3H₂ ⇌ 2NH₃</td><td>Fe (+ K₂O, Al₂O₃)</td></tr>
<tr><td>Contact process (H₂SO₄)</td><td>2SO₂ + O₂ ⇌ 2SO₃</td><td>V₂O₅</td></tr>
<tr><td>Ostwald process (HNO₃)</td><td>4NH₃ + 5O₂ → 4NO + 6H₂O</td><td>Pt–Rh gauze</td></tr>
<tr><td>Car catalytic converter</td><td>CO → CO₂; NOₓ → N₂; hydrocarbons → CO₂ + H₂O</td><td>Pt, Pd, Rh on a ceramic support</td></tr>
<tr><td>Cracking petroleum</td><td>Large alkanes → small ones</td><td>Zeolites</td></tr></table>
${w("balancer", { eq: "NH3 + O2 -> NO + H2O" })}
<div class="callout warn"><b>Catalyst poisoning</b>Substances that adsorb too strongly occupy the active sites: lead from leaded petrol ruins catalytic converters, and sulfur compounds poison Ni and Pt. That's why unleaded petrol and low-sulfur fuels have to go together.</div>`,
    key: ["Physisorption (weak, multilayer) vs chemisorption (strong, monolayer).", "Langmuir: θ = KP/(1 + KP); BET measures surface area.", "Heterogeneous catalysis: adsorption → surface reaction → desorption.", "Sabatier: moderate binding is best.", "Fe (Haber), V₂O₅ (contact), Pt–Rh (Ostwald), Pt/Pd/Rh (cars); poisoned by Pb, S."],
    quiz: [
      { q: "By Langmuir's isotherm, when K·P = 1 the fraction of the surface covered θ equals:", e: "θ = 1/(1 + 1) = 0.5." },
      { q: "The catalyst used in the contact process for making H₂SO₄ is:", o: ["Fe", "V₂O₅", "Ni", "Zeolite"], e: "V₂O₅ catalyses the oxidation of SO₂ to SO₃." },
      { q: "A catalyst shifts the equilibrium towards the products.", e: "A catalyst speeds up both directions equally and doesn't change the position of equilibrium." },
      { q: "According to the Sabatier principle, the best catalyst:", o: ["Binds the reactants very strongly", "Doesn't bind the reactants", "Binds them moderately", "Has the greatest mass"], e: "Strong enough to activate them, weak enough for the products to desorb." },
      { q: "Chemisorption usually forms how many layers?", o: ["A monolayer", "Two layers", "Unlimited multilayers", "No layers"], e: "It requires direct bonding to the surface atoms." }
    ]
  };

  /* ===================== vatlieu ===================== */
  EN.lessons["vatlieu-1"] = {
    title: "Band theory & semiconductors",
    lead: "Pure silicon conducts poorly. Add one phosphorus atom per million silicon atoms, and you have the foundation of every computer.",
    body: `
<h2>1. From molecular orbitals to energy bands</h2>
<p>N atoms combine N atomic orbitals ⇒ N molecular orbitals. When N ~ 10²³, the levels are so close together that they form continuous <b>bands</b>. The lower band holding the valence electrons is the <b>valence band</b>; the empty band above is the <b>conduction band</b>; the gap between them is the <b>band gap E<sub>g</sub></b>.</p>
${w("band", {}, "Choose a material, raise the temperature, and try n-type and p-type doping.")}
<table><tr><th>Type</th><th>E<sub>g</sub></th><th>Conductivity as T rises</th><th>Examples</th></tr>
<tr><td>Metal</td><td>None (overlapping / partly filled bands)</td><td>Decreases (lattice vibrations impede electrons)</td><td>Cu, Al</td></tr>
<tr><td>Semiconductor</td><td>~0.1–4 eV</td><td><b>Rises sharply</b> (more electrons jump into the conduction band)</td><td>Si 1.12 eV; GaAs 1.42 eV</td></tr>
<tr><td>Insulator</td><td>&gt; ~4 eV</td><td>Almost none</td><td>Diamond 5.5 eV; SiO₂ ~9 eV</td></tr></table>
<h2>2. Doping</h2>
<ul>
<li><b>n-type</b>: adding a group 15 element (P, As) to Si – each atom has 1 extra electron ⇒ the majority charge carriers are electrons.</li>
<li><b>p-type</b>: adding a group 13 element (B, Ga) – 1 electron short ⇒ creates positively charged <b>holes</b>.</li>
<li>A <b>p–n junction</b> lets current flow in only one direction ⇒ a diode. Stacking several layers ⇒ the transistor (Bell Labs, 1947) – a modern chip contains tens of billions of transistors.</li>
</ul>
<h2>3. Light and semiconductors</h2>
<div class="eq">λ (nm) ≈ 1240 / E<sub>g</sub> (eV)</div>
<ul>
<li><b>LEDs</b>: electrons fall from the conduction band into holes, emitting photons with energy ≈ E<sub>g</sub>. Blue LEDs made from GaN (Nobel Prize in Physics 2014) paved the way for energy-saving white LED lighting.</li>
<li><b>Solar cells</b>: the reverse process – photons create electron–hole pairs and the p–n junction separates them into a current. The theoretical limit for a single-junction cell is about 33% (the Shockley–Queisser limit).</li>
</ul>
<div class="callout fun"><b>Superconductivity</b>Some materials lose all electrical resistance below a critical temperature T<sub>c</sub>: mercury at 4.2 K (Onnes, 1911); the ceramic YBa₂Cu₃O₇ at ~93 K – above the temperature of liquid N₂ (77 K). Uses: MRI magnets, maglev trains. Superconductivity at room temperature and ordinary pressure remains an unreached “holy grail”.</div>`,
    key: ["Valence band, conduction band, band gap Eg.", "Metals conduct less when hot; semiconductors conduct more when hot; insulators have large Eg.", "n-type (P, As), p-type (B, Ga); p–n junction → diode, transistor.", "λ ≈ 1240/Eg: LEDs emit, solar cells absorb.", "Superconductivity: zero resistance below Tc."],
    quiz: [
      { q: "An LED made of GaN (Eg = 3.4 eV) emits light with a wavelength of about (nm):", e: "1240 / 3.4 ≈ 365 nm (near ultraviolet)." },
      { q: "To make n-type silicon, you dope it with:", o: ["Boron", "Phosphorus", "Germanium", "Carbon"], e: "P (group 15) has 5 valence electrons, 1 more than needed." },
      { q: "The conductivity of a semiconductor increases as the temperature rises.", e: "More electrons are thermally excited into the conduction band." },
      { q: "For a metal, as the temperature rises the resistance:", o: ["Decreases", "Increases", "Stays the same", "Becomes zero"], e: "Lattice vibrations scatter the electrons more." },
      { q: "Which material is an insulator?", o: ["Cu", "Si", "GaAs", "Diamond"], e: "Diamond has Eg ≈ 5.5 eV." }
    ]
  };

  EN.lessons["vatlieu-2"] = {
    title: "Nanomaterials & advanced materials",
    lead: "Gold is golden. But 20 nm gold particles are ruby red – at the nanoscale, size becomes a chemical property.",
    body: `
<h2>1. Why is “nano” different?</h2>
<p>The nanoscale: 1–100 nm. Two main effects:</p>
<ul>
<li><b>A soaring surface-area-to-volume ratio</b>: cutting a 1 cm cube into 1 nm cubes increases the surface area 10⁷ times ⇒ catalytic and adsorptive activity rise sharply.</li>
<li><b>Quantum effects</b>: electrons confined in a small space ⇒ energy levels that depend on size.</li>
</ul>
<h2>2. Quantum dots & metal nanoparticles</h2>
<ul>
<li><b>Quantum dots</b> (CdSe, InP…): the smaller the particle, the larger the band gap ⇒ the “bluer” the light it emits. The same substance changes colour with size. Nobel Prize in Chemistry 2023: Bawendi, Brus, Ekimov. Uses: QLED screens, biological labelling.</li>
<li><b>Nanogold</b>: surface electrons oscillate collectively (plasmon resonance) and absorb green light ⇒ the solution looks red. The Romans used this effect unknowingly in the Lycurgus Cup (4th century).</li>
</ul>
<h2>3. Carbon materials</h2>
${w("mol3d", { ids: ["c60", "benzene"] })}
<p><b>Fullerene C₆₀</b> (Nobel 1996), <b>carbon nanotubes</b> (rolled-up graphene sheets; tens of times stronger than steel for the same mass), and <b>graphene</b> (a single layer of carbon atoms, isolated with sticky tape by Geim and Novoselov in 2004, Nobel Prize in Physics 2010).</p>
<h2>4. Metal–organic frameworks (MOFs)</h2>
<p>Metal ions (“joints”) + organic molecules (“struts”) self-assemble into porous crystalline networks like molecular scaffolding. Surface areas can exceed 7000 m²/g. Uses: capturing CO₂, storing H₂ and CH₄, harvesting water from desert air, catalysis. Kitagawa, Robson and Yaghi received the 2025 Nobel Prize in Chemistry for developing MOFs.</p>
<h2>5. Smart & composite materials</h2>
<table><tr><th>Material</th><th>What's special</th></tr>
<tr><td>Shape-memory alloys (Nitinol, Ni–Ti)</td><td>Bend them, warm them, and they return to their original shape – stents, spectacle frames</td></tr>
<tr><td>Conducting polymers</td><td>Doped polyacetylene conducts like a metal (Nobel 2000)</td></tr>
<tr><td>Carbon-fibre composites</td><td>Light and strong – aircraft bodies, racing bikes</td></tr>
<tr><td>Liquid crystals</td><td>Align with an electric field – LCD screens</td></tr>
<tr><td>Aerogels</td><td>~99% air, superb thermal insulators</td></tr></table>
<div class="callout warn"><b>The two faces of nano</b>Their small size lets nanoparticles enter cells – good for drug delivery but also raising questions about toxicity. Nanotoxicology is a growing field of research.</div>`,
    key: ["Nano: 1–100 nm; large surface area and quantum effects.", "Quantum dots: smaller ⇒ bluer emission (Nobel 2023).", "Nanogold is red because of plasmon resonance.", "Fullerenes, carbon nanotubes, graphene.", "MOFs: porous metal–organic frameworks (Nobel 2025); shape-memory alloys, conducting polymers, composites."],
    quiz: [
      { q: "A cube of side 1 cm is cut into cubes of side 1 µm. By what factor does the total surface area increase?", e: "Total area scales as 1/side: 1 cm / 1 µm = 10⁴ times." },
      { q: "As CdSe quantum dots are made smaller, the emitted light shifts towards:", o: ["Red", "Blue", "No change", "Infrared"], e: "Stronger confinement ⇒ larger band gap ⇒ shorter wavelength." },
      { q: "Graphene is a single layer of carbon atoms separated from graphite.", e: "A hexagonal sp² lattice exactly one atom thick." },
      { q: "A solution of ~20 nm gold nanoparticles is usually:", o: ["Golden", "Ruby red", "Green", "Colourless"], e: "It absorbs green light (~520 nm) through plasmon resonance ⇒ it looks red." },
      { q: "Porous framework materials built from metal ions linked by organic molecules are called:", o: ["Zeolites", "MOFs", "Composites", "Aerogels"], e: "Metal–organic frameworks." }
    ]
  };
})();
