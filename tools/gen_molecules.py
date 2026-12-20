"""Sinh toạ độ 3D cho thư viện phân tử (js/data/molecules.js) bằng RDKit.
Chạy: pip install rdkit && python3 tools/gen_molecules.py
"""
import json, os
from rdkit import Chem
from rdkit.Chem import AllChem

# (id, SMILES, tên hiển thị, công thức, nhóm, ghi chú)
MOLS = [
    ("h2", "[H][H]", "Hydrogen (hiđro)", "H₂", "Vô cơ đơn giản", "Liên kết cộng hoá trị đơn giữa hai nguyên tử H; độ dài ≈ 74 pm."),
    ("o2", "O=O", "Oxygen (oxi)", "O₂", "Vô cơ đơn giản", "Liên kết đôi O=O (σ + π)."),
    ("n2", "N#N", "Nitrogen (nitơ)", "N₂", "Vô cơ đơn giản", "Liên kết ba N≡N rất bền (945 kJ/mol) nên N₂ khá trơ ở nhiệt độ thường."),
    ("hcl", "Cl", "Hydrogen chloride", "HCl", "Vô cơ đơn giản", "Liên kết cộng hoá trị phân cực: Cl hút cặp electron mạnh hơn H."),
    ("h2o", "O", "Nước", "H₂O", "Vô cơ đơn giản", "Dạng góc (bent), góc H–O–H ≈ 104,5° do 2 cặp electron tự do trên O đẩy mạnh."),
    ("co2", "O=C=O", "Carbon dioxide", "CO₂", "Vô cơ đơn giản", "Thẳng hàng (180°). Liên kết C=O phân cực nhưng phân tử không phân cực vì đối xứng."),
    ("nh3", "N", "Ammonia (amoniac)", "NH₃", "Vô cơ đơn giản", "Chóp tam giác, góc ≈ 107° do 1 cặp electron tự do trên N."),
    ("ch4", "C", "Methane (metan)", "CH₄", "Hydrocarbon", "Tứ diện đều, góc 109,5°. C lai hoá sp³."),
    ("h2o2", "OO", "Hydrogen peroxide", "H₂O₂", "Vô cơ đơn giản", "Có liên kết O–O; cấu trúc không phẳng (dạng 'cuốn sách mở')."),
    ("hcn", "C#N", "Hydrogen cyanide", "HCN", "Vô cơ đơn giản", "Thẳng hàng; có liên kết ba C≡N."),
    ("so2", "O=S=O", "Sulfur dioxide", "SO₂", "Vô cơ đơn giản", "Dạng góc (≈119°) do 1 cặp electron tự do trên S."),
    ("h2so4", "OS(=O)(=O)O", "Sulfuric acid", "H₂SO₄", "Acid", "S ở trung tâm tứ diện; acid mạnh 2 nấc."),
    ("hno3", "O[N+](=O)[O-]", "Nitric acid", "HNO₃", "Acid", "N trung tâm phẳng tam giác; acid mạnh, tính oxi hoá mạnh."),
    ("nh4", "[NH4+]", "Ion ammonium", "NH₄⁺", "Ion", "Tứ diện đều – giống CH₄ nhưng mang điện tích +1 (có 1 liên kết cho – nhận)."),
    ("h3o", "[OH3+]", "Ion hydronium", "H₃O⁺", "Ion", "Chóp tam giác; dạng tồn tại của H⁺ trong nước."),
    ("ccl4", "ClC(Cl)(Cl)Cl", "Carbon tetrachloride", "CCl₄", "Dẫn xuất halogen", "Tứ diện đều, không phân cực."),
    ("chcl3", "ClC(Cl)Cl", "Chloroform", "CHCl₃", "Dẫn xuất halogen", "Tứ diện lệch, phân tử phân cực."),
    ("c2h6", "CC", "Ethane (etan)", "C₂H₆", "Hydrocarbon", "Alkane: hai C sp³, quay tự do quanh liên kết đơn C–C."),
    ("c2h4", "C=C", "Ethene (etilen)", "C₂H₄", "Hydrocarbon", "Alkene: phân tử phẳng, góc ≈ 120°, C lai hoá sp². Liên kết π không cho quay tự do."),
    ("c2h2", "C#C", "Ethyne (axetilen)", "C₂H₂", "Hydrocarbon", "Alkyne: thẳng hàng 180°, C lai hoá sp."),
    ("c3h8", "CCC", "Propane", "C₃H₈", "Hydrocarbon", "Mạch carbon dạng zig-zag."),
    ("c4h10", "CCCC", "Butane", "C₄H₁₀", "Hydrocarbon", "Có đồng phân mạch nhánh là isobutane (2-methylpropane)."),
    ("isobutane", "CC(C)C", "2-Methylpropane (isobutane)", "C₄H₁₀", "Hydrocarbon", "Đồng phân mạch nhánh của butane – cùng công thức phân tử, khác cấu tạo."),
    ("cyclohexane", "C1CCCCC1", "Cyclohexane", "C₆H₁₂", "Hydrocarbon", "Cấu dạng ghế (chair) – không có sức căng vòng."),
    ("benzene", "c1ccccc1", "Benzene", "C₆H₆", "Hydrocarbon", "Vòng phẳng 6 cạnh, hệ 6 electron π liên hợp (thơm)."),
    ("toluene", "Cc1ccccc1", "Toluene", "C₇H₈", "Hydrocarbon", "Methylbenzene – dung môi phổ biến."),
    ("naphthalene", "c1ccc2ccccc2c1", "Naphthalene", "C₁₀H₈", "Hydrocarbon", "Hai vòng benzene ngưng tụ (băng phiến)."),
    ("ch3cl", "CCl", "Chloromethane", "CH₃Cl", "Dẫn xuất halogen", "Dẫn xuất halogen đơn giản nhất."),
    ("vinylcl", "C=CCl", "Vinyl chloride", "C₂H₃Cl", "Dẫn xuất halogen", "Monomer để trùng hợp PVC."),
    ("methanol", "CO", "Methanol", "CH₃OH", "Alcohol", "Alcohol đơn giản nhất; rất độc."),
    ("ethanol", "CCO", "Ethanol", "C₂H₅OH", "Alcohol", "Nhóm –OH tạo liên kết hydrogen nên ethanol tan vô hạn trong nước."),
    ("glycol", "OCCO", "Ethylene glycol", "C₂H₆O₂", "Alcohol", "Alcohol 2 chức – dùng làm chất chống đông."),
    ("glycerol", "OCC(O)CO", "Glycerol", "C₃H₈O₃", "Alcohol", "Alcohol 3 chức; hoà tan Cu(OH)₂ tạo dung dịch xanh lam."),
    ("phenol", "Oc1ccccc1", "Phenol", "C₆H₅OH", "Phenol", "–OH gắn trực tiếp vào vòng benzene; có tính acid yếu."),
    ("hcho", "C=O", "Formaldehyde (methanal)", "HCHO", "Carbonyl", "Aldehyde đơn giản nhất; dung dịch 37–40% gọi là formalin."),
    ("ch3cho", "CC=O", "Acetaldehyde (ethanal)", "CH₃CHO", "Carbonyl", "Nhóm –CHO phẳng tam giác."),
    ("acetone", "CC(C)=O", "Acetone (propanone)", "CH₃COCH₃", "Carbonyl", "Ketone đơn giản nhất; dung môi tẩy sơn móng tay."),
    ("hcooh", "OC=O", "Formic acid (methanoic acid)", "HCOOH", "Carboxylic acid", "Có trong nọc kiến; vừa có nhóm –COOH vừa có tính chất aldehyde."),
    ("ch3cooh", "CC(=O)O", "Acetic acid (ethanoic acid)", "CH₃COOH", "Carboxylic acid", "Thành phần chính của giấm ăn (2–5%)."),
    ("ethylacetate", "CCOC(C)=O", "Ethyl acetate", "CH₃COOC₂H₅", "Ester", "Ester có mùi thơm trái cây; tạo từ acetic acid + ethanol."),
    ("methylamine", "CN", "Methylamine", "CH₃NH₂", "Amine", "Amine bậc một, có tính base (mùi tanh cá)."),
    ("aniline", "Nc1ccccc1", "Aniline", "C₆H₅NH₂", "Amine", "Amine thơm; base rất yếu, không làm quỳ tím đổi màu."),
    ("urea", "NC(N)=O", "Urea", "(NH₂)₂CO", "Hợp chất khác", "Phân đạm hàm lượng N cao (~46%); hợp chất hữu cơ đầu tiên được tổng hợp (Wöhler, 1828)."),
    ("glycine", "NCC(=O)O", "Glycine", "H₂NCH₂COOH", "Amino acid", "Amino acid đơn giản nhất, không có carbon bất đối."),
    ("alanine", "C[C@@H](N)C(=O)O", "Alanine", "C₃H₇NO₂", "Amino acid", "Có 1 carbon bất đối (chiral) – dạng L có trong protein."),
    ("glucose", "OC[C@H]1O[C@@H](O)[C@H](O)[C@@H](O)[C@@H]1O", "β-D-Glucose", "C₆H₁₂O₆", "Carbohydrate", "Dạng vòng 6 cạnh (pyranose) cấu dạng ghế; mọi nhóm –OH ở vị trí equatorial nên rất bền."),
    ("aspirin", "CC(=O)Oc1ccccc1C(=O)O", "Aspirin", "C₉H₈O₄", "Hợp chất khác", "Acetylsalicylic acid – vừa có nhóm ester vừa có nhóm –COOH."),
    ("caffeine", "Cn1cnc2c1c(=O)n(C)c(=O)n2C", "Caffeine", "C₈H₁₀N₄O₂", "Hợp chất khác", "Alkaloid trong cà phê, trà; khung purine."),
    # --- bổ sung (khung chương trình mở rộng) ---
    ("o3", "[O-][O+]=O", "Ozone", "O₃", "Vô cơ đơn giản", "Dạng góc ≈ 117°; hai liên kết O–O dài bằng nhau (128 pm) do cộng hưởng – trung gian giữa liên kết đơn và đôi."),
    ("no3", "[O-][N+](=O)[O-]", "Ion nitrate", "NO₃⁻", "Ion", "Tam giác phẳng; ba liên kết N–O giống hệt nhau nhờ cộng hưởng (bậc liên kết 4/3)."),
    ("co3", "[O-]C([O-])=O", "Ion carbonate", "CO₃²⁻", "Ion", "Tam giác phẳng; ba liên kết C–O bằng nhau nhờ cộng hưởng."),
    ("h3po4", "OP(=O)(O)O", "Phosphoric acid", "H₃PO₄", "Acid", "P ở tâm tứ diện; acid ba nấc, khá yếu (pKa₁ ≈ 2,1)."),
    ("p4", "P12P3P1P23", "Phosphorus trắng", "P₄", "Vô cơ đơn giản", "Tứ diện P₄ với góc P–P–P chỉ 60° – sức căng lớn nên phosphorus trắng rất hoạt động, tự bốc cháy trong không khí."),
    ("boricacid", "OB(O)O", "Boric acid", "B(OH)₃", "Acid", "B lai hoá sp², phân tử phẳng; là acid Lewis (nhận OH⁻) chứ không cho H⁺."),
    ("xef2", "F[Xe]F", "Xenon difluoride", "XeF₂", "Vô cơ đơn giản", "Hợp chất của khí hiếm: thẳng hàng (AX₂E₃) – ba cặp electron tự do nằm ở mặt phẳng xích đạo."),
    ("cfc12", "FC(F)(Cl)Cl", "Dichlorodifluoromethane (CFC-12)", "CCl₂F₂", "Dẫn xuất halogen", "Freon làm lạnh thế hệ cũ; dưới tia UV giải phóng Cl· phá huỷ tầng ozone."),
    ("butadiene", "C=CC=C", "Buta-1,3-diene", "C₄H₆", "Hydrocarbon", "Diene liên hợp – thành phần của phản ứng Diels–Alder và monomer của cao su buna."),
    ("cyclohexene", "C1=CCCCC1", "Cyclohexene", "C₆H₁₀", "Hydrocarbon", "Sản phẩm Diels–Alder của buta-1,3-diene với ethene."),
    ("diethylether", "CCOCC", "Diethyl ether", "(C₂H₅)₂O", "Hợp chất khác", "Dung môi kinh điển cho thuốc thử Grignard; từng được dùng gây mê."),
    ("pyridine", "c1ccncc1", "Pyridine", "C₅H₅N", "Dị vòng", "Dị vòng thơm 6 cạnh; cặp electron tự do của N không tham gia hệ thơm nên pyridine là base."),
    ("pyrrole", "c1cc[nH]c1", "Pyrrole", "C₄H₅N", "Dị vòng", "Dị vòng thơm 5 cạnh; cặp electron của N tham gia hệ 6 electron π nên pyrrole hầu như không có tính base."),
    ("furan", "c1ccoc1", "Furan", "C₄H₄O", "Dị vòng", "Dị vòng thơm 5 cạnh chứa O."),
    ("adenine", "Nc1ncnc2[nH]cnc12", "Adenine (A)", "C₅H₅N₅", "Acid nucleic", "Base purine; bắt cặp với T (trong DNA) hoặc U (trong RNA) bằng 2 liên kết hydrogen."),
    ("guanine", "Nc1nc2[nH]cnc2c(=O)[nH]1", "Guanine (G)", "C₅H₅N₅O", "Acid nucleic", "Base purine; bắt cặp với C bằng 3 liên kết hydrogen."),
    ("cytosine", "Nc1cc[nH]c(=O)n1", "Cytosine (C)", "C₄H₅N₃O", "Acid nucleic", "Base pyrimidine; bắt cặp với G."),
    ("thymine", "Cc1c[nH]c(=O)[nH]c1=O", "Thymine (T)", "C₅H₆N₂O₂", "Acid nucleic", "Base pyrimidine chỉ có trong DNA; bắt cặp với A."),
    ("uracil", "O=c1cc[nH]c(=O)[nH]1", "Uracil (U)", "C₄H₄N₂O₂", "Acid nucleic", "Base pyrimidine thay thế thymine trong RNA."),
    ("atp", "C1=NC(=C2C(=N1)N(C=N2)[C@H]3[C@@H]([C@@H]([C@H](O3)COP(=O)(O)OP(=O)(O)OP(=O)(O)O)O)O)N", "Adenosine triphosphate (ATP)", "C₁₀H₁₆N₅O₁₃P₃", "Hoá sinh", "“Đồng tiền năng lượng” của tế bào: thuỷ phân một liên kết phosphoanhydride giải phóng ≈ 30,5 kJ/mol (điều kiện chuẩn sinh hoá)."),
    ("vitaminc", "C([C@@H]([C@@H]1C(=C(C(=O)O1)O)O)O)O", "Vitamin C (ascorbic acid)", "C₆H₈O₆", "Hoá sinh", "Chất chống oxi hoá tan trong nước; thiếu vitamin C gây bệnh scorbut."),
    ("cholesterol", "C[C@H](CCCC(C)C)[C@H]1CC[C@@H]2[C@@]1(CC[C@H]3[C@H]2CC=C4[C@@]3(CC[C@@H](C4)O)C)C", "Cholesterol", "C₂₇H₄₆O", "Hoá sinh", "Steroid trong màng tế bào; tiền chất của hormone steroid và vitamin D."),
    ("paracetamol", "CC(=O)Nc1ccc(O)cc1", "Paracetamol (acetaminophen)", "C₈H₉NO₂", "Thuốc", "Thuốc giảm đau, hạ sốt; có nhóm amide và nhóm phenol."),
    ("ibuprofen", "CC(C)Cc1ccc(cc1)C(C)C(=O)O", "Ibuprofen", "C₁₃H₁₈O₂", "Thuốc", "Thuốc chống viêm không steroid (NSAID); có 1 carbon bất đối, thường bán dưới dạng racemic."),
    ("penicillin", "CC1([C@@H](N2[C@H](S1)[C@@H](C2=O)NC(=O)CC3=CC=CC=C3)C(=O)O)C", "Penicillin G", "C₁₆H₁₈N₂O₄S", "Thuốc", "Kháng sinh đầu tiên (Fleming, 1928); vòng β-lactam 4 cạnh chịu sức căng lớn là “đầu đạn” phản ứng với enzyme của vi khuẩn."),
    ("ferrocene", "", "Ferrocene", "Fe(C₅H₅)₂", "Cơ kim", "Hợp chất “bánh kẹp” (sandwich): Fe²⁺ nằm giữa hai vòng cyclopentadienyl – mở ra ngành hoá cơ kim hiện đại (Nobel 1973)."),
    ("c60", "", "Buckminsterfullerene", "C₆₀", "Vật liệu", "60 nguyên tử C xếp thành 12 ngũ giác và 20 lục giác – hình quả bóng đá (Nobel 1996)."),
]

