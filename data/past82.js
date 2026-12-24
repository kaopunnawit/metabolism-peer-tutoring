/* AC82 items that no older question in the deck matches (ACetoacetate 82, Part II Metabolism): placed after the concept each tests by CVS.after. */

CVS.after("I-C5", [
  { id: "I15", src: "AC82", core: false, keep: true,
    q: "A 6-year-old boy was exposed to a pesticide that impairs the function of complex IV. Which of the following is true?",
    o: [
      "There is increased pumping of H⁺ in complex I",
      "There is more oxidative phosphorylation",
      "There is increased mitochondrial use of O₂",
      "There are increased concentrations of FAD and NAD⁺",
      "The NAD⁺/NADH ratio decreases"
    ],
    a: 4,
    ex: "Complex IV passes electrons to O₂ (Intro slide p.40). When it is blocked, the whole chain backs up: H⁺ pumping, O₂ use and ATP synthesis fall, and NADH and FADH₂ can no longer be oxidized to NAD⁺ and FAD, so the NAD⁺/NADH ratio falls." }
]);

CVS.after("I-C4", [
  { id: "I16", src: "AC82", core: false, keep: true,
    q: "During a myocardial infarction, local ischemia can occur, causing oxygen depletion. Which metabolic change could occur in an ischemic cardiac muscle cell?",
    o: [
      "Decreased glycolysis",
      "Increased NADH/NAD⁺ ratio",
      "Increased ETC activity",
      "High pyruvate, low lactate",
      "Increased aerobic respiration"
    ],
    a: 1,
    ex: "O₂ is the final electron acceptor of the ETC (Intro slide p.35). Without it NADH is not oxidized and NADH/NAD⁺ rises. The cell relies on glycolysis and turns pyruvate into lactate (Intro slide p.27)." }
]);

CVS.after("I-C1", [
  { id: "I17", src: "AC82", core: false, keep: true,
    q: "A mutation occurs in the active site of an enzyme with glutamate being replaced by alanine, causing the enzyme to be unable to bind to its substrate. What type of bonding is most likely affected?",
    o: [
      "Disulfide bond",
      "Ionic bond",
      "Covalent bond",
      "Hydrogen bond",
      "Hydrophobic interactions"
    ],
    a: 1,
    ex: "Glutamate has a negatively charged side chain (−COO⁻) that forms ionic bonds with positively charged groups on the substrate. Alanine is nonpolar and uncharged, so the ionic bond is lost." }
]);

CVS.after("C-C2", [
  { id: "C45", src: "AC82", core: false, keep: true,
    q: "Which of the following metabolites acts as an allosteric activator of PFK-1?",
    o: [
      "ATP",
      "Citrate",
      "Acetyl-CoA",
      "Fructose-2,6-bisphosphate",
      "Glucose-6-phosphate"
    ],
    a: 3,
    ex: "Fructose-2,6-bisphosphate, made by PFK-2 when insulin is high, is the strongest allosteric activator of PFK-1 and also inhibits fructose 1,6-bisphosphatase. ATP and citrate signal enough energy and inhibit PFK-1; glucose-6-phosphate inhibits hexokinase." }
]);

CVS.after("C-C5", [
  { id: "C46", src: "AC82", core: false, keep: true,
    q: "A patient with type 1 diabetes mellitus has elevated glucagon levels. Which of the following statements is true about the states of the enzymes glycogen phosphorylase and glycogen synthase in the patient's hepatocytes?",
    o: [
      "Glycogen phosphorylase: phosphorylated, active<br>Glycogen synthase: phosphorylated, active",
      "Glycogen phosphorylase: phosphorylated, active<br>Glycogen synthase: phosphorylated, inactive",
      "Glycogen phosphorylase: dephosphorylated, inactive<br>Glycogen synthase: dephosphorylated, inactive",
      "Glycogen phosphorylase: dephosphorylated, inactive<br>Glycogen synthase: dephosphorylated, active",
      "Glycogen phosphorylase: phosphorylated, active<br>Glycogen synthase: dephosphorylated, inactive"
    ],
    a: 1,
    ex: "Glucagon raises cAMP and activates protein kinase A, so both enzymes are phosphorylated. Phosphorylation has opposite effects: it activates glycogen phosphorylase and inactivates glycogen synthase (Carb slide p.54), so glycogen is broken down." }
]);

