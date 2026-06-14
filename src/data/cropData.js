export const demoScans = [
  {
    id: "tomato-blight",
    name: "Tomato Blight",
    emoji: "🍅",
    cropType: "Tomato",
    cropEmoji: "🍅",
    diseaseName: "Late Blight",
    diseaseScientific: "P. infestans",
    confidence: 97,
    severity: "High",
    description: "Late blight is a devastating disease caused by the oomycete pathogen Phytophthora infestans. It affects foliage and fruit, causing dark water-soaked lesions with white mold growth under humid conditions. Can destroy a crop within days if untreated.",
    treatments: [
      { name: "Copper Fungicide", description: "Apply copper-based fungicide spray (e.g., Bordeaux mixture) to all affected areas. Repeat every 7–10 days.", urgency: "Immediate" },
      { name: "Remove Infected Parts", description: "Prune and dispose of all visibly infected leaves, stems and fruit in sealed bags. Do not compost.", urgency: "Immediate" },
      { name: "Improve Air Circulation", description: "Prune surrounding plants to improve airflow and reduce humidity levels around the crop.", urgency: "Within 48h" },
      { name: "Avoid Overhead Irrigation", description: "Switch to drip irrigation to keep foliage dry and reduce disease spread.", urgency: "This Week" }
    ]
  },
  {
    id: "corn-rust",
    name: "Corn Rust",
    emoji: "🌽",
    cropType: "Corn",
    cropEmoji: "🌽",
    diseaseName: "Common Rust",
    diseaseScientific: "P. sorghi",
    confidence: 94,
    severity: "Medium",
    description: "Common rust is caused by Puccinia sorghi, producing powdery orange-brown pustules on both leaf surfaces. Reduces photosynthesis and can cause significant yield loss, especially in young plants. Spreads via windborne spores.",
    treatments: [
      { name: "Triazole Fungicide", description: "Apply triazole-based fungicide (e.g., propiconazole) as soon as pustules appear. Apply before conditions worsen.", urgency: "Within 48h" },
      { name: "Scout Regularly", description: "Check fields weekly. Early detection and treatment is critical for controlling rust progression.", urgency: "This Week" },
      { name: "Plant Resistant Varieties", description: "In future seasons, select rust-resistant corn hybrids for better disease management.", urgency: "Preventive" }
    ]
  },
  {
    id: "grape-mildew",
    name: "Grape Mildew",
    emoji: "🍇",
    cropType: "Grape",
    cropEmoji: "🍇",
    diseaseName: "Powdery Mildew",
    diseaseScientific: "E. necator",
    confidence: 91,
    severity: "Medium",
    description: "Powdery mildew caused by Erysiphe necator (syn. Uncinula necator) is one of the most common grapevine diseases. White powdery coating appears on leaves, shoots, and berries, reducing fruit quality and vine vigor.",
    treatments: [
      { name: "Sulfur Fungicide", description: "Apply wettable sulfur or sulfur-containing fungicide. Do not apply when temperatures exceed 32°C.", urgency: "Within 48h" },
      { name: "Potassium Bicarbonate", description: "Spray potassium bicarbonate solution as an organic alternative to sulfur-based treatments.", urgency: "This Week" },
      { name: "Canopy Management", description: "Remove excess shoots and leaves to improve air circulation and light penetration in the canopy.", urgency: "This Week" }
    ]
  },
  {
    id: "apple-scab",
    name: "Apple Scab",
    emoji: "🍎",
    cropType: "Apple",
    cropEmoji: "🍎",
    diseaseName: "Apple Scab",
    diseaseScientific: "V. inaequalis",
    confidence: 96,
    severity: "High",
    description: "Apple scab is caused by Venturia inaequalis, a fungal pathogen that causes olive-green to black lesions on leaves and fruit. Severely infected fruit becomes cracked and unmarketable. It overwinters in fallen leaves.",
    treatments: [
      { name: "Captan Fungicide", description: "Apply captan fungicide at early green tip stage, before infection period. Continue on a 7-10 day schedule.", urgency: "Immediate" },
      { name: "Remove Fallen Leaves", description: "Rake and dispose of all fallen leaves to destroy overwintering spore sources.", urgency: "Immediate" },
      { name: "Mancozeb Treatment", description: "Apply mancozeb as a protective fungicide during the primary infection period in spring.", urgency: "Within 48h" }
    ]
  },
  {
    id: "potato-blight",
    name: "Potato Blight",
    emoji: "🥔",
    cropType: "Potato",
    cropEmoji: "🥔",
    diseaseName: "Late Blight",
    diseaseScientific: "P. infestans",
    confidence: 98,
    severity: "High",
    description: "Potato late blight, caused by Phytophthora infestans, was responsible for the Irish Famine. Dark water-soaked lesions appear on leaves with white sporulation on the underside. Tubers can be infected and rot during storage.",
    treatments: [
      { name: "Metalaxyl Fungicide", description: "Apply systemic fungicide containing metalaxyl or mefenoxam immediately. These penetrate plant tissue to stop spread.", urgency: "Immediate" },
      { name: "Haulm Destruction", description: "Destroy potato tops (haulm) before harvest to prevent tuber infection. Cut and remove all above-ground tissue.", urgency: "Immediate" },
      { name: "Improve Drainage", description: "Ensure good field drainage. Wet conditions promote late blight spread dramatically.", urgency: "Within 48h" }
    ]
  },
  {
    id: "healthy-leaf",
    name: "Healthy Leaf",
    emoji: "🌿",
    cropType: "General",
    cropEmoji: "🌿",
    diseaseName: "No Disease Detected",
    diseaseScientific: "Healthy Plant",
    confidence: 99,
    severity: "Healthy",
    description: "This leaf shows no signs of disease, pest damage, or nutritional deficiency. The plant appears healthy with good color, structure, and vigorous growth. Continue current management practices.",
    treatments: [
      { name: "Continue Current Practices", description: "Maintain current irrigation, fertilization, and pest management routines.", urgency: "Preventive" },
      { name: "Regular Monitoring", description: "Scout plants weekly to catch any issues early before they develop into serious problems.", urgency: "Preventive" }
    ]
  }
];

