/**
 * Portfolio content store for studio.subhash (Subhash Raut).
 * Edit entries here to update projects, process steps, skills, and timeline.
 */

window.PORTFOLIO_DATA = {
  profile: {
    studio: "studio.subhash",
    name: "Subhash Raut",
    role: "Architectural Designer & Final-Year B.Arch Candidate",
    school: "Pulchowk Campus, IOE · Tribhuvan University",
    location: "Kathmandu, Nepal",
    coordinates: "27°40′N · 85°19′E",
    timezone: "Asia/Kathmandu",
    email: "studio@subhashraut.com.np",
    instagram: "https://instagram.com/studio.subhash",
    instagramHandle: "@studio.subhash",
    availability: "Open for collaborations & internships · 2026–2027"
  },

  metrics: [
    { value: 6, suffix: "", label: "Selected Works", meta: "2024 – 2026" },
    { value: 3660, suffix: "m", label: "Highest Site Elevation", meta: "Upper Manang" },
    { value: 5, suffix: "", label: "Core Typologies", meta: "Thesis to Parametric" },
    { value: 2026, suffix: "", label: "B.Arch Thesis Cohort", meta: "Pulchowk Campus, IOE" }
  ],

  projects: [
    {
      id: "winter-refuge",
      index: "01",
      title: "The Winter Refuge",
      subtitle: "High-Altitude Passive Solar Sanctuary & Community Shelter",
      category: "Thesis",
      tags: ["Thesis", "Climate-Responsive", "Vernacular-Modern"],
      location: "Ngawal, Upper Manang, Nepal",
      coordinates: "28°39′N · 84°04′E",
      elevation: "3,660 m",
      year: 2026,
      area: 1420,
      areaLabel: "1,420 m²",
      status: "B.Arch Final Thesis",
      climate: "Sub-arctic Alpine (Cold Semi-Arid)",
      featured: true,
      heroSummary: "Passive-solar refuge anchored in dry-stone craft and thermal mass at 3,660 m.",
      cover: "Images/winter-refuge.jpg",
      coverAlt: "Exterior three-quarter perspective of The Winter Refuge built in dry stone and timber in Upper Manang",
      gallery: [
        {
          src: "Images/winter-refuge.jpg",
          caption: "01 — South facade with stepped dry-stone retaining terrace and recessed Trombe glazing.",
          alt: "Exterior perspective of The Winter Refuge in crisp alpine daylight"
        },
        {
          src: "Images/winter-refuge-interior.jpg",
          caption: "02 — Communal hearth room framing Annapurna II; rammed earth walls store afternoon solar heat.",
          alt: "Warm rammed-earth interior with sunken stone hearth and Himalayan mountain view"
        },
        {
          src: "Images/hero-banner.jpg",
          caption: "03 — Dusk threshold study illustrating sheltered lantern-like warmth against sub-zero twilight.",
          alt: "Wide golden-hour dusk view of the mountain refuge beneath snow-dusted peaks"
        }
      ],
      excerpt: "A climate-responsive mountain refuge bridging Manangi dry-stone vernacular masonry with passive-solar Trombe walls to sustain winter habitation at 3,660 m.",
      overview: [
        "Set on a south-facing agricultural terrace in Ngawal village, The Winter Refuge rethinks seasonal abandonment across the Upper Manang valley. Rather than importing energy-intensive mechanical systems, the architecture acts as a thermal battery calibrated to high-altitude solar radiation and biting katabatic valley winds.",
        "Programs step gently with the contour to minimize excavation while organizing public gathering around a wind-sheltered courtyard and hearth hall. Guest quarters, a seed-and-craft archive, and a winter clinic occupy the thermally buffered northern zone."
      ],
      climateStrategy: [
        "Low winter sun angles (~38° at solstice) penetrate deep across dark brushed slate floors and thick 450 mm rammed-earth interior partitions, charging thermal mass for slow nocturnal release.",
        "Triple-glazed south apertures paired with vented Trombe cavities harvest dry midday solar gain while northern masonry walls drop to minimal punched openings insulated with sheep wool and pine shuttering.",
        "Aerodynamic low-slung roof profiles shed wind pressure while capturing thin insulating snow blankets and channeling meltwater to cisterns."
      ],
      materials: [
        { name: "Dry-laid Manang Limestone", swatch: "#b8ae9f", note: "Local quarry · 600 mm outer wythe" },
        { name: "Stabilized Rammed Earth", swatch: "#a8876b", note: "High thermal mass core walls" },
        { name: "Weathered Himalayan Pine", swatch: "#8a684b", note: "Joinery, window boxes & soffits" },
        { name: "Brushed Dark Slate", swatch: "#4a4845", note: "Solar heat-absorbing interior floor" },
        { name: "Woven Tibetan Wool", swatch: "#d9cfbe", note: "Interior acoustics & insulation" }
      ],
      software: ["Rhino 3D", "Grasshopper", "Ladybug", "AutoCAD", "D5 Render", "Adobe Suite"],
      specs: {
        Typology: "Hospitality / Community Refuge",
        Site: "Ngawal Terrace, Upper Manang",
        Elevation: "3,660 m above sea level",
        "Built Area": "1,420 m² (2 stepped levels)",
        "Heating Strategy": "Passive Solar + Trombe + Hearth",
        "Orientation": "True South (±8°)"
      },
      deliverables: [
        "1:100 Masterplan & Contour Strategy",
        "Psychrometric Chart & Solar Radiation Audits",
        "Wall Section Details at 1:20 (Trombe + Roof)",
        "Physical Basswood & Plaster Sectional Model"
      ],
      diagramType: "passive-solar"
    },
    {
      id: "sports-complex",
      index: "02",
      title: "Multi-Level Sports Complex",
      subtitle: "Terracotta-Screened Civic Recreation Hub & Public Plaza",
      category: "Civic",
      tags: ["Civic", "Recreation", "Long-Span"],
      location: "Kathmandu, Nepal",
      coordinates: "27°41′N · 85°19′E",
      elevation: "1,350 m",
      year: 2026,
      area: 4850,
      areaLabel: "4,850 m²",
      status: "Studio IX · Design Development",
      climate: "Subtropical Highland (Monsoon-Influenced)",
      featured: true,
      heroSummary: "Stacked urban athletics hub shaded by vertical terracotta louvers and stepped civic plazas.",
      cover: "Images/sports-complex.jpg",
      coverAlt: "Multi-level sports complex with board-formed concrete cantilevers and vertical terracotta louver screens",
      gallery: [
        {
          src: "Images/sports-complex.jpg",
          caption: "01 — Public entry plinth lifting indoor courts above a porous brick neighborhood plaza.",
          alt: "Exterior afternoon daylight view of the multi-level sports complex"
        }
      ],
      excerpt: "Addressing Kathmandu's acute shortage of civic open space, this verticalized sports complex stacks courts, climbing walls, and community decks beneath breathable terracotta shading.",
      overview: [
        "Dense urban footprints rarely allow sprawling stadium complexes. By stacking regulation multi-sport courts vertically with staggered mezzanine viewing galleries, the building frees nearly 40% of the plot as a permeable civic plaza for informal morning exercise and weekend gatherings.",
        "Board-formed concrete cantilevers act simultaneously as structural transfer beams and rain-protective canopies during Kathmandu's intense monsoon months."
      ],
      climateStrategy: [
        "Parametrically rotated vertical terracotta louvers block glare on west-facing indoor courts while permitting natural diffused daylight and cross-ventilation.",
        "Translucent polycarbonate clerestories along the roof ridge equalize court illumination and exhaust buoyant warm air naturally via the stack effect.",
        "Permeable brick plaza paving channels monsoon runoff into an underground rainwater detention cistern beneath the basement court."
      ],
      materials: [
        { name: "Board-Formed Concrete", swatch: "#9f9a92", note: "Primary structural cantilevers" },
        { name: "Extruded Terracotta Louver", swatch: "#b06848", note: "Glare control & thermal veil" },
        { name: "Polycarbonate Clerestory", swatch: "#dce0dc", note: "Diffused north-south court light" },
        { name: "Local Kiln Brick Pavers", swatch: "#9c5c43", note: "Permeable stepped public plinth" }
      ],
      software: ["Rhino 3D", "Grasshopper", "Revit", "AutoCAD", "D5 Render", "Photoshop"],
      specs: {
        Typology: "Civic & Athletic Infrastructure",
        Site: "Urban Infill Plot, Kathmandu",
        "Built Area": "4,850 m² (4 levels + plaza)",
        "Clear Span": "32 m composite steel truss",
        "Public Plaza": "1,600 m² permeable ground",
        Capacity: "1,200 spectators"
      },
      deliverables: [
        "Long-Span Truss Framing & Core Diagrams",
        "Grasshopper Louver Daylight Optimization",
        "Egress & Universal Accessibility Study",
        "1:50 Facade Envelope Bay Detail"
      ],
      diagramType: "stack-ventilation"
    },
    {
      id: "lagan-conservation",
      index: "03",
      title: "Lagan Chowk Conservation",
      subtitle: "Adaptive Reuse & Urban Streetscape Regeneration",
      category: "Heritage",
      tags: ["Heritage", "Conservation", "Urban"],
      location: "Lagan Tol, Kathmandu, Nepal",
      coordinates: "27°42′N · 85°18′E",
      elevation: "1,342 m",
      year: 2026,
      area: 2600,
      areaLabel: "2,600 m²",
      status: "Conservation Studio · Documentation & Proposal",
      climate: "Subtropical Highland",
      featured: true,
      heroSummary: "Sensitive repair of Newari brick courtyards, carved timber bays, and historic stone spouts.",
      cover: "Images/conservation.jpg",
      coverAlt: "Restored traditional Newari courtyard with dachi appa brickwork, carved sal wood windows, and stone water spout",
      gallery: [
        {
          src: "Images/conservation.jpg",
          caption: "01 — Restored courtyard edge pairing original carved sal wood ankhijhyal frames with reversible steel ties.",
          alt: "Morning light inside the restored Lagan Chowk brick courtyard"
        }
      ],
      excerpt: "An architectural documentation and minimal-intervention adaptive reuse strategy for a living Newari courtyard precinct, balancing seismic resilience with living cultural memory.",
      overview: [
        "Lagan Chowk exemplifies the layered spatial intelligence of historic Kathmandu — interconnected bahals, resting arcades (phalcha), and community stone water spouts (hiti). Decades of piecemeal concrete additions had obscured daylight access and interrupted traditional drainage paths.",
        "Our proposal documents every surviving timber joint and masonry crack, introducing discreet, reversible lime-mortar repairs and slender dark-steel seismic ties rather than destructive reconstruction."
      ],
      climateStrategy: [
        "Traditional thick mud-and-brick envelopes maintain thermal inertia, keeping ground-floor workshops cool in summer and dry in winter.",
        "Restoring unpaved mortar joints and permeable telia brick courtyards revives natural groundwater recharge feeding the historic hiti spout.",
        "Clear daylight courtyards anchor passive cross-breezes through carved timber lattice windows (ankhijhyal) that preserve privacy."
      ],
      materials: [
        { name: "Dachi Appa Tapered Brick", swatch: "#9f4f3b", note: "Hand-molded veneer masonry" },
        { name: "Seasoned Sal Timber", swatch: "#543e30", note: "Carved windows & posts" },
        { name: "Lime-Surkhi Mortar", swatch: "#cfc4b2", note: "Breathable heritage repointing" },
        { name: "Chiseled Black Stone", swatch: "#474645", note: "Hiti spout & plinth thresholds" },
        { name: "Jhingati Clay Tiles", swatch: "#8a5a44", note: "Sloped interlocking roofscape" }
      ],
      software: ["AutoCAD", "Rhino 3D", "Photoshop", "InDesign", "Illustrator"],
      specs: {
        Typology: "Heritage Conservation & Urban Study",
        Site: "Lagan Tol Historic Core",
        "Study Area": "2,600 m² courtyard network",
        Period: "Malla–Shah layered fabric",
        "Intervention": "Reversible adaptive reuse",
        Focus: "Hiti hydrology & seismic craft"
      },
      deliverables: [
        "Measured Streetscape Elevations (1:50)",
        "Crack Mapping & Decay Inventory Atlas",
        "Hiti Recharge & Courtyard Drainage Plan",
        "Phased Community Restoration Guidelines"
      ],
      diagramType: "courtyard-light"
    },
    {
      id: "patan-residence",
      index: "04",
      title: "Patan Courtyard Residence",
      subtitle: "Minimalist Lime-Plaster & Reclaimed Timber Home",
      category: "Residential",
      tags: ["Residential", "Interior", "Minimalism"],
      location: "Patan, Lalitpur, Nepal",
      coordinates: "27°40′N · 85°19′E",
      elevation: "1,338 m",
      year: 2025,
      area: 310,
      areaLabel: "310 m²",
      status: "Concept & Interior Package",
      climate: "Subtropical Highland",
      featured: false,
      heroSummary: "Quiet earth-toned home centered around a sunken travertine room and leafy brick court.",
      cover: "Images/earth-residence.jpg",
      coverAlt: "Minimalist earth-toned living room with lime plaster walls, reclaimed wood beams, and courtyard doors",
      gallery: [
        {
          src: "Images/earth-residence.jpg",
          caption: "01 — Living hearth and sunken seating opening directly onto a planted brick micro-courtyard.",
          alt: "Earth-toned residential interior bathed in warm dappled afternoon light"
        }
      ],
      excerpt: "An introspective infill residence for a ceramicist family, sculpted from lime plaster, reclaimed beams, and muted stone around a quiet planted courtyard.",
      overview: [
        "Occupying a narrow 6.5-meter urban plot in Lalitpur, the residence turns inward away from street noise. A central pocket courtyard draws filtered light down through three stories, softening the transition between studio, dining, and private sleeping quarters.",
        "Every surface celebrates quiet imperfection — hand-troweled bone lime plaster, brushed travertine slabs, and salvaged beams showing decades of patina."
      ],
      climateStrategy: [
        "Sliding steel-and-glass courtyard pocket doors let the entire ground floor breathe as a semi-open veranda across spring and autumn.",
        "Deep overhead timber eaves shield interior stone floors from harsh zenith summer sun while admitting warm slanted winter light.",
        "Zero-VOC natural lime plasters passively regulate indoor humidity through Kathmandu's monsoon swings."
      ],
      materials: [
        { name: "Bone Lime Plaster", swatch: "#dfd7ca", note: "Hand-troweled matte wall finish" },
        { name: "Reclaimed Sal Beams", swatch: "#6b503b", note: "Ceiling structure & joinery" },
        { name: "Honed Travertine", swatch: "#c6b9a5", note: "Sunken conversation plinth" },
        { name: "Oatmeal Belgian Linen", swatch: "#e7e0d4", note: "Upholstery & soft drapery" },
        { name: "Blackened Steel", swatch: "#2c2b29", note: "Slender sliding aperture frames" }
      ],
      software: ["Rhino 3D", "AutoCAD", "D5 Render", "Photoshop"],
      specs: {
        Typology: "Private Residence & Interior",
        Site: "Narrow Infill Plot, Lalitpur",
        "Built Area": "310 m² (3 levels)",
        "Plot Width": "6.5 m × 18 m",
        "Light Well": "22 m² planted courtyard",
        Scope: "Architecture + Millwork"
      },
      deliverables: [
        "Interior Elevation & Millwork Drawings",
        "Material Sample Board & Finish Schedule",
        "Daylight & Dappled Shadow Mood Renders",
        "Custom Lighting & Stone Joinery Details"
      ],
      diagramType: "courtyard-light"
    },
    {
      id: "sankhu-library",
      index: "05",
      title: "Sankhu Timber Library",
      subtitle: "Community Reading Room & Civic Knowledge Commons",
      category: "Civic",
      tags: ["Civic", "Timber", "Cultural"],
      location: "Sankhu, Kathmandu Valley",
      coordinates: "27°43′N · 85°27′E",
      elevation: "1,385 m",
      year: 2025,
      area: 780,
      areaLabel: "780 m²",
      status: "Competition Entry · Shortlisted",
      climate: "Subtropical Highland",
      featured: false,
      heroSummary: "Warm brick plinth topped by a luminous waffle-timber reading canopy.",
      cover: "Images/community-library.jpg",
      coverAlt: "Contemporary timber-frame community library with waffle ceiling and soft clerestory daylight",
      gallery: [
        {
          src: "Images/community-library.jpg",
          caption: "01 — Main double-height reading room framed beneath an acoustic timber waffle ceiling.",
          alt: "Warm sunlit interior of Sankhu Timber Library reading room"
        }
      ],
      excerpt: "A post-earthquake civic anchor combining a heavy local brick plinth with a lightweight, seismically resilient laminated timber waffle roof.",
      overview: [
        "Designed as a quiet counterpoint to Sankhu's bustling bazaar street, the library organizes noisy children's workshops and archive stacks along the solid brick lower level while lifting a calm, column-free timber reading room toward distant hill views.",
        "The modular timber grid doubles as acoustic baffling, integrated bookshelf rhythm, and soft daylight diffuser."
      ],
      climateStrategy: [
        "Continuous perimeter clerestory glazing delivers uniform glare-free reading light (350–450 lux) without relying on daytime artificial lighting.",
        "Deep roof overhangs shelter upper timber cladding from direct monsoon rainfall while enhancing seismic lateral stability.",
        "Low thermal-conductivity timber soffits keep the reading room perceptibly warmer on crisp winter mornings."
      ],
      materials: [
        { name: "Engineered Pine Waffle", swatch: "#c9a579", note: "Modular roof & acoustic ceiling" },
        { name: "Handmade Brick Plinth", swatch: "#9f5a40", note: "Grounded civic base & stairs" },
        { name: "White Oak Reading Tables", swatch: "#b89670", note: "Custom local carpentry" },
        { name: "Brushed Brass Accents", swatch: "#b89a56", note: "Low-glare desk lamps & pulls" }
      ],
      software: ["Rhino 3D", "Revit", "D5 Render", "Illustrator", "InDesign"],
      specs: {
        Typology: "Cultural / Public Library",
        Site: "Sankhu Heritage Edge",
        "Built Area": "780 m² (2 levels)",
        "Roof Module": "1.2 m × 1.2 m timber grid",
        "Seating": "140 readers + archive",
        Recognition: "Shortlisted Entry"
      },
      deliverables: [
        "Modular Timber Joinery Axonometric",
        "Acoustic & Daylight Distribution Diagrams",
        "Interior Reading Room Perspectives",
        "Competition Monograph Sheets"
      ],
      diagramType: "stack-ventilation"
    },
    {
      id: "chobhar-pavilion",
      index: "06",
      title: "Chobhar Diagrid Pavilion",
      subtitle: "Parametric Bent-Bamboo & Steel Gridshell Study",
      category: "Parametric",
      tags: ["Parametric", "Grasshopper", "Pavilion"],
      location: "Kirtipur / Chobhar Ridge",
      coordinates: "27°39′N · 85°17′E",
      elevation: "1,310 m",
      year: 2024,
      area: 185,
      areaLabel: "185 m²",
      status: "Computational Design Lab",
      climate: "Subtropical Highland",
      featured: false,
      heroSummary: "Algorithmically tuned bamboo-and-steel shell filtering morning valley light.",
      cover: "Images/parametric-pavilion.jpg",
      coverAlt: "Sculptural parametric diagrid pavilion made of bent bamboo and charcoal steel joints in misty terraced landscape",
      gallery: [
        {
          src: "Images/parametric-pavilion.jpg",
          caption: "01 — Doubly curved gridshell casting shifting geometric shadows across the brushed-concrete plinth.",
          alt: "Parametric bent-bamboo diagrid pavilion in misty valley hills"
        }
      ],
      excerpt: "A Grasshopper and Kangaroo physics experiment exploring how rapid-renewable Nepalese bamboo can achieve expressive double curvature with standardized steel nodes.",
      overview: [
        "Developed during a computational design studio at Pulchowk Campus, the pavilion tests minimal-waste bending-active geometry. Starting from a flat hexagonal-triangulated grid, Kangaroo form-finding optimizes shell curvature for compression while limiting member torsion to realistic bamboo bend radii.",
        "Every unique intersection node is exported automatically with laser-cut numbering tags, turning digital complexity into straightforward local craft assembly."
      ],
      climateStrategy: [
        "Open diagrid permeability allows monsoon valley breezes to pass effortlessly with dramatically reduced uplift wind loads.",
        "Variable strip density along the south-west shoulder blocks intense afternoon glare while staying visually open toward the Kathmandu Valley horizon.",
        "Elevated perimeter concrete edge seats visitors while protecting soil drainage across the terraced park."
      ],
      materials: [
        { name: "Treated Laminated Bamboo", swatch: "#b89660", note: "Primary bending-active laths" },
        { name: "Matte Charcoal Steel Nodes", swatch: "#363532", note: "CNC bolted hub connectors" },
        { name: "Brushed Pale Concrete", swatch: "#cfc9be", note: "Minimal ring plinth & deck" }
      ],
      software: ["Rhino 3D", "Grasshopper", "Kangaroo", "D5 Render", "Illustrator"],
      specs: {
        Typology: "Experimental Pavilion / Research",
        Site: "Chobhar Terraced Park",
        "Footprint": "185 m² covered canopy",
        "Max Span": "16.4 m clear arch",
        "Unique Nodes": "148 tagged steel hubs",
        Method: "Form-found bending-active grid"
      },
      deliverables: [
        "Grasshopper Definition & Kangaroo Solver",
        "Member Curvature Heat-Map Analysis",
        "Numbered Node Fabrication Schedule",
        "1:25 Laser-Cut Structural Study Model"
      ],
      diagramType: "passive-solar"
    }
  ],

  processSteps: [
    {
      num: "01",
      title: "Site & Context Reading",
      summary: "Every project begins on the ground — mapping solar arcs, wind corridors, craft traditions, local stone and brick yards, and quiet human rituals before drawing a single wall.",
      deliverables: ["Topographic & Contour Audit", "Vernacular Material Survey", "Ethnographic Field Sketches"],
      tools: "Field Notes · GIS · AutoCAD",
      metricLabel: "Typical Phase",
      metricValue: "2 – 3 Weeks"
    },
    {
      num: "02",
      title: "Climate & Passive Analysis",
      summary: "Instead of treating mechanical systems as an afterthought, geometry is shaped directly by psychrometric data, daylight autonomy, thermal mass storage, and monsoon hydrology.",
      deliverables: ["Solar Radiation & Shadow Studies", "Psychrometric Strategy Matrix", "Natural Ventilation Diagrams"],
      tools: "Ladybug · Grasshopper · Rhino",
      metricLabel: "Comfort Target",
      metricValue: "Passive-First"
    },
    {
      num: "03",
      title: "Materiality & Section Craft",
      summary: "Architecture is experienced at the joint where timber meets stone or daylight grazes lime plaster. Large-scale wall sections resolve enclosure, drainage, and tactile warmth together.",
      deliverables: ["1:20 Envelope Wall Sections", "Tactile Material Sample Boards", "Acoustic & Thermal Layering"],
      tools: "AutoCAD · Revit · Physical Models",
      metricLabel: "Detail Scale",
      metricValue: "1:5 – 1:25"
    },
    {
      num: "04",
      title: "Parametric Iteration",
      summary: "Computational workflows test facade louver angles, structural shell curvature, and spatial daylight ratios rapidly — pairing algorithmic precision with human intuition.",
      deliverables: ["Adaptive Louver Scripting", "Bending-Active Form Finding", "Fabrication Cut-Sheet Automation"],
      tools: "Grasshopper · Kangaroo · Rhino 3D",
      metricLabel: "Iterations Tested",
      metricValue: "50+ Variants"
    },
    {
      num: "05",
      title: "Atmosphere & Visual Narrative",
      summary: "Final drawings and renders prioritize calm, honest daylight and lived stillness — communicating how a room actually feels at dawn, mid-winter noon, and dusk.",
      deliverables: ["Physically-Based Lighting Renders", "Editorial Monograph Layouts", "Exhibition Pin-Up Boards"],
      tools: "D5 Render · Photoshop · InDesign",
      metricLabel: "Output Quality",
      metricValue: "Monograph Ready"
    }
  ],

  skillGroups: {
    "Modeling & BIM": [
      { name: "Rhino 3D", level: 94, note: "Surface, SubD & architectural massing" },
      { name: "AutoCAD", level: 92, note: "Working drawings & heritage surveys" },
      { name: "Revit", level: 78, note: "BIM documentation & schedules" },
      { name: "SketchUp", level: 84, note: "Rapid spatial & interior studies" }
    ],
    "Parametric & Climate": [
      { name: "Grasshopper", level: 86, note: "Responsive facades & generative grids" },
      { name: "Ladybug Tools", level: 80, note: "Radiation, daylight & wind roses" },
      { name: "Kangaroo Physics", level: 74, note: "Form-finding shells & canopies" }
    ],
    "Visualization": [
      { name: "D5 Render", level: 93, note: "Atmosphere, foliage & real-time light" },
      { name: "Lumion / Enscape", level: 82, note: "Walkthroughs & rapid client studies" },
      { name: "Physical Modelmaking", level: 88, note: "Basswood, plaster & laser-cut craft" }
    ],
    "Editorial & Graphics": [
      { name: "Adobe Photoshop", level: 91, note: "Post-production & atmospheric collage" },
      { name: "Adobe InDesign", level: 89, note: "Monographs, portfolios & thesis books" },
      { name: "Adobe Illustrator", level: 90, note: "Exploded axons & analytical diagrams" }
    ]
  },

  timeline: [
    {
      year: "2026",
      role: "Final-Year B.Arch Thesis",
      org: "Pulchowk Campus, IOE · Tribhuvan University",
      detail: "Researching passive-solar dry-stone sanctuaries in Upper Manang (3,660 m). Integrating thermal mass modeling, local masonry craft, and year-round community resilience."
    },
    {
      year: "2025",
      role: "Architectural Intern",
      org: "Kathmandu Design Practice",
      detail: "Contributed to earth-toned residential interiors, measured drawings, millwork detailing, and D5 Render visualization packages across three Lalitpur commissions."
    },
    {
      year: "2025",
      role: "Heritage Documentation Fellow",
      org: "Kathmandu Valley Conservation Workshop",
      detail: "Led measured elevation drafting and timber decay mapping for traditional Newari courtyard facades and stone water spouts around Lagan Tol."
    },
    {
      year: "2024",
      role: "Computational Design Lab",
      org: "Pulchowk Campus Studio",
      detail: "Explored parametric bamboo gridshells using Grasshopper and Kangaroo, culminating in a 1:25 structural study model exhibited at the annual Architecture Showcase."
    }
  ],

  recognition: [
    { year: "2026", title: "Featured Thesis Research — High-Altitude Passive Design", meta: "IOE Annual Exhibition" },
    { year: "2025", title: "Shortlisted Entry — Sankhu Community Library", meta: "Valley Civic Design Competition" },
    { year: "2024", title: "Best Parametric Study Model", meta: "Pulchowk Architecture Showcase" },
    { year: "2023", title: "Measured Drawing Commendation — Newari Timber Joinery", meta: "Heritage Field Archive" }
  ]
};