def build(mid, smi):
    m = Chem.MolFromSmiles(smi)
    m = Chem.AddHs(m)
    params = AllChem.ETKDGv3(); params.randomSeed = 42
    if AllChem.EmbedMolecule(m, params) != 0:
        AllChem.EmbedMolecule(m, randomSeed=7)
    if m.GetNumAtoms() > 1:
        try:
            AllChem.MMFFOptimizeMolecule(m, maxIters=2000)
        except Exception:
            AllChem.UFFOptimizeMolecule(m)
    Chem.Kekulize(m, clearAromaticFlags=True)
    conf = m.GetConformer()
    pts = [conf.GetAtomPosition(i) for i in range(m.GetNumAtoms())]
    cx = sum(p.x for p in pts)/len(pts); cy = sum(p.y for p in pts)/len(pts); cz = sum(p.z for p in pts)/len(pts)
    atoms = [[a.GetSymbol(), round(pts[i].x-cx,3), round(pts[i].y-cy,3), round(pts[i].z-cz,3)] for i,a in enumerate(m.GetAtoms())]
    bonds = []
    for b in m.GetBonds():
        o = {Chem.BondType.SINGLE:1, Chem.BondType.DOUBLE:2, Chem.BondType.TRIPLE:3}.get(b.GetBondType(), 1)
        bonds.append([b.GetBeginAtomIdx(), b.GetEndAtomIdx(), o])
    return atoms, bonds