export const cropGuides = [
  {
    id: "tomato",
    name: "Tomato",
    emoji: "🍅",
    season: "Spring–Summer",
    growingDays: 75,
    waterNeeds: "High",
    sunNeeds: "Full Sun",
    soilPH: "6.0–6.8",
    commonDiseases: ["Late Blight", "Early Blight", "Bacterial Spot", "Fusarium Wilt"],
    preventionTips: [
      "Rotate crops — avoid planting tomatoes in the same spot for 3 years",
      "Water at the base, not overhead, to keep foliage dry",
      "Apply a layer of mulch to prevent soil splash onto leaves",
      "Remove lower leaves touching the soil",
      "Use copper fungicide preventively during humid weather"
    ],
    harvestTip: "Harvest when fruits are firm and fully colored. Tomatoes continue ripening off the vine at room temperature."
  },
  {
    id: "potato",
    name: "Potato",
    emoji: "🥔",
    season: "Spring",
    growingDays: 90,
    waterNeeds: "Medium",
    sunNeeds: "Full Sun",
    soilPH: "5.0–6.0",
    commonDiseases: ["Late Blight", "Early Blight", "Black Scurf", "Common Scab"],
    preventionTips: [
      "Plant certified, disease-free seed potatoes",
      "Hill soil around plants as they grow to prevent greening",
      "Ensure well-drained soil to prevent root rot",
      "Scout regularly for Colorado potato beetle",
      "Destroy all crop debris after harvest"
    ],
    harvestTip: "Harvest after vines die back. Cure potatoes in a dark, cool (10–15°C) place for 2 weeks before storage."
  },
  {
    id: "corn",
    name: "Corn (Maize)",
    emoji: "🌽",
    season: "Summer",
    growingDays: 80,
    waterNeeds: "High",
    sunNeeds: "Full Sun",
    soilPH: "5.8–6.8",
    commonDiseases: ["Common Rust", "Gray Leaf Spot", "Northern Corn Leaf Blight", "Smut"],
    preventionTips: [
      "Plant in blocks (not rows) for better pollination",
      "Apply nitrogen fertilizer when plants are knee-high",
      "Scout for corn borer egg masses on lower leaf surfaces",
      "Use resistant hybrids when available",
      "Rotate with soybeans to break pest and disease cycles"
    ],
    harvestTip: "Sweet corn is ready when silks turn brown and kernels squirt milky sap when punctured. Harvest in early morning."
  },
  {
    id: "grape",
    name: "Grape",
    emoji: "🍇",
    season: "Spring–Fall",
    growingDays: 150,
    waterNeeds: "Low",
    sunNeeds: "Full Sun",
    soilPH: "5.5–6.5",
    commonDiseases: ["Powdery Mildew", "Downy Mildew", "Botrytis Bunch Rot", "Black Rot"],
    preventionTips: [
      "Prune annually to maintain open canopy and airflow",
      "Train vines on a trellis to keep fruit off the ground",
      "Apply sulfur sprays preventively before disease pressure",
      "Remove mummified berries that harbor disease",
      "Avoid overhead irrigation — use drip systems"
    ],
    harvestTip: "Taste-test berries — sugar content and flavor are the best indicators of ripeness. Grapes don't ripen further after picking."
  },
  {
    id: "apple",
    name: "Apple",
    emoji: "🍎",
    season: "Spring–Fall",
    growingDays: 180,
    waterNeeds: "Medium",
    sunNeeds: "Full Sun",
    soilPH: "6.0–7.0",
    commonDiseases: ["Apple Scab", "Fire Blight", "Powdery Mildew", "Cedar Apple Rust"],
    preventionTips: [
      "Apply dormant oil spray before buds open each spring",
      "Thin fruit clusters to 1 apple per cluster for better size",
      "Remove and destroy fallen leaves to eliminate scab spores",
      "Prune out fire blight cankers 30cm below visible damage",
      "Plant resistant varieties when possible"
    ],
    harvestTip: "Apples are ready when they easily twist off the branch and seeds are dark brown. Store at 0–4°C."
  },
  {
    id: "wheat",
    name: "Wheat",
    emoji: "🌾",
    season: "Winter/Spring",
    growingDays: 120,
    waterNeeds: "Low",
    sunNeeds: "Full Sun",
    soilPH: "6.0–7.0",
    commonDiseases: ["Stripe Rust", "Fusarium Head Blight", "Septoria Leaf Blotch", "Powdery Mildew"],
    preventionTips: [
      "Use certified, treated seed to prevent soil-borne diseases",
      "Apply foliar fungicide at heading stage (Z39–Z65)",
      "Scout regularly for aphid colonies which vector viruses",
      "Rotate with non-host crops like canola or legumes",
      "Avoid excessive nitrogen which promotes disease and lodging"
    ],
    harvestTip: "Harvest at 13–15% moisture content. Test grain hardness — a fingernail should barely dent the kernel."
  },
  {
    id: "pepper",
    name: "Pepper",
    emoji: "🌶️",
    season: "Spring–Summer",
    growingDays: 80,
    waterNeeds: "Medium",
    sunNeeds: "Full Sun",
    soilPH: "6.0–6.8",
    commonDiseases: ["Bacterial Spot", "Mosaic Virus", "Phytophthora Blight"],
    preventionTips: [
      "Keep soil warm and transplant only after frost risk is fully past",
      "Use black plastic mulch to keep root temperatures warm",
      "Stake plants to keep heavy fruit off the soil",
      "Avoid handling wet plants to prevent viral spread",
      "Rotate with non-solanaceous crops every 2 years"
    ],
    harvestTip: "Green peppers can be harvested early; leave for full color for sweeter flavor. Bring pots indoors to overwinter before frost."
  },
  {
    id: "lettuce",
    name: "Lettuce",
    emoji: "🥬",
    season: "Spring/Fall",
    growingDays: 50,
    waterNeeds: "High",
    sunNeeds: "Partial Shade",
    soilPH: "6.0–7.0",
    commonDiseases: ["Downy Mildew", "White Mold", "Tipburn", "Sclerotinia Rot"],
    preventionTips: [
      "Sow thinly in rows — thin to 20cm apart when seedlings appear",
      "Water in early morning to dry leaves quickly",
      "Use shade cloth in hot summer months to prevent bolting",
      "Start fall crops in a shaded spot — germination fails above 27°C",
      "Clear all garden debris at the end of the season"
    ],
    harvestTip: "Harvest outer leaves continually for 'cut-and-come-again' production. Cut entire head if plant begins to bolt."
  }
];