CVS.after("C-C6", [
  { id: "C47", src: "AC82", core: false, keep: true,
    q: "A patient presents with jaundice, hemolysis, and dark-colored urine. Hematological examination reveals Heinz bodies and bite cells. Which of the following is true?",
    o: [
      "There is decreased glucose-6-phosphate isomerase activity",
      "The pathway that is primarily affected is glycolysis",
      "There is increased reduction of glutathione",
      "There is a defect in the production of NADPH in erythrocytes",
      "There is increased glucose-6-phosphate dehydrogenase activity"
    ],
    a: 3,
    ex: "Heinz bodies (denatured hemoglobin) and bite cells with hemolysis point to G6PD deficiency (Carb slide p.58). Without G6PD the pentose phosphate pathway makes too little NADPH, reduced glutathione is not regenerated, and oxidants damage the red cell (Carb slide p.57)." }
]);

CVS.after("A-C1", [
  { id: "A54", src: "AC82", core: false, keep: true,
    q: "Which amino acid is essential in children due to insufficient production by the urea cycle?",
    o: [
      "Arginine",
      "Histidine",
      "Cysteine",
      "Glycine",
      "Phenylalanine"
    ],
    a: 0,
    ex: "The urea cycle is active in adults, so arginine is non-essential for them (Amino slide p.42). In children the cycle does not make enough arginine for growth, so it must come from the diet." }
]);

CVS.after("A-C2", [
  { id: "A55", src: "AC82", core: false, keep: true,
    q: "What enzyme synthesizes ammonia from amino acids?",
    o: [
      "Amino acid ammoniase",
      "Transaminase",
      "Glutamate dehydrogenase",
      "Amino acid hydrolase",
      "Ammonia synthase"
    ],
    a: 2,
    ex: "Transaminases only move α-amino groups onto α-ketoglutarate to form glutamate. Liver glutamate dehydrogenase then removes the amino group from glutamate by oxidative deamination and releases ammonia (Amino slide p.35)." }
]);

CVS.after("N-C2", [
  { id: "N22", src: "AC82", core: false, keep: true,
    q: "A cell in a malignant tumor develops resistance against 6-mercaptopurine. A mutation in the gene encoding which enzyme resulted in this adaptation?",
    o: [
      "Hypoxanthine-guanine phosphoribosyltransferase",
      "Adenosine deaminase",
      "Adenosine phosphoribosyltransferase",
      "Thymidylate synthase",
      "Purine nucleotide phosphorylase"
    ],
    a: 0,
    ex: "6-Mercaptopurine is a purine analog that works only after it is joined to PRPP to form 6-mercaptopurine ribonucleotide, which then inhibits de novo purine synthesis (Nucleotide slide p.77). The salvage enzyme HGPRT does this step, so a cell that loses HGPRT never activates the drug." }
]);

CVS.after("N-C4", [
  { id: "N23", src: "AC82", core: false, keep: true,
    q: "A 55-year-old man with colorectal cancer is treated with 5-fluorouracil. This drug inhibits thymidylate synthase, a key enzyme in nucleotide synthesis that uses 5,10-methylenetetrahydrofolate as a coenzyme. This inhibition impairs DNA synthesis and disrupts an amino-acid-related pathway. Which amino-acid-related pathway is directly disrupted by this inhibition?",
    o: [
      "Conversion of glycine to serine",
      "Conversion of arginine to ornithine and urea",
      "Conversion of glutamate to α-ketoglutarate",
      "Hydroxylation of phenylalanine to tyrosine"
    ],
    a: 0,
    flag: "The option is written as glycine → serine. The reaction is reversible, and the direction that makes 5,10-methylene-THF is serine → glycine. Either way, serine and glycine is the only pair here that shares this folate coenzyme with thymidylate synthase.",
    ex: "Serine hydroxymethyltransferase interconverts serine and glycine and uses the same folate pair, THF and 5,10-methylene-THF, that thymidylate synthase uses. Arginase, glutamate dehydrogenase and phenylalanine hydroxylase do not use folate." }
]);

