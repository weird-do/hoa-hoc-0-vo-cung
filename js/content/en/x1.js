/* English translation – Supplement 1: measurement & method; inorganic nomenclature; formal charge & lattice energy;
 * thermochemistry (first law, Hess); kinetic theory & real gases; liquids – solids; solutions */
(function () {
  var EN = window.Chem.EN, w = window.Chem.w;

  /* ===================== dolong ===================== */
  EN.lessons["dolong-1"] = {
    title: "The scientific method & laboratory safety",
    lead: "Chemistry isn't memorisation – it's a way of asking nature questions and checking the answers by experiment.",
    body: `
<h2>1. The scientific method</h2>
<ol>
<li><b>Observation</b> – qualitative (colour, smell, state) or quantitative (with a measured number and unit).</li>
<li><b>Question & hypothesis</b> – an explanation that can be tested (and could be proved wrong).</li>
<li><b>Controlled experiment</b> – change only one <b>independent variable</b>, measure the <b>dependent variable</b>, keep the control variables constant.</li>
<li><b>Analysis & conclusion</b> – do the data support or refute the hypothesis? Results must be reproducible by others.</li>
</ol>
<table><tr><th>Term</th><th>Meaning</th><th>Example</th></tr>
<tr><td>Law</td><td>Describes <i>what happens</i>, often as an equation</td><td>Law of conservation of mass</td></tr>
<tr><td>Theory</td><td>Explains <i>why</i>, and has been widely tested</td><td>Atomic theory, kinetic molecular theory</td></tr>
<tr><td>Model</td><td>A simplified picture used for reasoning</td><td>The Bohr model of the atom</td></tr></table>
<div class="callout tip"><b>Theory ≠ guess</b>In science, a “theory” is the highest level of understanding: an explanatory framework that has survived countless experiments. Yet it can still be revised when new evidence arrives – the model of the atom changed 5 times in 100 years.</div>
<h2>2. Laboratory safety</h2>
<ul>
<li>Always wear <b>safety goggles</b>, a lab coat and suitable gloves; tie hair back; never eat or drink in the lab.</li>
<li><b>Add acid to water</b>, never the reverse: diluting concentrated H₂SO₄ releases a great deal of heat, and water poured into acid can boil violently and spray acid.</li>
<li>Work with toxic gases and volatile solvents in a <b>fume hood</b>. Don't sniff directly – waft the vapour gently towards your nose.</li>
<li>Read the <b>safety data sheet (SDS)</b> before using a chemical; sort waste and never pour organic solvents down the sink.</li>
</ul>
<h2>3. The Globally Harmonized System (GHS)</h2>
<p>The United Nations' <b>GHS</b> uses 9 red-bordered diamond pictograms, shared worldwide:</p>
<table><tr><th>Pictogram</th><th>Hazard</th></tr>
<tr><td>🔥 Flame</td><td>Flammable</td></tr><tr><td>⭕🔥 Flame over circle</td><td>Oxidiser</td></tr>
<tr><td>💥 Exploding bomb</td><td>Explosive, self-reactive</td></tr><tr><td>🧪 Corrosion</td><td>Corrosive to skin, metals</td></tr>
<tr><td>🫙 Gas cylinder</td><td>Gas under pressure</td></tr><tr><td>☠️ Skull and crossbones</td><td>Acute toxicity</td></tr>
<tr><td>❗ Exclamation mark</td><td>Irritant, mild toxicity</td></tr><tr><td>🫁 Health hazard</td><td>Carcinogen, mutagen, respiratory toxicity</td></tr>
<tr><td>🐟 Environment</td><td>Toxic to aquatic life</td></tr></table>`,
    key: ["Observation → hypothesis → controlled experiment → conclusion; results must be reproducible.", "Laws describe; theories explain.", "Add acid to water; use a fume hood; read the SDS first.", "GHS: 9 hazard pictograms used worldwide."],
    quiz: [
      { q: "In a controlled experiment, the quantity the experimenter deliberately changes is the:", o: ["Dependent variable", "Independent variable", "Control variable", "Error"], e: "The independent variable is changed; the dependent variable is measured to see how it responds." },
      { q: "When diluting concentrated sulfuric acid, the correct method is:", o: ["Pour water into the acid quickly", "Pour the acid slowly into the water, stirring", "Heat the acid first, then add water", "Either way is fine"], e: "Dissolving H₂SO₄ releases a lot of heat; adding acid to a large volume of water spreads the heat and prevents violent boiling." },
      { q: "In science, a “theory” is just an untested guess.", e: "A theory is a widely tested explanatory framework, such as atomic theory." },
      { q: "The GHS pictogram of a flame over a circle warns of:", o: ["A flammable substance", "An oxidiser", "An explosive", "A compressed gas"], e: "Oxidisers (such as KMnO₄, KClO₃) make fires burn more fiercely; a plain flame means flammable." }
    ]
  };

  EN.lessons["dolong-2"] = {
    title: "SI units, significant figures & uncertainty",
    lead: "A number without a unit is meaningless; a number with too many digits is a lie.",
    body: `
<h2>1. The seven SI base units</h2>
<table><tr><th>Quantity</th><th>Unit</th><th>Symbol</th></tr>
<tr><td>Length</td><td>metre</td><td>m</td></tr><tr><td>Mass</td><td>kilogram</td><td>kg</td></tr>
<tr><td>Time</td><td>second</td><td>s</td></tr><tr><td>Electric current</td><td>ampere</td><td>A</td></tr>
<tr><td>Thermodynamic temperature</td><td>kelvin</td><td>K</td></tr><tr><td>Amount of substance</td><td>mole</td><td>mol</td></tr>
<tr><td>Luminous intensity</td><td>candela</td><td>cd</td></tr></table>
<p>Since 2019, every SI unit has been defined through constants of nature with <b>exactly fixed</b> values, e.g. N<sub>A</sub> = 6.022 140 76 × 10²³ mol⁻¹ and h = 6.626 070 15 × 10⁻³⁴ J·s.</p>
<div class="eq">T (K) = t (°C) + 273.15 &nbsp;&nbsp; 1 L = 1 dm³ = 1000 cm³ &nbsp;&nbsp; 1 mL = 1 cm³</div>
<p><b>Prefixes:</b> giga G 10⁹ · mega M 10⁶ · kilo k 10³ · centi c 10⁻² · milli m 10⁻³ · micro µ 10⁻⁶ · nano n 10⁻⁹ · pico p 10⁻¹².</p>
<h2>2. Significant figures</h2>
<ul>
<li>All non-zero digits are significant; zeros between them are significant (205 → 3 s.f.).</li>
<li>Leading zeros are not significant: 0.00420 → 3 significant figures (4, 2 and the final 0).</li>
<li>Trailing zeros after the decimal point are significant: 2.50 g says the balance reads to 0.01 g.</li>
<li>Counted and defined numbers (12 eggs, 1 m = 100 cm) have unlimited significant figures.</li>
</ul>
<div class="callout key"><b>Calculation rules</b><b>Multiplying/dividing:</b> the result has as many significant figures as the datum with the <i>fewest significant figures</i>: 1.50 × 2.0 = 3.0.<br><b>Adding/subtracting:</b> the result has as many decimal places as the datum with the <i>fewest decimal places</i>: 12.11 + 18.0 + 1.013 = 31.1.</div>
<h2>3. Accuracy, precision & error</h2>
<ul>
<li><b>Accuracy</b>: how close a result is to the true value. Affected by <b>systematic errors</b> (an uncalibrated balance, reading a scale the wrong way).</li>
<li><b>Precision</b>: how close repeated measurements are to each other. Affected by <b>random errors</b>.</li>
</ul>
<p>Like target shooting: shots clustered tightly but off-centre are <i>precise but not accurate</i>.</p>
<div class="ex"><b>Example:</b> The relative error when the density of aluminium is measured as 2.65 g/cm³ (true value 2.70 g/cm³): |2.65 − 2.70| / 2.70 × 100% ≈ 1.9%.</div>`,
    key: ["7 SI base units; the mole is the unit of amount of substance.", "T(K) = t(°C) + 273.15.", "Multiply/divide: fewest significant figures; add/subtract: fewest decimal places.", "Accuracy ↔ systematic error; precision ↔ random error."],
    quiz: [
      { q: "How many significant figures does 0.004 20 have?", e: "Leading zeros are not significant; 4, 2 and 0 remain ⇒ 3 significant figures." },
      { q: "The result of 1.50 × 2.0 with the correct number of significant figures is:", o: ["3", "3.0", "3.00", "3.000"], e: "2.0 has 2 significant figures ⇒ the result has 2: 3.0." },
      { q: "25 °C corresponds to how many kelvin?", e: "T = 25 + 273.15 = 298.15 K." },
      { q: "Three weighings give 5.02 g, 5.01 g and 5.02 g when the true mass is 5.50 g. The measurement is:", o: ["Accurate and precise", "Precise but not accurate", "Accurate but not precise", "Neither accurate nor precise"], e: "The values are very close together (precise) but far from the true value – a sign of systematic error." },
      { q: "1 nanometre equals how many metres?", o: ["10⁻³ m", "10⁻⁶ m", "10⁻⁹ m", "10⁻¹² m"], e: "nano = 10⁻⁹." }
    ]
  };

  EN.lessons["dolong-3"] = {
    title: "Dimensional analysis & unit conversion",
    lead: "The secret to solving chemistry problems without memorising formulas: let the units guide you.",
    body: `
<h2>1. Conversion factors</h2>
<p>An equality such as 1 inch = 2.54 cm gives two <b>conversion factors</b> equal to 1: (2.54 cm / 1 in) and (1 in / 2.54 cm). Multiplying by a factor equal to 1 doesn't change the value, only the unit. Choose the factor so that <b>the old unit cancels</b>.</p>
<div class="eq">72 km/h × (1000 m / 1 km) × (1 h / 3600 s) = 20 m/s</div>
<h2>2. Density</h2>
<div class="eq">ρ = m / V &nbsp;&nbsp; (g/cm³, g/mL or kg/m³; 1 g/cm³ = 1000 kg/m³)</div>
<table><tr><th>Substance (20–25 °C)</th><th>ρ (g/cm³)</th></tr>
<tr><td>Water</td><td>≈ 1.00</td></tr><tr><td>Ethanol</td><td>0.789</td></tr><tr><td>Aluminium</td><td>2.70</td></tr>
<tr><td>Iron</td><td>7.87</td></tr><tr><td>Mercury</td><td>13.5</td></tr><tr><td>Gold</td><td>19.3</td></tr></table>
<div class="ex"><b>Example:</b> The mass of 250 mL of ethanol: 250 mL × 0.789 g/mL = 197 g (3 significant figures).</div>
<h2>3. Conversion chains in chemistry</h2>
<p>Most amount-of-substance problems are a chain: <b>grams → moles → moles of another substance → grams/litres/particles</b>. Each arrow is a factor: molar mass M, the equation's coefficient ratio, N<sub>A</sub>, molar volume.</p>
<div class="ex"><b>Example:</b> How many molecules are in 9.0 g of water?<br>9.0 g × (1 mol / 18.02 g) × (6.022 × 10²³ molecules / 1 mol) = 3.0 × 10²³ molecules.</div>
<div class="callout tip"><b>A quick check</b>If the final unit isn't what was asked for (say you get g²/mol), you have certainly flipped a factor. Dimensional analysis catches mistakes before you touch the calculator.</div>
${w("molar", { f: "H2O" })}`,
    key: ["Conversion factors equal 1; choose them so the old unit cancels.", "ρ = m/V; 1 g/cm³ = 1000 kg/m³.", "Chain: grams → moles → moles → grams/litres/particles.", "Wrong unit ⇒ wrong calculation."],
    quiz: [
      { q: "Convert 72 km/h to m/s.", e: "72 × 1000 / 3600 = 20 m/s." },
      { q: "The mass (g) of 250 mL of ethanol (ρ = 0.789 g/mL) is:", e: "250 × 0.789 = 197 g." },
      { q: "A density of 2.70 g/cm³ equals how many kg/m³?", e: "1 g/cm³ = 1000 kg/m³ ⇒ 2700 kg/m³." },
      { q: "A 54.0 g block of metal occupies 20.0 cm³. It could be:", o: ["Aluminium", "Iron", "Gold", "Mercury"], e: "ρ = 54.0/20.0 = 2.70 g/cm³ – matching aluminium." }
    ]
  };

  /* ===================== lienket (extension) ===================== */
  EN.lessons["lienket-6"] = {
    title: "Formulas & names of inorganic compounds (IUPAC)",
    lead: "How do you say Fe₂(SO₄)₃? IUPAC naming lets a chemist in Hanoi and one in Boston understand each other instantly.",
    body: `
<h2>1. Ionic compounds: total charge is zero</h2>
<p>Formulas are written so that the positive and negative charges cancel. The old idea of “valence” is still handy for remembering, but IUPAC now uses <b>ion charges</b> and <b>oxidation numbers</b>.</p>
<div class="ex"><b>Example:</b> Al³⁺ and SO₄²⁻ ⇒ we need 2 × (+3) = 3 × (−2) ⇒ Al₂(SO₄)₃ – <i>aluminium sulfate</i>.</div>
<p><b>Name = cation name + anion name.</b> For metals with several oxidation states, give a Roman numeral in brackets (Stock notation): FeCl₂ – <i>iron(II) chloride</i>, FeCl₃ – <i>iron(III) chloride</i>, Cu₂O – <i>copper(I) oxide</i>.</p>
<h2>2. Polyatomic ions to learn</h2>
<table><tr><th>Ion</th><th>Name</th><th>Ion</th><th>Name</th></tr>
<tr><td>NH₄⁺</td><td>ammonium</td><td>OH⁻</td><td>hydroxide</td></tr>
<tr><td>NO₃⁻</td><td>nitrate</td><td>NO₂⁻</td><td>nitrite</td></tr>
<tr><td>SO₄²⁻</td><td>sulfate</td><td>SO₃²⁻</td><td>sulfite</td></tr>
<tr><td>CO₃²⁻</td><td>carbonate</td><td>HCO₃⁻</td><td>hydrogencarbonate</td></tr>
<tr><td>PO₄³⁻</td><td>phosphate</td><td>HPO₄²⁻ / H₂PO₄⁻</td><td>hydrogen- / dihydrogenphosphate</td></tr>
<tr><td>MnO₄⁻</td><td>permanganate</td><td>Cr₂O₇²⁻ / CrO₄²⁻</td><td>dichromate / chromate</td></tr>
<tr><td>CH₃COO⁻</td><td>acetate</td><td>CN⁻</td><td>cyanide</td></tr></table>
<p><b>The chlorine oxoanion family</b> (most O → least): ClO₄⁻ <i>perchlorate</i>, ClO₃⁻ <i>chlorate</i>, ClO₂⁻ <i>chlorite</i>, ClO⁻ <i>hypochlorite</i>. Pattern: <b>-ate</b> has more O than <b>-ite</b>; the prefix <b>per-</b> means the most, <b>hypo-</b> the least.</p>
<h2>3. Molecular compounds (two non-metals)</h2>
<p>Use counting prefixes: mono-, di-, tri-, tetra-, penta-, hexa-… (“mono” is usually dropped for the first element): CO – <i>carbon monoxide</i>, N₂O₄ – <i>dinitrogen tetroxide</i>, P₄O₁₀ – <i>tetraphosphorus decoxide</i>, SF₆ – <i>sulfur hexafluoride</i>.</p>
<h2>4. Acids & hydrated salts</h2>
<table><tr><th>Anion</th><th>Corresponding acid</th></tr>
<tr><td>-ide (Cl⁻)</td><td>hydro-…-ic acid: HCl(aq) <i>hydrochloric acid</i></td></tr>
<tr><td>-ate (SO₄²⁻, NO₃⁻)</td><td>-ic acid: H₂SO₄ <i>sulfuric acid</i>, HNO₃ <i>nitric acid</i></td></tr>
<tr><td>-ite (SO₃²⁻, ClO⁻)</td><td>-ous acid: H₂SO₃ <i>sulfurous acid</i>, HClO <i>hypochlorous acid</i></td></tr></table>
<p>Hydrated salts: CuSO₄·5H₂O – <i>copper(II) sulfate pentahydrate</i> (blue crystals; loses its water to become a white powder).</p>
${w("molar", { f: "CuSO4·5H2O" })}`,
    key: ["Ionic compounds: total charge = 0; name = cation + anion.", "Metals with several oxidation states: Roman numerals – iron(III) chloride.", "-ate has more O than -ite; per- the most, hypo- the least.", "Molecules of two non-metals: prefixes di-, tri-, tetra-…", "-ate → -ic acid; -ite → -ous acid; -ide → hydro-…-ic acid."],
    quiz: [
      { q: "The IUPAC name of Fe₂(SO₄)₃ is:", o: ["iron(II) sulfate", "iron(III) sulfate", "diiron trisulfate", "iron(III) sulfite"], e: "SO₄²⁻ is sulfate; 3 × (−2) = −6 shared by 2 Fe ⇒ Fe³⁺ ⇒ iron(III) sulfate." },
      { q: "The formula of calcium phosphate is:", o: ["CaPO₄", "Ca₂(PO₄)₃", "Ca₃(PO₄)₂", "Ca(PO₄)₂"], e: "Ca²⁺ and PO₄³⁻: 3 × (+2) = 2 × (−3) ⇒ Ca₃(PO₄)₂." },
      { q: "N₂O₅ is named:", o: ["nitrogen oxide", "dinitrogen pentoxide", "nitrogen(V) oxide pentahydrate", "pentanitrogen dioxide"], e: "Two non-metals ⇒ use prefixes: di-nitrogen penta-oxide." },
      { q: "The acid HClO is named:", o: ["chloric acid", "chlorous acid", "hypochlorous acid", "perchloric acid"], e: "ClO⁻ is hypochlorite (-ite) ⇒ hypochlorous acid." },
      { q: "What is the oxidation number of Cr in K₂Cr₂O₇?", e: "2(+1) + 2x + 7(−2) = 0 ⇒ x = +6." }
    ]
  };

  EN.lessons["lienket-7"] = {
    title: "Formal charge, resonance & lattice energy",
    lead: "When a molecule has several reasonable Lewis structures, which one is right? Answer: none of them – and all of them.",
    body: `
<h2>1. Formal charge</h2>
<div class="eq">FC = (valence e of the atom) − (non-bonding e) − ½(bonding e)</div>
<p>The best Lewis structure has the <b>smallest</b> formal charges, with any negative charge on the <b>more electronegative</b> atom. The FCs add up to the charge of the molecule/ion.</p>
<div class="ex"><b>Example:</b> In O₃ (O=O–O): the central O has 6 − 2 − 3 = <b>+1</b>; the double-bonded O 6 − 4 − 2 = 0; the single-bonded O 6 − 6 − 1 = <b>−1</b>.</div>
<h2>2. Resonance</h2>
<p>When the electrons can be placed in several equivalent ways, the real molecule is a <b>resonance hybrid</b> – an average structure that does not “flip back and forth”. Evidence: in NO₃⁻ and CO₃²⁻ all three bonds are the same length, with bond order 4/3 ≈ 1.33; in O₃ both O–O bonds are 128 pm (between O–O 148 pm and O=O 121 pm).</p>
${w("mol3d", { ids: ["no3", "co3", "o3", "benzene"] })}
<h2>3. Exceptions to the octet rule</h2>
<ul>
<li><b>Electron-deficient:</b> BF₃ (B has only 6 e) – which is why BF₃ is a strong Lewis acid.</li>
<li><b>Odd electron count:</b> NO, NO₂ – free radicals.</li>
<li><b>Expanded octet:</b> PCl₅ (10 e), SF₆ (12 e), XeF₂ – elements from period 3 onwards.</li>
</ul>
<h2>4. Lattice energy</h2>
<p>The energy needed to separate 1 mol of an ionic crystal into gaseous ions. From Coulomb's law:</p>
<div class="eq">U ∝ |q₊·q₋| / (r₊ + r₋)</div>
<table><tr><th>Compound</th><th>U (kJ/mol)</th><th>Comment</th></tr>
<tr><td>KCl</td><td>715</td><td>large ions</td></tr><tr><td>NaCl</td><td>787</td><td></td></tr>
<tr><td>NaF</td><td>923</td><td>smaller ions</td></tr><tr><td>MgO</td><td>≈ 3800</td><td>2+/2− charges ⇒ ~4 times larger</td></tr></table>
<p>High lattice energy ⇒ high melting point (MgO 2852 °C versus NaCl 801 °C) and great hardness.</p>
<h2>5. The Born–Haber cycle</h2>
<p>U can't be measured directly, but it can be calculated with Hess's law. For NaCl(s):</p>
<div class="eq left">Na(s) → Na(g) &nbsp; +107 kJ (sublimation)<br>Na(g) → Na⁺(g) + e⁻ &nbsp; +496 kJ (ionisation energy)<br>½Cl₂(g) → Cl(g) &nbsp; +122 kJ (½ bond energy)<br>Cl(g) + e⁻ → Cl⁻(g) &nbsp; −349 kJ (electron affinity)<br>Na⁺(g) + Cl⁻(g) → NaCl(s) &nbsp; −U<br>Overall: Na(s) + ½Cl₂(g) → NaCl(s) &nbsp; ΔH<sub>f</sub>° = −411 kJ</div>
<p>⇒ −U = −411 − (107 + 496 + 122 − 349) = −787 kJ ⇒ <b>U = 787 kJ/mol</b>. The strongly exothermic lattice-forming step is the “driving force” that makes Na and Cl₂ react so violently.</p>`,
    key: ["FC = valence e − non-bonding e − ½ bonding e; choose the structure with the smallest FCs.", "Resonance hybrid: averaged bonds (NO₃⁻, CO₃²⁻ bond order 4/3).", "Octet exceptions: BF₃ (deficient), NO (odd), SF₆ (expanded).", "U ∝ q₊q₋/(r₊ + r₋): large charges, small ions ⇒ large U.", "Born–Haber: calculate U from ΔH_f using Hess's law."],
    quiz: [
      { q: "The formal charge on N in the NH₄⁺ ion is:", e: "N has 5 valence e, 0 non-bonding e and 8 bonding e: 5 − 0 − 4 = +1." },
      { q: "The average C–O bond order in the carbonate ion CO₃²⁻ is (to 2 decimal places):", e: "4 bonding pairs shared over 3 bonds ⇒ 4/3 ≈ 1.33." },
      { q: "Which compound has the largest lattice energy?", o: ["NaCl", "KCl", "MgO", "NaF"], e: "Mg²⁺ and O²⁻ carry double charges ⇒ the product of charges is 4 times larger." },
      { q: "Using a Born–Haber cycle: ΔH_f°(KCl) = −437; sublimation of K +89; IE(K) +419; ½ Cl₂ bond energy +122; EA(Cl) −349 (kJ/mol). The lattice energy U of KCl (kJ/mol) is:", e: "U = −(−437) + 89 + 419 + 122 − 349 = 718 kJ/mol (table values ~715–718)." },
      { q: "BF₃ is an example of a molecule with an expanded octet (more than 8 electrons around B).", e: "The opposite: B has only 6 electrons – an electron-deficient molecule." }
    ]
  };

  /* ===================== nangluong (extension) ===================== */
  EN.lessons["nangluong-3"] = {
    title: "The first law, calorimetry & Hess's law",
    lead: "Energy is neither created nor destroyed – but it can be measured with a polystyrene cup and a thermometer.",
    body: `
<h2>1. The first law</h2>
<div class="eq">ΔU = q + w</div>
<p><b>U</b> is the internal energy of the system. IUPAC convention: q &gt; 0 when the system <b>gains</b> heat, w &gt; 0 when work is done <b>on</b> the system. Expansion work against a constant external pressure: <b>w = −P·ΔV</b>.</p>
<p>At constant pressure (most reactions in an open beaker), the heat exchanged equals the change in <b>enthalpy</b>:</p>
<div class="eq">H = U + PV &nbsp;&nbsp;&nbsp; ΔH = q<sub>p</sub></div>
<p>U and H are <b>state functions</b>: their changes depend only on the initial and final states, not on the path – like the height you climb up a mountain doesn't depend on the trail. By contrast, q and w depend on the path.</p>
<h2>2. Calorimetry</h2>
<div class="eq">q = m · c · ΔT &nbsp;&nbsp;&nbsp; c(water) = 4.184 J/(g·K)</div>
<ul>
<li><b>Coffee-cup calorimeter</b> (constant pressure) ⇒ measures ΔH. Heat of reaction = −(heat absorbed by the solution).</li>
<li><b>Bomb calorimeter</b> (constant volume, w = 0) ⇒ measures ΔU; used for the energy content of foods and fuels.</li>
</ul>
<div class="ex"><b>Example:</b> Mixing 50.0 mL of 1.00 M HCl with 50.0 mL of 1.00 M NaOH raises the temperature by 6.8 K. Take the solution as m = 100 g, c = 4.184 J/(g·K).<br>q<sub>soln</sub> = 100 × 4.184 × 6.8 ≈ 2.85 kJ; n(H₂O) = 0.0500 mol<br>ΔH<sub>neutralisation</sub> = −2.85 / 0.0500 ≈ <b>−57 kJ/mol</b>.</div>
<h2>3. Hess's law</h2>
<p>Because H is a state function, if a reaction is the sum of several steps then the overall ΔH is the sum of the steps' ΔH. Reversing an equation ⇒ change the sign of ΔH; multiplying the coefficients ⇒ multiply ΔH.</p>
<div class="ex"><b>Example:</b> Find ΔH for C(s) + ½O₂(g) → CO(g) (impossible to measure directly because CO₂ always forms too):<br>(1) C(s) + O₂(g) → CO₂(g) &nbsp; ΔH₁ = −393.5 kJ<br>(2) CO(g) + ½O₂(g) → CO₂(g) &nbsp; ΔH₂ = −283.0 kJ<br>Take (1) − (2): ΔH = −393.5 − (−283.0) = <b>−110.5 kJ</b>.</div>
${w("energy", { dH: -110, Ea: 60 })}`,
    key: ["ΔU = q + w (IUPAC: positive when the system gains); w = −PΔV.", "ΔH = q_p; U and H are state functions.", "q = mcΔT; c(water) = 4.184 J/(g·K).", "Coffee-cup calorimeters measure ΔH, bomb calorimeters ΔU.", "Hess: add equations ⇒ add ΔH; reverse ⇒ change sign."],
    quiz: [
      { q: "The heat (kJ) needed to warm 200 g of water from 25 °C to 75 °C is:", e: "q = 200 × 4.184 × 50 = 41,840 J ≈ 41.8 kJ." },
      { q: "A system absorbs 50 J of heat and does 20 J of work on the surroundings. ΔU (J) equals:", e: "q = +50, w = −20 ⇒ ΔU = +30 J." },
      { q: "Given S + O₂ → SO₂ ΔH = −296.8 kJ and SO₂ + ½O₂ → SO₃ ΔH = −98.9 kJ, ΔH (kJ) for S + 3/2 O₂ → SO₃ is:", e: "Add the two equations: −296.8 + (−98.9) = −395.7 kJ." },
      { q: "Which quantity is NOT a state function?", o: ["Enthalpy H", "Internal energy U", "Heat q", "Temperature T"], e: "Heat and work depend on the path taken by the process." },
      { q: "A bomb calorimeter (constant volume) directly measures ΔH of a combustion reaction.", e: "Constant volume ⇒ w = 0 ⇒ it measures ΔU; ΔH is found afterwards with the correction Δn(gas)·RT." }
    ]
  };

  /* ===================== chatkhi (extension) ===================== */
  EN.lessons["chatkhi-3"] = {
    title: "Kinetic molecular theory, diffusion & real gases",
    lead: "The air around you is a hail of bullets: each N₂ molecule flies along at about 500 m/s.",
    body: `
<h2>1. The postulates of kinetic molecular theory</h2>
<ol>
<li>A gas consists of a huge number of particles, tiny compared with the distances between them.</li>
<li>The particles move randomly and continuously in straight lines; collisions are perfectly elastic.</li>
<li>There are no attractive or repulsive forces between the particles (except during collisions).</li>
<li>The average kinetic energy is proportional to the absolute temperature.</li>
</ol>
<div class="eq">E<sub>k, avg</sub> = (3/2)·RT (per mole) &nbsp;&nbsp;&nbsp; u<sub>rms</sub> = √(3RT / M) &nbsp; (M in kg/mol)</div>
<div class="ex"><b>Example:</b> N₂ at 298 K: u<sub>rms</sub> = √(3 × 8.314 × 298 / 0.0280) ≈ 515 m/s. H₂ at the same temperature: ≈ 1920 m/s.</div>
${w("maxwell", { T: 300, Ea: 15 })}
<h2>2. Diffusion & Graham's law</h2>
<div class="eq">rate₁ / rate₂ = √(M₂ / M₁)</div>
<p>Light gases escape through small holes (effusion) and diffuse faster. A classic experiment: cotton wool soaked in NH₃ (M = 17) and HCl (M = 36.5) at the two ends of a tube; the white ring of NH₄Cl smoke appears <b>closer to the HCl end</b>. The Manhattan Project used exactly this law to enrich ²³⁵UF₆ relative to ²³⁸UF₆ (a rate ratio of only 1.0043).</p>
<h2>3. Real gases</h2>
<p>Real gases deviate from PV = nRT at <b>high pressure</b> (the molecules' own volume becomes significant) and <b>low temperature</b> (intermolecular attractions become significant). The compressibility factor Z = PV/(nRT) equals 1 for an ideal gas.</p>
<div class="eq">(P + a·n²/V²)(V − n·b) = nRT &nbsp;&nbsp; (van der Waals equation)</div>
<table><tr><th>Gas</th><th>a (L²·bar/mol²)</th><th>b (L/mol)</th></tr>
<tr><td>He</td><td>0.0346</td><td>0.0238</td></tr><tr><td>N₂</td><td>1.37</td><td>0.0387</td></tr>
<tr><td>CO₂</td><td>3.64</td><td>0.0427</td></tr><tr><td>H₂O</td><td>5.54</td><td>0.0305</td></tr></table>
<p><b>a</b> reflects the attractions (large for polar, easily liquefied molecules), <b>b</b> reflects the molecules' own volume. Gases are most ideal at high temperature and low pressure, with small, non-polar molecules such as He.</p>
${w("gas", {})}`,
    key: ["Average kinetic energy depends only on T: (3/2)RT per mole.", "u_rms = √(3RT/M), M in kg/mol.", "Graham: rate is inversely proportional to √M.", "Real gases deviate most at high P and low T; van der Waals corrects with a (attraction) and b (volume)."],
    quiz: [
      { q: "The ratio of the diffusion rate of He (M = 4.00) to that of CH₄ (M = 16.0) is:", e: "√(16.0/4.00) = 2." },
      { q: "The average translational kinetic energy (kJ) of 1 mol of ideal gas at 300 K is:", e: "(3/2)·8.314·300 = 3741 J ≈ 3.74 kJ – the same for every gas." },
      { q: "In the NH₃ – HCl experiment, where does the NH₄Cl ring form?", o: ["Exactly in the middle of the tube", "Near the NH₃ end", "Near the HCl end", "It doesn't form"], e: "NH₃ is lighter, so it diffuses faster and travels further ⇒ they meet near the HCl end." },
      { q: "Real gases behave most like ideal gases at high temperature and low pressure.", e: "Then the molecules are far apart (their own volume is negligible) and their large kinetic energy overwhelms the attractions." },
      { q: "The constant a in the van der Waals equation reflects:", o: ["The molecules' own volume", "Attractions between molecules", "Molar mass", "Average speed"], e: "a corrects the pressure for attractions; b corrects the volume." }
    ]
  };

  /* ===================== longran ===================== */
  EN.lessons["longran-1"] = {
    title: "Liquids, vapour pressure & phase diagrams",
    lead: "Why does rice take longer to cook on a mountain top, while a pressure cooker cooks fast? It's all on one map called a phase diagram.",
    body: `
<h2>1. Properties of liquids</h2>
<ul>
<li><b>Viscosity</b> – resistance to flow; increases with stronger intermolecular forces (glycerol is far more viscous than water), decreases on heating.</li>
<li><b>Surface tension</b> – molecules at the surface are pulled inwards ⇒ water drops are round, pond skaters walk on water.</li>
<li><b>Capillary action</b> – water rises in a narrow tube because adhesion to glass is stronger than cohesion.</li>
</ul>
<h2>2. Vapour pressure & boiling</h2>
<p>In a closed container, the rate of evaporation equals the rate of condensation ⇒ the <b>saturated vapour pressure</b>. It rises very quickly with temperature. A liquid <b>boils</b> when its vapour pressure equals the external pressure.</p>
<div class="eq">ln(P₂/P₁) = −(ΔH<sub>vap</sub>/R)·(1/T₂ − 1/T₁) &nbsp;&nbsp; (Clausius–Clapeyron)</div>
<div class="ex"><b>Example:</b> On top of Everest (P ≈ 34 kPa), water boils at about 71–72 °C. In a pressure cooker (≈ 200 kPa), water boils at about 120 °C.</div>
<h2>3. Phase diagrams</h2>
<p>A phase diagram shows the stable phase at each (T, P) pair:</p>
<ul>
<li><b>Curves</b>: two phases in equilibrium (boiling/condensing, melting/freezing, sublimation/deposition).</li>
<li><b>Triple point</b>: all three phases coexist (water: 0.01 °C, 611.657 Pa).</li>
<li><b>Critical point</b>: above it liquid and gas can no longer be told apart – a <b>supercritical fluid</b> (water: 374 °C, 22.06 MPa).</li>
</ul>
${w("phase", { sub: "h2o" }, "Tap the diagram or use the suggestion buttons. Try switching to CO₂.")}
<div class="callout fun"><b>Two oddities</b>Water's solid–liquid line slopes <b>to the left</b> because ice is less dense than liquid water – very few substances behave like this. For CO₂, the triple point is at 5.18 bar &gt; 1 atm, so at ordinary pressure solid CO₂ (dry ice) <b>sublimes</b> at −78.5 °C without ever melting. Supercritical CO₂ is used to decaffeinate coffee.</div>`,
    key: ["Boiling occurs when vapour pressure = external pressure; lower external P ⇒ boiling at lower T.", "Clausius–Clapeyron relates vapour pressure to T via ΔH_vap.", "Phase diagram: curve = 2-phase equilibrium; triple point; critical point.", "Water: melting line slopes negatively; CO₂: sublimes at 1 atm."],
    quiz: [
      { q: "The vapour pressure of water at 100 °C is 101.3 kPa, ΔH_vap = 40.7 kJ/mol. Estimate the vapour pressure (kPa) at 90 °C.", e: "ln(P/101.3) = −(40700/8.314)(1/363.15 − 1/373.15) ≈ −0.361 ⇒ P ≈ 70.6 kPa (experimental 70.1 kPa)." },
      { q: "A pressure cooker cooks food faster because:", o: ["Water boils at a lower temperature", "Water boils at a higher temperature", "There is more steam", "The air is pushed out"], e: "Higher pressure ⇒ a higher temperature is needed for the vapour pressure to reach the external pressure." },
      { q: "At the triple point of a substance:", o: ["Only the gas phase exists", "Liquid and gas can't be told apart", "Solid, liquid and gas are in equilibrium", "The substance starts to decompose"], e: "The triple point is where the three equilibrium curves meet." },
      { q: "At 1 atm, when heated, solid CO₂ will:", o: ["Melt at −56.6 °C", "Sublime at −78.5 °C", "Boil at 31 °C", "Not change"], e: "CO₂'s triple point is at 5.18 bar > 1 atm ⇒ at 1 atm there is no stable liquid phase." },
      { q: "Glycerol is more viscous than water because its molecules have more –OH groups forming hydrogen bonds.", e: "Three –OH groups per molecule ⇒ a dense hydrogen-bond network." }
    ]
  };

  EN.lessons["longran-2"] = {
    title: "Crystalline solids & unit cells",
    lead: "Diamond and graphite are both carbon. The only difference: how the atoms line up.",
    body: `
<h2>1. Four types of crystalline solid</h2>
<table><tr><th>Type</th><th>Particles & forces</th><th>Properties</th><th>Examples</th></tr>
<tr><td>Ionic</td><td>Ions, electrostatic forces</td><td>Hard, brittle, high m.p.; conduct when molten</td><td>NaCl, MgO</td></tr>
<tr><td>Molecular</td><td>Molecules, intermolecular forces</td><td>Soft, low m.p.</td><td>Ice, I₂, sugar</td></tr>
<tr><td>Covalent network</td><td>Atoms, covalent bonds</td><td>Very hard, very high m.p.</td><td>Diamond, SiO₂</td></tr>
<tr><td>Metallic</td><td>Cations in a “sea of electrons”</td><td>Conductive, malleable, lustrous</td><td>Cu, Fe, Na</td></tr></table>
<p><b>Amorphous</b> solids (glass, plastics) have no long-range order and soften gradually on heating instead of melting at a definite temperature.</p>
<h2>2. Unit cells</h2>
<p>The unit cell is the smallest “brick” repeated in space. When counting the particles belonging to one cell: a particle at a <b>corner</b> contributes ⅛, on an <b>edge</b> ¼, on a <b>face</b> ½, <b>inside</b> 1.</p>
${w("unitcell", { type: "fcc" }, "Press “Colour by site” to count, and choose “Close-packed (touching)” to see the spheres touching.")}
<table><tr><th>Lattice type</th><th>Z</th><th>Coordination number</th><th>Packing efficiency</th><th>Examples</th></tr>
<tr><td>Simple cubic</td><td>1</td><td>6</td><td>52%</td><td>Po</td></tr>
<tr><td>Body-centred cubic (bcc)</td><td>2</td><td>8</td><td>68%</td><td>α-Fe, Na, W</td></tr>
<tr><td>Face-centred cubic (fcc)</td><td>4</td><td>12</td><td>74%</td><td>Cu, Al, Au</td></tr>
<tr><td>Hexagonal close-packed (hcp)</td><td>2</td><td>12</td><td>74%</td><td>Mg, Zn, Ti</td></tr></table>
<div class="eq">ρ = Z·M / (N<sub>A</sub>·a³)</div>
<div class="ex"><b>Example:</b> Copper crystallises fcc with a = 361.5 pm = 3.615 × 10⁻⁸ cm.<br>ρ = 4 × 63.55 / (6.022 × 10²³ × (3.615 × 10⁻⁸)³) ≈ 8.93 g/cm³ (experimental 8.96 g/cm³).</div>
<h2>3. X-ray diffraction</h2>
<p>The spacing between crystal planes (around 100 pm) is close to the wavelength of X-rays ⇒ crystals diffract X-rays like a grating. The Bragg condition:</p>
<div class="eq">n·λ = 2d·sin θ</div>
<p>From the diffraction angles we deduce d and the structure. This technique solved the structure of NaCl (the Braggs, father and son, 1913), DNA (Rosalind Franklin's Photo 51) and hundreds of thousands of proteins.</p>`,
    key: ["4 types of crystalline solid: ionic, molecular, covalent network, metallic.", "Counting: corner ⅛, edge ¼, face ½, inside 1.", "SC: Z=1, CN 6, 52%; bcc: Z=2, CN 8, 68%; fcc: Z=4, CN 12, 74%.", "ρ = Z·M/(N_A·a³).", "Bragg: nλ = 2d sin θ."],
    quiz: [
      { q: "The number of atoms in a face-centred cubic unit cell is:", e: "8 × ⅛ + 6 × ½ = 4." },
      { q: "Aluminium crystallises fcc with a = 404.95 pm, M = 26.98 g/mol. Its density (g/cm³) is:", e: "ρ = 4 × 26.98 / (6.022 × 10²³ × (4.0495 × 10⁻⁸)³) ≈ 2.70 g/cm³." },
      { q: "The coordination number of Na⁺ in the NaCl crystal is:", e: "Each Na⁺ is surrounded octahedrally by 6 Cl⁻." },
      { q: "Diamond is a crystal of the type:", o: ["Ionic", "Molecular", "Covalent network", "Metallic"], e: "Each C is covalently bonded to 4 other C atoms in a three-dimensional network." },
      { q: "Glass is an amorphous solid, so it has no definite melting point.", e: "It softens gradually over a range of temperatures." }
    ]
  };

  /* ===================== dungdich ===================== */
  EN.lessons["dungdich-1"] = {
    title: "Dissolving, concentration & Henry's law",
    lead: "A can of soda fizzing when you open it – that's Henry's law happening before your eyes.",
    body: `
<h2>1. “Like dissolves like”</h2>
<p>Polar and ionic substances dissolve well in polar solvents (water); non-polar substances dissolve in non-polar solvents (petrol dissolves grease). Dissolving has three steps: separating the solute particles (endothermic), separating the solvent molecules (endothermic), and solvation – called <b>hydration</b> when the solvent is water (exothermic).</p>
<table><tr><th>Substance</th><th>Dissolving in water</th><th>Use</th></tr>
<tr><td>NH₄NO₃</td><td>Strongly endothermic</td><td>Instant cold packs</td></tr>
<tr><td>CaCl₂, NaOH</td><td>Strongly exothermic</td><td>Hand warmers, de-icing roads</td></tr></table>
<h2>2. Solubility versus temperature & pressure</h2>
<ul>
<li>Most solids are more soluble when hot (exceptions: Ce₂(SO₄)₃, and to some extent Ca(OH)₂).</li>
<li><b>Gases are always less soluble when hot</b> – warm water holds less O₂, so fish suffocate more easily in summer.</li>
</ul>
<div class="eq">c = k<sub>H</sub> · P &nbsp;&nbsp; (Henry's law)</div>
<p>At 25 °C, k<sub>H</sub>(O₂) ≈ 1.3 × 10⁻³ mol/(L·atm). Air has P(O₂) ≈ 0.21 atm ⇒ c ≈ 2.7 × 10⁻⁴ M ≈ 8–9 mg/L. Divers who surface too quickly: N₂ dissolved in the blood comes out as bubbles ⇒ <b>decompression sickness</b>.</p>
<h2>3. Ways of expressing concentration</h2>
<table><tr><th>Name</th><th>Definition</th><th>Notes</th></tr>
<tr><td>Molarity c</td><td>mol of solute / L of solution</td><td>Changes with temperature</td></tr>
<tr><td>Molality b or m</td><td>mol of solute / kg of solvent</td><td>Doesn't change with temperature</td></tr>
<tr><td>Mole fraction x</td><td>n<sub>i</sub> / n<sub>total</sub></td><td>Dimensionless</td></tr>
<tr><td>Mass percentage</td><td>m of solute / m of solution × 100%</td><td></td></tr>
<tr><td>ppm, ppb</td><td>parts per million, parts per billion (by mass)</td><td>For dilute water: 1 ppm ≈ 1 mg/L</td></tr></table>
<div class="ex"><b>Example:</b> Dissolving 18.0 g of glucose (M = 180 g/mol) in 500 g of water: b = 0.100 mol / 0.500 kg = 0.200 mol/kg.</div>`,
    key: ["Like dissolves like; dissolving may be exothermic or endothermic.", "Gases are less soluble when hot; c = k_H·P.", "Molarity: mol/L of solution; molality: mol/kg of solvent.", "Dilute water: 1 ppm ≈ 1 mg/L."],
    quiz: [
      { q: "The molality of a solution of 18.0 g of glucose in 500 g of water is (mol/kg):", e: "0.100 mol / 0.500 kg = 0.200 mol/kg." },
      { q: "k_H(CO₂) = 3.4 × 10⁻² mol/(L·atm). The CO₂ concentration (M) in a soda bottle filled under P(CO₂) = 2.5 atm is:", e: "c = 3.4 × 10⁻² × 2.5 = 0.085 M." },
      { q: "The solubility of gases in water increases with temperature.", e: "The opposite – gases are less soluble when hot." },
      { q: "Which substance suits an instant cold pack?", o: ["NaOH", "CaCl₂", "NH₄NO₃", "H₂SO₄"], e: "Dissolving NH₄NO₃ is strongly endothermic." },
      { q: "Which concentration unit does NOT change with temperature?", o: ["Molarity (mol/L)", "Molality (mol/kg)", "g/L", "mg/mL"], e: "Molality is based on mass, so it doesn't depend on thermal expansion of the volume." }
    ]
  };

  EN.lessons["dungdich-2"] = {
    title: "Colligative properties: Raoult, boiling point, freezing point & osmosis",
    lead: "Salting icy roads, salting fish, a saline drip – the same principle: what matters is the number of solute particles, not what they are.",
    body: `
<h2>1. What are colligative properties?</h2>
<p>Properties of a solution that depend only on the <b>number of particles</b> of (non-volatile) solute, not on their identity. The <b>van 't Hoff factor i</b> = number of particles produced per formula unit: glucose i = 1, NaCl i ≈ 2, CaCl₂ i ≈ 3 (in practice slightly less because of ion pairing).</p>
<h2>2. The four properties</h2>
<div class="eq left">Vapour-pressure lowering (Raoult): P = x<sub>solvent</sub> · P°<br>Boiling-point elevation: ΔT<sub>b</sub> = i · K<sub>b</sub> · b &nbsp;&nbsp; K<sub>b</sub>(water) = 0.512 K·kg/mol<br>Freezing-point depression: ΔT<sub>f</sub> = i · K<sub>f</sub> · b &nbsp;&nbsp; K<sub>f</sub>(water) = 1.86 K·kg/mol<br>Osmotic pressure: π = i · c · R · T</div>
<div class="ex"><b>Example:</b> A 1.00 mol/kg NaCl solution freezes at about 0 − 2 × 1.86 × 1.00 = −3.72 °C. Seawater (~0.6 mol/kg NaCl) freezes at about −2 °C.</div>
<h2>3. Osmosis</h2>
<p>Solvent passes through a semipermeable membrane from the dilute solution into the concentrated one. Osmotic pressures are large: a 0.10 M glucose solution at 25 °C has π = 0.10 × 0.08314 × 298 ≈ 2.5 bar – equivalent to a column of water 25 m high.</p>
<ul>
<li><b>0.9% saline</b> (≈ 0.154 M NaCl) is isotonic with blood. Infusing distilled water ⇒ red blood cells swell and burst.</li>
<li><b>Reverse osmosis</b>: applying a pressure greater than π to the salty side ⇒ pushes fresh water through the membrane – today's main desalination technology.</li>
<li>Measuring π is an accurate way to determine the <b>molar mass of proteins and polymers</b>.</li>
</ul>
<div class="callout fun"><b>Antifreeze for cars</b>A 50:50 ethylene glycol – water mixture both lowers the freezing point to about −37 °C and raises the boiling point to about 106 °C – the same “recipe” protects the engine in winter and summer.</div>`,
    key: ["Colligative properties depend only on the number of solute particles (factor i).", "Raoult: P = x·P°.", "ΔT_b = iK_b·b (0.512); ΔT_f = iK_f·b (1.86) for water.", "π = icRT; 0.9% saline is isotonic; reverse osmosis desalinates."],
    quiz: [
      { q: "The freezing point (°C) of a 1.00 mol/kg NaCl solution (take i = 2) is:", e: "ΔT = 2 × 1.86 × 1.00 = 3.72 K ⇒ −3.72 °C." },
      { q: "The osmotic pressure (bar) of a 0.100 M glucose solution at 25 °C (R = 0.08314 L·bar/(mol·K)) is:", e: "π = 0.100 × 0.08314 × 298.15 ≈ 2.48 bar." },
      { q: "The vapour pressure of pure water at 25 °C is 3.17 kPa. A solution with water mole fraction 0.900 has a vapour pressure (kPa) of:", e: "P = 0.900 × 3.17 ≈ 2.85 kPa." },
      { q: "At the same molality, which solution has the lowest freezing point?", o: ["Glucose", "NaCl", "CaCl₂", "Urea"], e: "CaCl₂ → 3 ions (i ≈ 3), the most particles." },
      { q: "Red blood cells placed in distilled water shrink.", e: "Water moves INTO the cells (a hypotonic medium) ⇒ the cells swell and may burst." }
    ]
  };

  EN.lessons["dungdich-3"] = {
    title: "Colloids: milk, fog & jelly",
    lead: "Milk looks uniform but it isn't a true solution. Shine a laser through it and you'll see at once.",
    body: `
<h2>1. Three kinds of mixture by particle size</h2>
<table><tr><th></th><th>True solution</th><th>Colloid</th><th>Suspension</th></tr>
<tr><td>Particle size</td><td>&lt; 1 nm</td><td>1 – 1000 nm</td><td>&gt; 1000 nm</td></tr>
<tr><td>Settles on standing?</td><td>No</td><td>No (or very slowly)</td><td>Yes</td></tr>
<tr><td>Passes through filter paper?</td><td>Yes</td><td>Yes</td><td>Retained</td></tr>
<tr><td>Tyndall effect</td><td>No</td><td>Yes</td><td>Possibly</td></tr></table>
<p><b>The Tyndall effect</b>: colloidal particles scatter light ⇒ the path of a light beam becomes visible (sunbeams through mist, headlights in drizzle). <b>Brownian motion</b>: colloidal particles are jostled randomly by solvent molecules – direct evidence that molecules exist (Einstein, 1905; Perrin measured N<sub>A</sub>).</p>
<h2>2. Types of colloid</h2>
<table><tr><th>Dispersed phase / medium</th><th>Name</th><th>Examples</th></tr>
<tr><td>Liquid in gas</td><td>Aerosol</td><td>Fog, spray cans</td></tr>
<tr><td>Solid in gas</td><td>Aerosol</td><td>Smoke, fine dust PM2.5</td></tr>
<tr><td>Gas in liquid</td><td>Foam</td><td>Beer froth, shaving cream</td></tr>
<tr><td>Liquid in liquid</td><td>Emulsion</td><td>Milk, mayonnaise</td></tr>
<tr><td>Solid in liquid</td><td>Sol</td><td>India ink, paint, blood</td></tr>
<tr><td>Liquid in solid</td><td>Gel</td><td>Jelly, butter</td></tr></table>
<h2>3. Stabilising & breaking colloids</h2>
<ul>
<li>Colloidal particles usually carry charges of the same sign ⇒ they repel and don't clump. <b>Emulsifiers</b> (lecithin in egg yolk, soap) surround oil droplets to form <b>micelles</b>.</li>
<li><b>Coagulation</b> by electrolytes: the higher the charge of the oppositely charged ion, the stronger the coagulation (Schulze–Hardy rule: Al³⁺ ≫ Ca²⁺ &gt; Na⁺). That is why <b>alum</b> is used to clarify water, and why silt settles quickly at river mouths when it meets salty seawater.</li>
<li>Heating coagulates protein colloids (boiling an egg).</li>
</ul>`,
    key: ["Colloids: particles 1–1000 nm, don't settle, pass through filter paper, show the Tyndall effect.", "Brownian motion is evidence for molecules.", "Emulsions (milk), aerosols (fog), gels (jelly), foams.", "Coagulation: highly charged counter-ions work better – alum clarifies water."],
    quiz: [
      { q: "A simple way to tell a colloid from a true solution is:", o: ["Filter it through filter paper", "Shine a narrow beam of light through it (Tyndall effect)", "Leave it to stand for a day", "Weigh it"], e: "Colloidal particles scatter light; a true solution doesn't." },
      { q: "Milk is an example of:", o: ["A true solution", "An emulsion", "An aerosol", "A suspension"], e: "Droplets of liquid fat dispersed in water." },
      { q: "Which ion coagulates a negatively charged clay colloid most effectively?", o: ["Na⁺", "K⁺", "Ca²⁺", "Al³⁺"], e: "By the Schulze–Hardy rule, the higher the charge, the more effective." },
      { q: "Fog is a colloid of liquid dispersed in gas.", e: "It is an aerosol." }
    ]
  };
})();
