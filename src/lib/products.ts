// Product data is now using local public images

export type Product = {
  id: string;
  name: string;
  tamil?: string;
  category: string;
  priceUSD: number; // per Kg, mid-range
  priceRange?: string; // e.g. "0.48 - 0.96"
  image: string;
  description: string;
  unit?: string; // short unit label, defaults to "Kg"
  unitLong?: string; // long unit label, defaults to "Kilograms (Kg)"
  details?: ProductDetails; // optional rich detail content for the product page
};

export type ProductDetails = {
  overview: string[];
  highlights?: string[];
  inTheBox?: string[];
  specifications?: { label: string; value: string }[];
  care?: { title: string; text: string }[];
  note?: string;
};

export const PRODUCTS: Product[] = [
  { id: "avuri", name: "Premium Senna Leaves (Avuri) - Sun Dried", category: "Leaves", priceUSD: 12.99, priceRange: "11.50 - 14.50", image: "/products/WhatsApp Image 2026-06-09 at 3.38.41 PM (1).jpeg", description: "Grade-A Senna leaves sourced from the arid regions of Tirunelveli. Rich in sennosides, naturally processed to preserve its gentle digestive cleansing properties. Perfect for herbal tea blends." },
  { id: "moringa-leaves", name: "Wild-Harvested Moringa Oleifera Leaves", category: "Leaves", priceUSD: 19.50, priceRange: "17.00 - 22.00", image: "/products/WhatsApp Image 2026-06-09 at 3.38.45 PM (1).jpeg", description: "Superfood grade Moringa leaves, triple-washed and shade-dried to retain vibrant green color and high nutrient density. Contains 90+ nutrients and 46 antioxidants." },
  { id: "thuthi", name: "Kalachikai Premium Seeds", category: "Seeds", priceUSD: 11.99, priceRange: "10.50 - 13.50", image: "/products/WhatsApp Image 2026-06-09 at 3.38.42 PM (1).jpeg", description: "Premium whole Caesalpinia Bonduc seeds, meticulously sourced for their therapeutic potency. Renowned in traditional Siddha and Ayurvedic medicine for supporting hormonal balance (PCOS support) and metabolic health. Triple-graded to ensure the highest purity and bioactive content." },
  { id: "flex-seed", name: "Arasa Vidhai powder / Peepal / Aswatha seeds", category: "Seeds", priceUSD: 16.20, priceRange: "14.50 - 18.00", image: "/products/WhatsApp Image 2026-06-09 at 3.38.42 PM.jpeg", description: "Pure ground Arasa Vidhai (Peepal seeds), highly valued in Ayurveda for supporting reproductive health, hormonal balance, and overall vitality. Naturally processed to preserve its bioactive compounds." },
  { id: "sathakuppai", name: "Organic Thuthi Leaves (Abutilon Indicum)", category: "Leaves", priceUSD: 11.99, priceRange: "10.50 - 13.50", image: "/products/WhatsApp Image 2026-06-09 at 3.38.45 PM (2).jpeg", description: "Premium Organic Thuthi leaves, also known as Indian Mallow. Highly valued in Siddha medicine for its soothing and anti-inflammatory properties. Traditionally used for hemorrhoid (piles) relief, digestive health, and respiratory support." },
  { id: "vasambu", name: "Hand-Graded Vasambu (Sweet Flag) Rhizome", category: "Roots", priceUSD: 24.99, priceRange: "21.50 - 28.50", image: "/products/WhatsApp Image 2026-06-09 at 3.38.46 PM (2).jpeg", description: "Aged Sweet Flag rhizomes, carefully sliced and dried. Known for its distinct woody aroma and traditional use in boosting immunity and digestive health in infants." },
  { id: "marikolunthu", name: "Flax seed", category: "Seeds", priceUSD: 18.80, priceRange: "16.50 - 21.00", image: "/products/WhatsApp Image 2026-06-09 at 3.38.46 PM.jpeg", description: "Premium triple-cleaned brown flax seeds, rich in Omega-3 fatty acids, dietary fiber, and lignans. Ideal for supporting heart health, digestive wellness, and as a nutrient-dense addition to daily diets." },
  { id: "vettiver", name: "Premium Vettiver (Khus) Roots - Cooling Grade", category: "Roots", priceUSD: 31.50, priceRange: "28.00 - 35.00", image: "/products/WhatsApp Image 2026-06-09 at 3.38.41 PM.jpeg", description: "Deep-earth Vetiver roots, intensely fragrant. Naturally cooling and grounding. Ideal for making traditional cooling screens, root-infused water, and aromatherapy extracts." },
  { id: "vallarai", name: "Sana patti Senna Leaves", category: "Leaves", priceUSD: 19.50, priceRange: "17.00 - 22.00", image: "/products/WhatsApp Image 2026-06-09 at 3.38.45 PM.jpeg", description: "Premium dried Cassia angustifolia leaves, traditionally known as Sana Patti. Highly recognized in Ayurvedic medicine for its natural laxative and detoxifying properties. Expertly harvested and shade-dried to maintain peak sennoside content for digestive wellness." },
  { id: "poolankilangu", name: "Dried Drumstick Flowers", category: "Flowers", priceUSD: 31.00, priceRange: "28.00 - 35.00", image: "/products/WhatsApp Image 2026-06-09 at 3.38.44 PM (2).jpeg", description: "Premium, shade-dried Moringa oleifera blossoms. Often called a hidden superfood, these delicate petals are rich in Vitamin C, potassium, and antioxidants. Traditionally used for immune support, reducing body heat, and enhancing metabolic wellness." },
  { id: "kalachikai", name: "Rare White Turmeric (Poolankilangu) Roots", category: "Roots", priceUSD: 19.99, priceRange: "17.50 - 22.50", image: "/products/WhatsApp Image 2026-06-09 at 3.38.41 PM (2).jpeg", description: "Premium Curcuma zedoaria rhizomes. Renowned for their floral-mango aroma and skin-brightening properties. Unlike yellow turmeric, it doesn't stain. A staple in traditional Ayurvedic beauty rituals for acne control, evening skin tone, and deep detoxification." },
  { id: "rose-petal", name: "Dried Damask Rose Petals - Culinary Grade", category: "Flowers", priceUSD: 34.50, priceRange: "30.00 - 40.00", image: "/products/WhatsApp Image 2026-06-09 at 3.38.42 PM (2).jpeg", description: "Fragrant sun-dried Damask petals. Retains natural oils and crimson hue. Edible grade, perfect for gourmet tea, herbal infusions, desserts, and organic skincare formulations." },
  { id: "karpoga-arisi", name: "Karpoga Arisi (Bavanchi) - Purity Guaranteed", category: "Seeds", priceUSD: 18.40, priceRange: "16.00 - 21.50", image: "/products/WhatsApp Image 2026-06-09 at 3.38.43 PM.jpeg", description: "Premium Psoralea Corylifolia seeds. Highly valued for supporting healthy skin pigmentation and dermatological wellness. Sourced from organic-certified farms." },
  { id: "moringa-seed", name: "Moringa Oleifera PKM-1 Transformation Seeds", category: "Seeds", priceUSD: 38.00, priceRange: "34.00 - 42.00", image: "/products/WhatsApp Image 2026-06-09 at 3.38.43 PM (1).jpeg", description: "High-germination PKM-1 variety seeds. Dual purpose: ideal for establishing high-yield plantations or for natural water flocculation and clarification applications." },
  { id: "ashwagandha", name: "Premium Ashwagandha (Amukkiran) Roots", category: "Roots", priceUSD: 42.50, priceRange: "38.50 - 48.00", image: "/products/WhatsApp Image 2026-06-09 at 3.38.46 PM (3).jpeg", description: "Select-grade Withania Somnifera roots. Harvested at peak maturity to ensure maximum withanolide concentration. The ultimate adaptogen for stress management and vitality." },
  { id: "hibiscus", name: "Whole Dried Red Hibiscus Rosa-Sinensis Flowers", category: "Flowers", priceUSD: 28.80, priceRange: "25.00 - 32.50", image: "/products/WhatsApp Image 2026-06-09 at 3.38.44 PM.jpeg", description: "Botonically pure dried hibiscus blossoms. Rich in Vitamin C and AHA acids. Perfect for strengthening hair follicles or brewing vibrant, antioxidant-rich ruby herbal tea." },
  { id: "kanda-thippili", name: "Premium Kanda Thippili (Long Pepper) Catkins", category: "Spices", priceUSD: 44.00, priceRange: "40.00 - 48.00", image: "/products/WhatsApp Image 2026-06-09 at 3.38.44 PM (1).jpeg", description: "High-pungency Piper Longum spikes. Expertly harvested and sun-cured. Known for its powerful bio-enhancing properties and use in traditional digestive and respiratory tonics." },
  { id: "moringa-flower", name: "Delicate Organic Moringa Flowers (Dried)", category: "Flowers", priceUSD: 31.00, priceRange: "28.00 - 35.00", image: "/products/WhatsApp Image 2026-06-09 at 3.38.43 PM (2).jpeg", description: "Rare dried moringa blossoms. A subtle, honey-like aroma with potent health benefits. Rich in potassium and calcium. A unique addition to nutritional wellness products." },
  { id: "lentils-red-beans", name: "Premium Assorted Lentils & Red Beans", category: "Seeds", priceUSD: 14.50, priceRange: "12.50 - 16.50", image: "/products/lentils-red-beans-portioned-into-glass-bowls-pile-straw-marble-surface.jpg", description: "Farm-fresh assortment of split yellow lentils, whole brown lentils, and nutrient-rich red beans. Naturally sun-dried and triple-cleaned for purity, offering high plant-based protein, dietary fiber, and essential minerals for wholesome everyday cooking." },
  {
    id: "money-plant-combo-self-watering",
    name: "Money Plant Combo (Set of 4) with Self-Watering Pots",
    category: "Plants",
    priceUSD: 14.99,
    unit: "Combo",
    unitLong: "Combo (4 Plants + 4 Pots)",
    image: "/products/money-plant-combo-self-watering-pots.jpg",
    description: "A lush set of four live Money Plant (Pothos) varieties - Green, Golden, Neon and Marble Queen - each potted in a modern grey self-watering planter with a transparent water reservoir. Low maintenance, air-purifying and perfect for homes, offices and gifting.",
    details: {
      overview: [
        "Bring instant greenery to any corner with our Money Plant Combo - four of the most loved Pothos (Epipremnum aureum) varieties, hand-picked from healthy nursery stock and delivered ready to display. Each plant arrives well-rooted in a nutrient-rich potting mix, so there is no repotting required on arrival.",
        "Every plant sits in a stylish matte-grey self-watering pot with a clear bottom reservoir. A cotton wick draws water up to the roots only when the soil needs it, preventing both over-watering and drying out. The transparent base lets you see the water level at a glance - simply top up every 7-10 days.",
        "Money Plants are celebrated in Vastu and Feng Shui as symbols of prosperity, good fortune and positive energy. Beyond the symbolism, they are proven indoor air purifiers, helping to reduce common household toxins while thriving in low to bright indirect light - making them ideal for beginners and busy plant parents alike.",
      ],
      highlights: [
        "4 distinct Pothos varieties for a vibrant mix of green, gold, neon and white-variegated foliage",
        "Self-watering pots with transparent reservoir - water just once every 7-10 days",
        "Natural air purifier - helps filter indoor air pollutants",
        "Thrives in low to bright indirect light; perfect for desks, shelves and living rooms",
        "Considered lucky in Vastu & Feng Shui - a thoughtful housewarming or corporate gift",
        "Arrives fully potted and ready to display - no soil or repotting needed",
      ],
      inTheBox: [
        "1 x Green Money Plant (Epipremnum aureum)",
        "1 x Golden Money Plant (Golden Pothos)",
        "1 x Neon Money Plant (Neon Pothos)",
        "1 x Marble Queen / N'Joy Money Plant (White variegated)",
        "4 x Grey self-watering pots with clear water reservoirs & wicks",
      ],
      specifications: [
        { label: "Botanical Name", value: "Epipremnum aureum (Pothos)" },
        { label: "Common Name", value: "Money Plant / Devil's Ivy" },
        { label: "Quantity", value: "4 live plants + 4 pots" },
        { label: "Plant Height", value: "Approx. 15 - 25 cm (6 - 10 in) incl. pot" },
        { label: "Pot Size", value: "Approx. 4 in (10 cm) diameter" },
        { label: "Pot Material", value: "Durable BPA-free plastic, matte grey with transparent base" },
        { label: "Light", value: "Low to bright indirect light" },
        { label: "Watering", value: "Refill reservoir every 7 - 10 days" },
        { label: "Maintenance", value: "Very easy - beginner friendly" },
        { label: "Ideal For", value: "Home, office desk, balcony (shaded), gifting" },
      ],
      care: [
        { title: "Light", text: "Place in bright, indirect light. Variegated varieties (Golden, Marble Queen) keep stronger colour with more light; avoid harsh direct afternoon sun which can scorch leaves." },
        { title: "Water", text: "Fill the clear reservoir and let the wick do the work. Refill when the reservoir is nearly empty (roughly every 7-10 days). Once a month, water the soil from the top to flush out salts." },
        { title: "Feeding", text: "Feed with a diluted liquid organic fertiliser or vermicompost tea once a month during spring and summer. Pause feeding in winter." },
        { title: "Pruning", text: "Trim long vines just above a leaf node to encourage bushier growth. The cuttings root easily in water - grow more plants for free!" },
        { title: "Temperature", text: "Prefers 18 - 32 °C (65 - 90 °F). Keep away from cold drafts and air-conditioner vents." },
      ],
      note: "Live plants are natural products - size, leaf colour and variegation may vary slightly from the image. Pothos is mildly toxic if ingested; keep out of reach of pets and small children. International shipping of live plants is subject to destination phytosanitary rules - please enquire before ordering outside India.",
    },
  },
  { id: "five-seed-mix", name: "Organic Five-Seed Superfood Mix", category: "Seeds", priceUSD: 16.50, priceRange: "14.50 - 18.50", image: "/products/five-seed-mix.jpg", description: "Nutrient-dense blend of raw pumpkin seeds, sunflower seeds, brown flax seeds, white sesame seeds, and chia seeds. Triple-cleaned and naturally sun-dried to preserve omega-3 fatty acids, plant protein, dietary fiber, and essential minerals. Ideal for daily snacking, smoothies, and healthy baking." },
  { id: "money-plant-neon-self-watering", name: "Money Plant Neon (Small) with Self-Watering Pot", category: "Plants", priceUSD: 6.99, unit: "Pot", unitLong: "1 Live Plant + Self-Watering Pot", image: "/products/money-plant-neon-self-watering.jpg", description: "Vibrant Neon Money Plant (Epipremnum aureum 'Neon') in a compact self-watering pot. Features bright chartreuse-green heart-shaped foliage that thrives in low to bright indirect indoor light with minimal maintenance." },
  { id: "seedling-coir-pot", name: "Organic Herb Seedling in Biodegradable Coir Pot", category: "Plants", priceUSD: 250, unit: "Pot", unitLong: "1 Live Seedling + Biodegradable Coir Pot", image: "/products/seedling-coir-pot.jpg", description: "Healthy, nursery-grown organic herb seedling rooted in an eco-friendly, biodegradable coconut coir pot. Ready for direct transplanting into your garden or larger planter without root disturbance." },
  { id: "untreated-spinach-seeds", name: "Untreated Spinach Seeds (Home Gardening)", category: "Seeds", priceUSD: 9.99, priceRange: "8.50 - 11.50", unit: "Pack", unitLong: "1 Seed Pack", image: "/products/untreated-spinach-seeds.jpg", description: "Premium quality untreated spinach seeds for home gardening. High-germination, high-yielding, and disease-resistant variety, ideal for growing fresh, nutrient-rich spinach leaves in kitchen gardens, pots, or raised beds." },
  { id: "assorted-grains-seeds", name: "Assorted Organic Grains & Seeds Mix", category: "Seeds", priceUSD: 15.50, priceRange: "13.50 - 17.50", image: "/products/assorted-grains-seeds.jpg", description: "Wholesome assortment of nutrient-rich whole grains and seeds including wheat, flax seeds, poppy seeds, barley, millet, and corn. Naturally cleaned and sun-dried to preserve dietary fiber, plant protein, and essential minerals." },
];


export const CATEGORIES = ["All", "Leaves", "Seeds", "Roots", "Flowers", "Spices", "Plants"] as const;