CVS.after("L-C4", [
  { id: "L49", src: "AC82", core: false, keep: true,
    q: "A child develops recurrent abdominal pain and pancreatitis. A plasma sample was taken and refrigerated. A creamy layer is observed. If LPL activity is normal, which apolipoprotein is defected?",
    o: [
      "Apo E",
      "Apo B-48",
      "Apo B-100",
      "Apo C-II",
      "Apo A-1"
    ],
    a: 3,
    ex: "A creamy layer on standing plasma means chylomicrons (very high TG), as in WHO Type I hyperlipoproteinemia, caused by a defect of LPL or of its cofactor Apo C-II (Lipid slide p.29). LPL is normal here, so Apo C-II, the cofactor that activates LPL, is defective (Lipid slide p.21)." },
  { id: "L50", src: "AC82", core: false, keep: true,
    q: "What is the cause of familial hypercholesterolemia?",
    o: [
      "Apo C-II defect",
      "LPL defect",
      "MTP mutation",
      "LDL receptor deficiency",
      "Apo A defect"
    ],
    a: 3,
    ex: "Familial hypercholesterolemia is caused by LDL receptor deficiency: LDL is not cleared from blood, and oxidized LDL fills foam cells in tendons and skin (Lipid slide p.31). LPL and Apo C-II defects raise triglyceride instead (Lipid slide p.29)." }
]);

CVS.after("L-C7", [
  { id: "L51", src: "AC82", core: false, keep: true,
    q: "What occurs when triglyceride levels are high during fasting?",
    o: [
      "Increased malonyl-CoA",
      "Increased acetyl-CoA carboxylase activity",
      "Increased β-oxidation",
      "Increased glycolysis",
      "Decreased CPT I activity"
    ],
    a: 2,
    ex: "In fasting, glucagon and epinephrine activate HSL, stored TG is hydrolyzed and free fatty acids become fuel (Lipid slide p.39). ACC is off, so malonyl-CoA falls and stops inhibiting CPT I (Lipid slide p.52), and β-oxidation increases." },
  { id: "L53", src: "AC82", core: false, keep: true,
    q: "In MCAD deficiency, reduced ketone levels can be observed. What is the mechanism behind this?",
    o: [
      "Increased fatty acid synthesis which uses up acetyl-CoA from ketone bodies",
      "Decreased acetyl-CoA production from decreased β-oxidation",
      "Decreased ω-oxidation",
      "Increased use of ketone bodies which exceeds production",
      "Increased β-oxidation of ketone bodies"
    ],
    a: 1,
    ex: "MCAD deficiency lowers β-oxidation of medium-chain fatty acids, so little acetyl-CoA is made for ketogenesis and the patient has hypoketotic hypoglycemia. The extra medium-chain fatty acids go to ω-oxidation, which increases (Lipid slide p.56)." }
]);

CVS.after("L-C9", [
  { id: "L52", src: "AC82", core: false, keep: true,
    q: "Which of the following is false about aspirin?",
    o: [
      "Is an irreversible inhibitor",
      "Taking aspirin can cause damage to the kidneys",
      "Can be used to decrease the risk of thrombosis",
      "Inhibits phospholipase A2",
      "A more potent inhibitor of COX-1 than COX-2"
    ],
    a: 3,
    ex: "Aspirin irreversibly acetylates COX-1 and COX-2, which lowers platelet TXA₂ and the risk of thrombosis. Phospholipase A2 is inhibited by corticosteroids such as cortisol, not by aspirin (Lipid slide p.74)." }
]);