import math

def bent(center, outer, angle_deg, length):
    """Phân tử dạng góc X–A–X với góc & độ dài liên kết thực nghiệm."""
    h = math.radians(angle_deg) / 2
    x, y = length * math.sin(h), length * math.cos(h)
    cy = y / 3  # đặt trọng tâm gần gốc toạ độ
    return [[center, 0.0, round(cy, 3), 0.0], [outer, round(-x, 3), round(cy - y, 3), 0.0], [outer, round(x, 3), round(cy - y, 3), 0.0]]

def pyramid(center, outer, angle_deg, length):
    """Chóp tam giác AX3 với góc X–A–X cho trước."""
    t = math.radians(angle_deg)
    # bán kính đường tròn đáy r, chiều cao h thoả: |Xi - Xj| = 2 r sin60 = 2 L sin(t/2)
    r = 2 * length * math.sin(t / 2) / math.sqrt(3)
    hgt = math.sqrt(max(length * length - r * r, 0))
    atoms = [[center, 0.0, round(hgt * 0.75, 3), 0.0]]
    for k in range(3):
        a = 2 * math.pi * k / 3
        atoms.append([outer, round(r * math.cos(a), 3), round(-hgt * 0.25, 3), round(r * math.sin(a), 3)])
    return atoms


def linear3(center, outer, length):
    return [[center, 0.0, 0.0, 0.0], [outer, -length, 0.0, 0.0], [outer, length, 0.0, 0.0]]