export const cropCalendars = [
  {
    id: "tomato",
    name: "Tomato",
    emoji: "🍅",
    category: "Vegetable",
    waterNeeds: "High",
    temp: "18–29°C",
    notes: "Frost-sensitive. Start indoors 6–8 weeks before last frost. Transplant when night temps stay above 10°C.",
    phases: [
      { months: [0, 1], type: "sow", label: "Start indoors" },
      { months: [2, 3], type: "sow", label: "Transplant" },
      { months: [3, 4, 5, 6], type: "grow" },
      { months: [5, 6, 7, 8], type: "harvest" }
    ],
    tips: [
      { month: 0, tip: "Start seeds indoors under grow lights." },
      { month: 2, tip: "Harden off seedlings before transplanting." },
      { month: 5, tip: "Watch for early blight — apply fungicide preventively." },
      { month: 7, tip: "Pick tomatoes before full ripeness to avoid cracking in rain." }
    ]
  },
  {
    id: "potato",
    name: "Potato",
    emoji: "🥔",
    category: "Root Crop",
    waterNeeds: "Medium",
    temp: "7–21°C",
    notes: "Plant seed potatoes 2–4 weeks before last frost. Hill soil as plants grow. Harvest after vines die back.",
    phases: [
      { months: [1, 2], type: "sow", label: "Plant seed" },
      { months: [2, 3, 4, 5, 6], type: "grow" },
      { months: [6, 7, 8], type: "harvest" }
    ],
    tips: [
      { month: 1, tip: "Choose certified disease-free seed potatoes to prevent scab." },
      { month: 3, tip: "Begin hilling soil around stems when plants are 15cm tall." },
      { month: 6, tip: "Scout for Colorado beetle egg masses on leaf undersides." },
      { month: 7, tip: "Let vines die back fully before harvest for thicker skin." }
    ]
  },
  {
    id: "corn",
    name: "Corn (Maize)",
    emoji: "🌽",
    category: "Grain",
    waterNeeds: "High",
    temp: "15–35°C",
    notes: "Plant in blocks (4+ rows) for good pollination. Sow directly — corn doesn't transplant well.",
    phases: [
      { months: [2, 3], type: "sow", label: "Direct sow" },
      { months: [3, 4, 5, 6], type: "grow" },
      { months: [6, 7, 8], type: "harvest" }
    ],
    tips: [
      { month: 2, tip: "Wait until soil temperature is above 15°C before sowing." },
      { month: 4, tip: "Apply side-dress nitrogen fertilizer when plants reach knee height." },
      { month: 6, tip: "Check for corn borer damage inside the stalk." },
      { month: 7, tip: "Harvest sweet corn when silks turn brown and kernels squirt milky juice." }
    ]
  },
  {
    id: "grape",
    name: "Grape",
    emoji: "🍇",
    category: "Fruit Vine",
    waterNeeds: "Low",
    temp: "15–30°C",
    notes: "Established vines are perennial. Prune in late winter while dormant. Disease pressure is highest at flowering.",
    phases: [
      { months: [0, 1, 2], type: "dormant" },
      { months: [1, 2], type: "prune", label: "Prune" },
      { months: [2, 3, 4, 5, 6, 7, 8], type: "grow" },
      { months: [8, 9, 10], type: "harvest" },
      { months: [10, 11], type: "dormant" }
    ],
    tips: [
      { month: 1, tip: "Prune vines now while fully dormant — reduces disease risk." },
      { month: 3, tip: "Begin sulfur spray program for powdery mildew prevention." },
      { month: 5, tip: "Thin grape clusters for better air circulation and fruit size." },
      { month: 8, tip: "Taste-test berries — harvest when flavor and sugar are ideal." }
    ]
  },
  {
    id: "apple",
    name: "Apple",
    emoji: "🍎",
    category: "Fruit Tree",
    waterNeeds: "Medium",
    temp: "10–25°C",
    notes: "Most varieties need a pollinator tree. Apply dormant oil spray in late winter to smother overwintering pests.",
    phases: [
      { months: [0, 1], type: "dormant" },
      { months: [1, 2], type: "prune", label: "Prune + Spray" },
      { months: [2, 3, 4, 5, 6, 7, 8, 9], type: "grow" },
      { months: [8, 9, 10], type: "harvest" },
      { months: [10, 11], type: "dormant" }
    ],
    tips: [
      { month: 1, tip: "Apply dormant oil spray before buds swell — smothers scale and mite eggs." },
      { month: 3, tip: "Apply captan or sulfur fungicide at green tip to prevent scab." },
      { month: 5, tip: "Thin fruit clusters to 1 apple every 15–20cm for large fruit." },
      { month: 8, tip: "Harvest when apples twist off easily and seeds are dark brown." }
    ]
  },
  {
    id: "wheat",
    name: "Wheat",
    emoji: "🌾",
    category: "Grain",
    waterNeeds: "Low",
    temp: "3–25°C",
    notes: "Winter wheat sown in autumn, spring wheat in early spring. Apply fungicide at flag leaf and heading stages.",
    phases: [
      { months: [8, 9, 10], type: "sow", label: "Winter: Sow" },
      { months: [10, 11, 0, 1, 2, 3], type: "grow" },
      { months: [6, 7], type: "harvest" },
      { months: [2, 3], type: "sow", label: "Spring: Sow" }
    ],
    tips: [
      { month: 8, tip: "Use treated seed to prevent soil-borne smut and bunt." },
      { month: 2, tip: "Apply nitrogen top-dress as wheat breaks winter dormancy." },
      { month: 4, tip: "Apply fungicide at flag leaf stage (Z37–Z39) for best disease control." },
      { month: 6, tip: "Harvest at 13–15% grain moisture for best quality and storage." }
    ]
  },
  {
    id: "pepper",
    name: "Pepper",
    emoji: "🌶️",
    category: "Vegetable",
    waterNeeds: "Medium",
    temp: "18–32°C",
    notes: "Even more heat-sensitive than tomatoes. Start 8–10 weeks before last frost. Use black plastic mulch to warm soil.",
    phases: [
      { months: [1, 2], type: "sow", label: "Start indoors" },
      { months: [3, 4], type: "sow", label: "Transplant" },
      { months: [4, 5, 6, 7, 8], type: "grow" },
      { months: [6, 7, 8, 9], type: "harvest" }
    ],
    tips: [
      { month: 1, tip: "Pepper seeds germinate slowly — keep soil at 27°C for best results." },
      { month: 3, tip: "Don't transplant until soil is warm (18°C+) and frost risk is past." },
      { month: 6, tip: "Green peppers can be harvested early; leave for full color for sweeter flavor." },
      { month: 8, tip: "Bring potted peppers indoors before frost — they can overwinter as perennials." }
    ]
  },
  {
    id: "lettuce",
    name: "Lettuce",
    emoji: "🥬",
    category: "Leafy Green",
    waterNeeds: "High",
    temp: "7–20°C",
    notes: "Cool-season crop. Bolts (goes to seed) in heat. Sow again in late summer for a fall harvest.",
    phases: [
      { months: [1, 2], type: "sow", label: "Spring sow" },
      { months: [2, 3, 4], type: "grow" },
      { months: [3, 4, 5], type: "harvest" },
      { months: [6, 7], type: "sow", label: "Fall sow" },
      { months: [7, 8, 9], type: "harvest" }
    ],
    tips: [
      { month: 1, tip: "Sow thinly in rows — thin to 20cm apart when seedlings appear." },
      { month: 4, tip: "Harvest outer leaves continually for 'cut-and-come-again' production." },
      { month: 5, tip: "If lettuce starts to bolt, harvest immediately — it turns bitter." },
      { month: 7, tip: "Start fall lettuce in a shaded spot — germination fails above 27°C." }
    ]
  }
];