CVS.after("E-C4", [
  { id: "E19", src: "AC82", core: false, keep: true,
    q: "A 45-year-old man consumes a large amount of alcohol without eating. He develops hypoglycemia. What metabolic change is responsible?",
    o: [
      "Decreased lactate production",
      "Increased URAT1 activity",
      "Decreased hepatic gluconeogenesis",
      "Increased allosteric activation of glycolysis",
      "Increased NAD⁺/NADH ratio"
    ],
    a: 2,
    ex: "Ethanol oxidation raises NADH/NAD⁺, which turns pyruvate into lactate and oxaloacetate into malate. Gluconeogenesis loses these substrates (Alcohol slide p.27), and without food the glycogen store is soon used up, so blood glucose falls." },
  { id: "E20", src: "AC82", core: false, keep: true,
    q: "A patient with a history of chronic alcoholism suffers from ketoacidosis. Which of the following is true about the metabolic state of this patient?",
    o: [
      "Increased NAD⁺/NADH ratio",
      "β-hydroxybutyrate &gt; acetoacetate",
      "Decreased NADH/NAD⁺ ratio",
      "Acetoacetate &gt; β-hydroxybutyrate",
      "Oxidation is favored over reduction in the cytosol"
    ],
    a: 1,
    ex: "Ethanol raises NADH/NAD⁺, slows the TCA cycle and sends acetyl-CoA into ketone body synthesis. High NADH also reduces acetoacetate to β-hydroxybutyrate, so β-hydroxybutyrate predominates (Alcohol slide p.30)." }
]);

CVS.after("E-C3", [
  { id: "E21", src: "AC82", core: false, keep: true,
    q: "Which of the following is true after excessive consumption of alcohol?",
    o: [
      "Hepatic gluconeogenesis increases",
      "CYP2E1 is induced",
      "Alcohol is metabolized to formate",
      "Hypouricemia",
      "Increased NAD⁺/NADH ratio"
    ],
    a: 1,
    ex: "Heavy drinking induces the microsomal ethanol oxidizing system (CYP2E1), whose activity rises 5- to 10-fold (Alcohol slide p.18). Gluconeogenesis and NAD⁺/NADH fall, uric acid rises, and formate comes from methanol, not ethanol." }
]);

CVS.after("M-C4", [
  { id: "M22", src: "AC82", core: false, keep: true,
    q: "A patient with anemia of inflammation has abnormal laboratory results. Which of the following is a correct description of what would be expected to appear in the patient's results?",
    o: [
      "Low ferritin, high serum Fe²⁺",
      "High ferritin, low serum Fe²⁺",
      "High transferrin saturation, low ferritin",
      "Low serum Fe²⁺, high TIBC",
      "Low ferritin, high TIBC"
    ],
    a: 1,
    ex: "Inflammation raises hepcidin, which degrades ferroportin and blocks iron release into blood (Mineral slide p.55). Iron stays locked in cells: serum iron is low while ferritin (storage) is high. Low iron with high TIBC and low ferritin is iron deficiency instead (Mineral slide p.56)." }
]);

CVS.after("M-C3", [
  { id: "M23", src: "AC82", core: false, keep: true,
    q: "Which electrolyte is the most significant in determining the osmolarity of the extracellular environment?",
    o: [
      "Phosphate",
      "Magnesium",
      "Calcium",
      "Sodium",
      "Potassium"
    ],
    a: 3,
    ex: "Na⁺ is the main cation of extracellular fluid and maintains osmotic equilibrium: plasma osmolarity = 2[Na⁺] + [glucose]/18 + [BUN]/2.8 (Mineral slide p.38). K⁺ is the main cation inside cells." }
]);

CVS.after("M-C2", [
  { id: "M24", src: "AC82", core: false, keep: true,
    q: "Which of the following can be found in chronic kidney disease?",
    o: [
      "High phosphorus, low calcitriol",
      "High phosphorus, high calcitriol",
      "High phosphorus, low PTH",
      "Low phosphorus, high calcitriol",
      "Low phosphorus, low PTH"
    ],
    a: 0,
    ex: "In CKD the kidney excretes less phosphate, so phosphate rises. High phosphate induces FGF23, which lowers 1,25-(OH)₂D (calcitriol) and intestinal calcium absorption (Mineral slide p.29). Low calcium then raises PTH." }
]);