def p4():
    k = 2.21 / (2 * math.sqrt(2))
    pts = [(1, 1, 1), (1, -1, -1), (-1, 1, -1), (-1, -1, 1)]
    atoms = [["P", round(x * k, 3), round(y * k, 3), round(z * k, 3)] for x, y, z in pts]
    return atoms, [[i, j, 1] for i in range(4) for j in range(i + 1, 4)]

def ferrocene():
    atoms, bonds = [["Fe", 0.0, 0.0, 0.0]], []
    r, d, ch = 1.40 / (2 * math.sin(math.pi / 5)), 1.66, 1.08
    for z in (d, -d):
        c0 = len(atoms)
        for k in range(5):
            a = 2 * math.pi * k / 5
            atoms.append(["C", round(r * math.cos(a), 3), round(z, 3), round(r * math.sin(a), 3)])
        for k in range(5):
            a = 2 * math.pi * k / 5
            atoms.append(["H", round((r + ch) * math.cos(a), 3), round(z * 1.03, 3), round((r + ch) * math.sin(a), 3)])
        for k in range(5):
            bonds.append([c0 + k, c0 + (k + 1) % 5, 1])
            bonds.append([c0 + k, c0 + 5 + k, 1])
            bonds.append([0, c0 + k, 1])
    return atoms, bonds