export const weatherAlerts = [
  {
    type: "warning",
    title: "High Humidity Alert",
    description: "Relative humidity above 85% forecast for the next 3 days. High blight and mildew risk.",
    affectedCrops: ["Tomato", "Potato", "Grape"],
    action: "Apply preventive copper or mancozeb fungicide spray today. Ensure adequate plant spacing for airflow."
  },
  {
    type: "danger",
    title: "Late Frost Warning",
    description: "Temperatures may drop below 2°C tonight. Risk of frost damage to tender crops.",
    affectedCrops: ["Tomato", "Corn", "Pepper", "Lettuce"],
    action: "Cover vulnerable plants with frost cloth or move containers indoors. Harvest ripe produce before nightfall."
  }
];

export const presetAssistantQuestions = [
  "How much should I water tomatoes?",
  "How do I control powdery mildew?",
  "What crops can I plant in fall?",
  "How do I prevent blight next season?",
  "How do I test my soil pH?",
  "How do I know when to harvest?"
];

export const assistantAnswers = {
  "how much should i water tomatoes?": `Tomatoes need **1 to 1.5 inches of water per week** (about 25-38 liters per square meter). 
- **Water deeply and infrequently** rather than splashing shallowly daily. This encourages a deep root system.
- **Water early in the morning** so that leaves dry off quickly to avoid fungal spores.
- **Water at the soil level** (drip irrigation is ideal). Overhead watering splashes soil fungi onto the lower leaves, causing Early and Late Blights.`,
  
  "how do i control powdery mildew?": `Powdery mildew appears as white, talcum powder-like spots on leaves.
- **Organic controls**: Spray with a mixture of **1 tablespoon baking soda + 1 teaspoon horticultural oil + 1 gallon of water** or potassium bicarbonate. Neem oil also works well.
- **Fungicides**: Apply sulfur or copper-based sprays during warm, humid conditions. *Note: Do not apply sulfur in temperatures exceeding 32°C to prevent leaf burn.*
- **Prevention**: Prune vines and choose resistant varieties to increase airflow and light penetration.`,
  
  "what crops can i plant in fall?": `Fall is excellent for **cool-season crops** as temperatures decrease:
- **Leafy greens**: Spinach, lettuce, kale, swiss chard (they taste sweeter after light frosts!).
- **Root vegetables**: Carrots, radishes, beets, turnips.
- **Allium family**: Garlic and shallots are planted in late autumn for harvest next summer.
- **Cole crops**: Broccoli, cabbage, cauliflower, brussels sprouts. Ensure planting 6-8 weeks before the first hard freeze.`,
  
  "how do i prevent blight next season?": `Blight spores (especially *P. infestans* and *A. solani*) overwinter in plant debris and soil.
1. **Sanitation**: Destroy all tomato and potato crop residues at the end of the season. *Do not compost them!*
2. **Crop Rotation**: Never plant tomatoes, potatoes, peppers, or eggplants in the same area for at least **3 years**.
3. **Certified Seed**: Only purchase certified disease-free potato tubers and seeds.
4. **Mulching & Pruning**: Apply a 2-3 inch layer of mulch to block spores in soil from splashing onto lower leaves, and prune lower branches.`,
  
  "how do i test my soil ph?": `Soil pH governs nutrient availability to your crop roots.
- **Home kits**: Mix a soil sample with testing powder and water in a tube. Read the color indicator.
- **DIY vinegar & baking soda test**: 
  - Collect soil, add vinegar. If it fizzes, soil is alkaline (pH > 7).
  - Collect soil, add water and baking soda. If it fizzes, soil is acidic (pH < 7).
- **Optimal adjustments**:
  - **Too Acidic (low pH)**: Add agricultural lime (calcium carbonate) or dolomite lime.
  - **Too Alkaline (high pH)**: Add elemental sulfur, aluminum sulfate, or organic compost.`,
  
  "how do i know when to harvest?": `Harvest indicators differ by crop type:
- **Tomatoes**: Fully colored, firm but yielding slightly to light pressure. They continue ripening off the vine if picked at the 'breaker' stage (showing first color).
- **Corn**: Silks turn dry and dark brown, kernels feel plump, and a punctured kernel squirts a milky (not clear) fluid.
- **Potatoes**: Let vines die back completely. Leave tubers in the ground for 10-14 days to cure and set a thick skin that resists rubbing off.
- **Lettuce**: Harvest leaves at 4-6 inches tall for cut-and-come-again, or harvest the full head before hot weather triggers bolting (which makes lettuce bitter).`
};