CVS.after("W-C6", [
  { id: "W32", src: "AC82", core: false, keep: true,
    q: "What vitamin deficiency causes elevated homocysteine and methylmalonic acid levels?",
    o: [
      "B2 deficiency",
      "B6 deficiency",
      "B7 deficiency",
      "B9 deficiency",
      "B12 deficiency"
    ],
    a: 4,
    ex: "B12 is the coenzyme of methylmalonyl-CoA mutase, so its deficiency raises methylmalonic acid (Water-soluble vit slide p.69). It also works with folate in methionine synthase, so homocysteine rises. B9 deficiency raises homocysteine only." }
]);

CVS.after("W-C3", [
  { id: "W33", src: "AC82", core: false, keep: true,
    q: "The amino acid tryptophan is essential for the synthesis of a vitamin. What is the name of this vitamin?",
    o: [
      "Thiamine",
      "Pyridoxine",
      "Niacin",
      "Riboflavin"
    ],
    a: 2,
    ex: "Niacin (B3) can be made from the essential amino acid tryptophan, unlike other vitamins; the synthesis needs B1, B2 and B6 (Water-soluble vit slide p.29)." }
]);

CVS.after("F-C5", [
  { id: "F14", src: "AC82", core: false, keep: true,
    q: "An 80-year-old woman takes warfarin which has the effect of inhibiting the activity of vitamin K. By what mechanism does warfarin achieve this effect?",
    o: [
      "Inhibition of 1-alpha-hydroxylase",
      "Inhibition of epoxide reductase",
      "Inhibition of vitamin K-dependent carboxylase",
      "Binding to vitamin K",
      "Reduction of vitamin K"
    ],
    a: 1,
    ex: "Warfarin inhibits vitamin K epoxide reductase, so oxidized vitamin K is not returned to its reduced form (Fat-soluble vit slide p.32). The carboxylase itself is not inhibited; it stops because its reduced vitamin K runs out." }
]);

CVS.after("F-C3", [
  { id: "F15", src: "AC82", core: false, keep: true,
    q: "A patient presents to the clinic with complaints of difficulty seeing at night and in low-light environments. He also complains of becoming sick more frequently than usual while also suffering from dry eyes that are irritable. Further examination reveals foamy patches on the surface of the white of the eye which are identified as Bitot's spots. Which of the following statements is true about the last symptom?",
    o: [
      "Caused by lack of retinoic acid causing squamous metaplasia",
      "Caused by retinol deficiency resulting in pigment deficiency",
      "Caused by hypervitaminosis due to a dangerous accumulation of fat-soluble vitamins",
      "Can be treated by being exposed to sunlight more often",
      "Causes increased moisture of the skin but decreased moisture of the eyes"
    ],
    a: 0,
    ex: "Bitot's spots are foamy patches on the conjunctiva in vitamin A deficiency (Fat-soluble vit slide p.17). Retinoic acid signaling keeps the epithelium mucus-secreting; without it, cells turn into keratinized squamous epithelium, called squamous metaplasia (Fat-soluble vit slide p.15)." }
]);

CVS.after("O-C2", [
  { id: "O27", src: "AC82", core: false, keep: true,
    q: "An athlete swims 75 meters in approximately 60 seconds. What is the main source of energy in the muscles of this athlete?",
    o: [
      "Creatine phosphate",
      "Gluconeogenesis",
      "β-oxidation",
      "Anaerobic glycolysis",
      "Oxidative phosphorylation"
    ],
    a: 3,
    ex: "Stored ATP and creatine phosphate cover only about the first 10 seconds of maximal effort. From then to about 1–2 minutes, muscle relies on anaerobic glycolysis of its glycogen; oxidative phosphorylation leads in longer exercise." }
]);

CVS.after("O-C4", [
  { id: "O28", src: "AC82", core: false, keep: true,
    q: "A child diagnosed with Von Gierke's suffers from hypoglycemia between meals. Which of the following dietary adjustments can be used to manage the condition?",
    o: [
      "Frequent corn starch feeding",
      "Low-fructose diet only",
      "High-protein diet",
      "Fasting",
      "High-ketone diet"
    ],
    a: 0,
    ex: "Without glucose-6-phosphatase the liver cannot release glucose from glycogen or from gluconeogenesis. Cornstarch is digested slowly and supplies glucose from the gut between meals. A high-protein diet only feeds gluconeogenesis, which is blocked at the same step." }
]);