def c60():
    phi = (1 + math.sqrt(5)) / 2
    base = [(0, 1, 3 * phi), (1, 2 + phi, 2 * phi), (phi, 2, 2 * phi + 1)]
    pts = set()
    for b in base:
        for sx in (1, -1):
            for sy in (1, -1):
                for sz in (1, -1):
                    v = (b[0] * sx, b[1] * sy, b[2] * sz)
                    for k in range(3):
                        pts.add(tuple(round(c, 6) for c in (v[k % 3], v[(k + 1) % 3], v[(k + 2) % 3])))
    pts = sorted(pts)
    assert len(pts) == 60, len(pts)
    n = len(pts)
    nb = {i: set() for i in range(n)}
    for i in range(n):
        for j in range(i + 1, n):
            if abs(math.dist(pts[i], pts[j]) - 2) < 1e-3:
                nb[i].add(j); nb[j].add(i)
    def in_pentagon(i, j):
        for x in nb[j] - {i}:
            for y in nb[x] - {j, i}:
                for z in nb[y] - {x, j, i}:
                    if i in nb[z]:
                        return True
        return False
    k = 1.42 / 2
    atoms = [["C", round(p[0] * k, 3), round(p[1] * k, 3), round(p[2] * k, 3)] for p in pts]
    bonds = [[i, j, 1 if in_pentagon(i, j) else 2] for i in range(n) for j in nb[i] if j > i]
    assert len(bonds) == 90 and sum(1 for b in bonds if b[2] == 2) == 30
    return atoms, bonds

# Hình học thực nghiệm cho vài phân tử nhỏ (chính xác hơn trường lực)
OVERRIDE = {
    "h2o": (bent("O", "H", 104.5, 0.958), [[0, 1, 1], [0, 2, 1]]),
    "so2": (bent("S", "O", 119.5, 1.431), [[0, 1, 2], [0, 2, 2]]),
    "nh3": (pyramid("N", "H", 106.7, 1.012), [[0, 1, 1], [0, 2, 1], [0, 3, 1]]),
    "o3": (bent("O", "O", 116.8, 1.278), [[0, 1, 2], [0, 2, 1]]),
    "xef2": (linear3("Xe", "F", 1.977), [[0, 1, 1], [0, 2, 1]]),
    "p4": p4(),
    "ferrocene": ferrocene(),
    "c60": c60(),
}

out = []
for mid, smi, name, formula, cat, note in MOLS:
    atoms, bonds = OVERRIDE[mid] if mid in OVERRIDE else build(mid, smi)
    out.append({"id": mid, "name": name, "formula": formula, "cat": cat, "note": note, "atoms": atoms, "bonds": bonds})

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
path = os.path.join(root, "js", "data", "molecules.js")
with open(path, "w", encoding="utf-8") as f:
    f.write("/* Sinh tự động bởi tools/gen_molecules.py (RDKit ETKDG + MMFF94). Không sửa tay. */\n")
    f.write("window.Chem = window.Chem || {};\nwindow.Chem.MOLECULES = ")
    f.write(json.dumps(out, ensure_ascii=False, separators=(",", ":")))
    f.write(";\n")
print("wrote", path, len(out), "molecules", os.path.getsize(path), "bytes")
