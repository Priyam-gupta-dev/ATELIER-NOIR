/* ==========================================================================
   ATELIER NOIR — Data-Driven Studio Application (app.js)
   - 6 Hero Slides with transitions, controls, dots & swipe
   - All 6 Projects with dedicated 6-image galleries (no shared gallery)
   - Before / After Comparison Slider for all 6 Projects
   - View Project Syncs Before / After Slider & Persists Both in URL Hash
   - Live Formspree Integration (https://formspree.io/f/mljnwnjr)
   ========================================================================== */
(() => {
    const FORMSPREE_ENDPOINT = "https://formspree.io/f/mljnwnjr";

    // ------------------------------------------------------------------------
    // 1. STUDIO DATA (6 Hero Slides, 6 Individual Galleries, 6 Before/Afters)
    // ------------------------------------------------------------------------
    const HERO_SLIDES = [
        {
            src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
            alt: "Hero 01 — The Solstice Residence sunlit living hall in Gurugram",
            caption: "01 / 06 · The Solstice Residence — Gurugram",
        },
        {
            src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80",
            alt: "Hero 02 — The Monochrome House minimalist salon in New Delhi",
            caption: "02 / 06 · The Monochrome House — New Delhi",
        },
        {
            src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",
            alt: "Hero 03 — The Earth & Oak Studio collaborative interior in Noida",
            caption: "03 / 06 · The Earth & Oak Studio — Noida",
        },
        {
            src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80",
            alt: "Hero 04 — The Ivory Retreat architectural stone exterior in Jaipur",
            caption: "04 / 06 · The Ivory Retreat — Jaipur",
        },
        {
            src: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1400&q=80",
            alt: "Hero 05 — The Form & Function Office structured workspace in Gurugram",
            caption: "05 / 06 · The Form & Function Office — Gurugram",
        },
        {
            src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80",
            alt: "Hero 06 — The Terra Lounge warm evening interior in New Delhi",
            caption: "06 / 06 · The Terra Lounge — New Delhi",
        },
    ];

    const PROJECTS_DATA = [
        {
            id: "solstice-residence",
            code: "01",
            featured: true,
            name: "The Solstice Residence",
            location: "Gurugram, India",
            category: "Luxury Residential",
            filterGroup: "residential",
            area: "3,800 sq. ft.",
            year: "2026",
            tagline: "A Home in Harmony With Nature.",
            description:
                "A contemporary residence inspired by natural textures, warm tones and the relationship between indoor and outdoor living.",
            summary:
                "A contemporary residential project that celebrates natural materials, open spaces and understated elegance.",
            overview: [
                "The Solstice Residence explores the relationship between natural light, warm materials and contemporary architecture.",
                "The design focuses on creating a welcoming home through thoughtful space planning, organic textures and carefully selected furnishings.",
            ],
            vision:
                "Our vision was to create a calm and sophisticated environment that feels connected to nature without compromising modern functionality.",
            highlights: [
                "Open-plan living and dining",
                "Natural stone flooring",
                "Custom wooden furniture",
                "Neutral color palette",
                "Architectural lighting",
                "Thoughtful storage solutions",
            ],
            materials: [
                { name: "Natural oak", hex: "#B9A58C" },
                { name: "Travertine-inspired stone", hex: "#E9E4DA" },
                { name: "Textured wall finishes", hex: "#DDD6C8" },
                { name: "Linen upholstery", hex: "#F8F7F3" },
                { name: "Brushed metal accents", hex: "#777365" },
            ],
            gallery: [
                {
                    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Solstice Residence — Main living area with oak and stone",
                    caption: "01 · Main living area — Natural oak & daylight",
                },
                {
                    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Solstice Residence — Dining space",
                    caption: "02 · Dining space — Warm timber table & neutral palette",
                },
                {
                    src: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Solstice Residence — Kitchen",
                    caption: "03 · Kitchen — Seamless stone & wood cabinetry",
                },
                {
                    src: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Solstice Residence — Master bedroom",
                    caption: "04 · Master bedroom — Linen textiles & calm light",
                },
                {
                    src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Solstice Residence — Bathroom",
                    caption: "05 · Bathroom — Travertine-inspired stone & brass",
                },
                {
                    src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Solstice Residence — Architectural details",
                    caption: "06 · Architectural details — Spatial volume & shadow",
                },
            ],
            beforeAfter: {
                label: "01 · The Solstice Residence",
                beforeSrc:
                    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=80",
                beforeAlt: "The Solstice Residence before oak and stone transformation",
                afterSrc:
                    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
                afterAlt: "The Solstice Residence after completed living area transformation",
                notes:
                    "Opened the living-dining threshold, introduced natural oak joinery, and layered warm architectural lighting.",
            },
        },
        {
            id: "monochrome-house",
            code: "02",
            featured: true,
            name: "The Monochrome House",
            location: "New Delhi, India",
            category: "Modern Residential",
            filterGroup: "residential",
            area: "2,900 sq. ft.",
            year: "2026",
            tagline: "Contrast, Simplicity & Architectural Proportion.",
            description:
                "An exploration of contrast, simplicity and proportion. This residence uses a restrained monochromatic palette to create an atmosphere of understated sophistication.",
            summary:
                "A calm, disciplined residence balancing deep tonal anchors with warm tactile surfaces.",
            overview: [
                "The Monochrome House pairs clean architectural lines with layered lighting so every room shifts effortlessly from day to evening.",
                "Sculptural furniture pieces anchor open volumes without visual clutter.",
            ],
            vision:
                "To let proportion, shadow, and material honesty define the living experience rather than ornament.",
            highlights: [
                "Minimalist interiors",
                "Sculptural furniture",
                "Contrasting materials",
                "Carefully layered lighting",
                "Concealed architectural joinery",
            ],
            materials: [
                { name: "Charcoal slate finish", hex: "#252522" },
                { name: "Warm taupe oak", hex: "#B9A58C" },
                { name: "Soft beige plaster", hex: "#E9E4DA" },
                { name: "Off-white limewash", hex: "#F8F7F3" },
                { name: "Brushed stone grey", hex: "#777365" },
            ],
            gallery: [
                {
                    src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Monochrome House — Main living area",
                    caption: "01 · Main living area — Restrained tonal composition",
                },
                {
                    src: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Monochrome House — Dining space",
                    caption: "02 · Dining space — Sculptural seating & proportion",
                },
                {
                    src: "https://images.unsplash.com/photo-1600585152915-d208bec867a1?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Monochrome House — Kitchen",
                    caption: "03 · Kitchen — Clean lines & matte surfaces",
                },
                {
                    src: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Monochrome House — Master bedroom",
                    caption: "04 · Master bedroom — Monochromatic calm",
                },
                {
                    src: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Monochrome House — Bathroom",
                    caption: "05 · Bathroom — Stone contrast & soft light",
                },
                {
                    src: "https://images.unsplash.com/photo-1600585154084-4e5fe7c39198?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Monochrome House — Architectural details",
                    caption: "06 · Architectural details — Shadow lines & geometry",
                },
            ],
            beforeAfter: {
                label: "02 · The Monochrome House",
                beforeSrc:
                    "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=80",
                beforeAlt: "The Monochrome House before tonal refinement",
                afterSrc:
                    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80",
                afterAlt: "The Monochrome House after minimalist transformation",
                notes:
                    "Simplified room geometry, introduced sculptural seating, and balanced charcoal accents with off-white walls.",
            },
        },
        {
            id: "earth-oak-studio",
            code: "03",
            featured: true,
            name: "The Earth & Oak Studio",
            location: "Noida, India",
            category: "Office & Commercial",
            filterGroup: "commercial",
            area: "2,200 sq. ft.",
            year: "2026",
            tagline: "Warmth & Focus in Contemporary Workspaces.",
            description:
                "A contemporary workspace that blends organic textures, collaborative spaces and functional design to create a more inspiring working environment.",
            summary:
                "A studio environment engineered for quiet concentration, open exchange, and natural light.",
            overview: [
                "The Earth & Oak Studio moves away from sterile office cubicles toward calm timber joinery and flexible collaborative zones.",
                "Acoustic softness and balanced daylight support sustained daily focus.",
            ],
            vision:
                "To craft a commercial studio where teams and clients experience warmth, clarity, and purpose.",
            highlights: [
                "Open collaborative areas",
                "Natural material palette",
                "Custom workstation design",
                "Comfortable meeting spaces",
            ],
            materials: [
                { name: "Smoked oak veneer", hex: "#B9A58C" },
                { name: "Soft beige acoustic felt", hex: "#E9E4DA" },
                { name: "Matte charcoal steel", hex: "#252522" },
                { name: "Stone grey linoleum", hex: "#777365" },
            ],
            gallery: [
                {
                    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Earth & Oak Studio — Main collaborative area",
                    caption: "01 · Main living & studio hall — Oak & daylight",
                },
                {
                    src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Earth & Oak Studio — Break & dining space",
                    caption: "02 · Dining & discussion space — Relaxed exchange",
                },
                {
                    src: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Earth & Oak Studio — Pantry & kitchen",
                    caption: "03 · Pantry & kitchen — Practical timber millwork",
                },
                {
                    src: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Earth & Oak Studio — Private studio suite",
                    caption: "04 · Private review suite — Quiet focus zone",
                },
                {
                    src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Earth & Oak Studio — Washroom detail",
                    caption: "05 · Washroom — Earthy stone & clean fittings",
                },
                {
                    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Earth & Oak Studio — Architectural details",
                    caption: "06 · Architectural details — Custom oak joinery",
                },
            ],
            beforeAfter: {
                label: "03 · The Earth & Oak Studio",
                beforeSrc:
                    "https://images.unsplash.com/photo-1600585152915-d208bec867a1?auto=format&fit=crop&w=1400&q=80",
                beforeAlt: "The Earth & Oak Studio before workstation installation",
                afterSrc:
                    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",
                afterAlt: "The Earth & Oak Studio after completed interior transformation",
                notes:
                    "Replaced partitioned walls with open collaborative tables, natural oak surfaces, and warm overhead lighting.",
            },
        },
        {
            id: "ivory-retreat",
            code: "04",
            featured: false,
            name: "The Ivory Retreat",
            location: "Jaipur, India",
            category: "Luxury Residential",
            filterGroup: "residential",
            area: "4,200 sq. ft.",
            year: "2026",
            tagline: "Quiet Stone & Sunlit Courtyards.",
            description:
                "A peaceful residence inspired by natural stone, soft neutral shades and elegant architectural forms.",
            summary:
                "An expansive home shaped around natural cooling, soft plaster tones, and serene living quarters.",
            overview: [
                "The Ivory Retreat pairs regional stone craftsmanship with contemporary proportions for an unhurried residential pace.",
                "Wide thresholds connect indoor lounges with shaded garden edges.",
            ],
            vision:
                "To build a tranquil retreat rooted in natural stone, soft light, and enduring comfort.",
            highlights: [
                "Natural stone surfaces",
                "Soft neutral palette",
                "Generous indoor-outdoor flow",
                "Bespoke cabinetry",
            ],
            materials: [
                { name: "Ivory lime plaster", hex: "#F8F7F3" },
                { name: "Sandstone & taupe", hex: "#B9A58C" },
                { name: "Soft beige stone", hex: "#E9E4DA" },
                { name: "Aged bronze trim", hex: "#777365" },
            ],
            gallery: [
                {
                    src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Ivory Retreat — Exterior & courtyard approach",
                    caption: "01 · Courtyard & living outlook — Stone & greenery",
                },
                {
                    src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Ivory Retreat — Dining & lounge",
                    caption: "02 · Dining space — Soft ivory & warm wood",
                },
                {
                    src: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Ivory Retreat — Kitchen",
                    caption: "03 · Kitchen — Understated neutral finishes",
                },
                {
                    src: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Ivory Retreat — Master bedroom",
                    caption: "04 · Master bedroom — Serene restful suite",
                },
                {
                    src: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Ivory Retreat — Bathroom",
                    caption: "05 · Bathroom — Natural stone textures",
                },
                {
                    src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Ivory Retreat — Architectural details",
                    caption: "06 · Architectural details — Shaded terrace edge",
                },
            ],
            beforeAfter: {
                label: "04 · The Ivory Retreat",
                beforeSrc:
                    "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1400&q=80",
                beforeAlt: "The Ivory Retreat before stone and plaster finish",
                afterSrc:
                    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80",
                afterAlt: "The Ivory Retreat after architectural stone transformation",
                notes:
                    "Softened interior walls with ivory plaster, extended terrace sightlines, and integrated natural stone accents.",
            },
        },
        {
            id: "form-function-office",
            code: "05",
            featured: false,
            name: "The Form & Function Office",
            location: "Gurugram, India",
            category: "Commercial",
            filterGroup: "commercial",
            area: "3,000 sq. ft.",
            year: "2026",
            tagline: "Structured Clarity for Modern Teams.",
            description:
                "A sophisticated office environment designed to encourage creativity, collaboration and productivity.",
            summary:
                "A commercial workplace organized around clear circulation, modular meeting rooms, and calm materials.",
            overview: [
                "The Form & Function Office balances executive privacy with shared tables that adapt as teams grow.",
                "Clean sightlines and durable finishes keep the space composed under daily use.",
            ],
            vision:
                "To align workspace architecture with clarity, collaboration, and brand poise.",
            highlights: [
                "Modular meeting zones",
                "Integrated storage walls",
                "Glare-free lighting",
                "Durable commercial surfaces",
            ],
            materials: [
                { name: "Charcoal architectural trim", hex: "#252522" },
                { name: "Warm oak accents", hex: "#B9A58C" },
                { name: "Stone grey panels", hex: "#777365" },
                { name: "Off-white ceiling plane", hex: "#F8F7F3" },
            ],
            gallery: [
                {
                    src: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Form & Function Office — Main workspace hall",
                    caption: "01 · Main hall — Open sightlines & calm lighting",
                },
                {
                    src: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Form & Function Office — Meeting & lounge room",
                    caption: "02 · Meeting room — Structured seating & poise",
                },
                {
                    src: "https://images.unsplash.com/photo-1600585152915-d208bec867a1?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Form & Function Office — Refreshment bar",
                    caption: "03 · Refreshment zone — Clean architectural finishes",
                },
                {
                    src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Form & Function Office — Private cabin suite",
                    caption: "04 · Executive room — Restrained tone & focus",
                },
                {
                    src: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Form & Function Office — Washroom",
                    caption: "05 · Washroom — Durable commercial stone",
                },
                {
                    src: "https://images.unsplash.com/photo-1600585154084-4e5fe7c39198?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Form & Function Office — Architectural details",
                    caption: "06 · Architectural details — Linear grid & proportion",
                },
            ],
            beforeAfter: {
                label: "05 · The Form & Function Office",
                beforeSrc:
                    "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1400&q=80",
                beforeAlt: "The Form & Function Office prior to spatial reorganization",
                afterSrc:
                    "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1400&q=80",
                afterAlt: "The Form & Function Office after structured workspace design",
                notes:
                    "Reorganized circulation, added integrated storage walls, and introduced glare-free architectural lighting.",
            },
        },
        {
            id: "terra-lounge",
            code: "06",
            featured: false,
            name: "The Terra Lounge",
            location: "New Delhi, India",
            category: "Hospitality",
            filterGroup: "hospitality",
            area: "2,500 sq. ft.",
            year: "2026",
            tagline: "Atmospheric Hospitality Rooted in Earth Tones.",
            description:
                "An inviting hospitality space built around earthy textures, atmospheric lighting and contemporary design.",
            summary:
                "An intimate hospitality lounge crafted for unhurried conversation, tactile comfort, and evening ambiance.",
            overview: [
                "The Terra Lounge uses warm seating clusters, textured walls, and low-glare accent lighting to create a memorable guest mood.",
                "Every material is selected to age gracefully in a lively hospitality setting.",
            ],
            vision:
                "To shape a hospitality destination that feels welcoming, tactile, and distinct.",
            highlights: [
                "Atmospheric evening lighting",
                "Tactile seating zones",
                "Custom bar & lounge millwork",
                "Acoustic warmth",
            ],
            materials: [
                { name: "Warm taupe leather & wood", hex: "#B9A58C" },
                { name: "Deep charcoal anchor", hex: "#252522" },
                { name: "Soft beige plaster", hex: "#E9E4DA" },
                { name: "Stone grey metal", hex: "#777365" },
            ],
            gallery: [
                {
                    src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Terra Lounge — Main hospitality seating",
                    caption: "01 · Main lounge — Warm lighting & seating",
                },
                {
                    src: "https://images.unsplash.com/photo-1600585152915-d208bec867a1?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Terra Lounge — Dining & tasting table",
                    caption: "02 · Dining zone — Intimate evening mood",
                },
                {
                    src: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Terra Lounge — Bar & preparation counter",
                    caption: "03 · Bar & counter — Textured stone & timber",
                },
                {
                    src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Terra Lounge — Private salon corner",
                    caption: "04 · Salon corner — Layered acoustic warmth",
                },
                {
                    src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Terra Lounge — Guest suite detail",
                    caption: "05 · Guest suite — Calm hospitality finish",
                },
                {
                    src: "https://images.unsplash.com/photo-1600585154084-4e5fe7c39198?auto=format&fit=crop&w=1400&q=80",
                    alt: "The Terra Lounge — Architectural details",
                    caption: "06 · Architectural details — Earthy relief & shadow",
                },
            ],
            beforeAfter: {
                label: "06 · The Terra Lounge",
                beforeSrc:
                    "https://images.unsplash.com/photo-1600585154084-4e5fe7c39198?auto=format&fit=crop&w=1400&q=80",
                beforeAlt: "The Terra Lounge before atmospheric lighting and millwork",
                afterSrc:
                    "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80",
                afterAlt: "The Terra Lounge after completed hospitality transformation",
                notes:
                    "Layered warm evening lighting, introduced tactile seating clusters, and paired earthy stone with timber millwork.",
            },
        },
    ];

    const SERVICES_DATA = [
        {
            id: "residential",
            inquiryValue: "residential",
            title: "Residential Interior Design",
            summary:
                "We create personalized residential environments that reflect your lifestyle and individual preferences.",
            deliverables: [
                "Space planning",
                "Concept development",
                "Material and finish selection",
                "Furniture and lighting design",
                "Interior styling",
            ],
        },
        {
            id: "commercial",
            inquiryValue: "commercial",
            title: "Commercial Interior Design",
            summary:
                "We design professional environments that balance brand identity, functionality and visual appeal.",
            deliverables: [
                "Office planning",
                "Retail interiors",
                "Workspace design",
                "Brand-inspired environments",
                "Material specifications",
            ],
        },
        {
            id: "styling",
            inquiryValue: "renovation",
            title: "Space Planning & Styling",
            summary:
                "We make spaces more purposeful through intelligent layouts and considered design details.",
            deliverables: [
                "Furniture layouts",
                "Space optimization",
                "Color consultation",
                "Decorative styling",
                "Lighting concepts",
            ],
        },
        {
            id: "turnkey",
            inquiryValue: "other",
            title: "Turnkey Interior Solutions",
            summary:
                "We provide a coordinated design-to-execution approach for approved interior projects.",
            deliverables: [
                "Design development",
                "Material coordination",
                "Vendor coordination",
                "Execution supervision",
                "Final styling",
            ],
        },
    ];

    const VALID_FILTERS = new Set(["all", "residential", "commercial", "hospitality"]);
    let activeProject = PROJECTS_DATA[0];
    let activeFilter = "all";
    let activeBaIndex = 0;

    // ------------------------------------------------------------------------
    // 2. URL HASH STATE PERSISTENCE
    // ------------------------------------------------------------------------
    function parseHashState() {
        const raw = window.location.hash.replace(/^#/, "");
        if (!raw) return { sectionId: "", params: new URLSearchParams() };

        if (!raw.includes("=") && !raw.includes("&")) {
            return { sectionId: raw, params: new URLSearchParams() };
        }

        const parts = raw.split("&");
        let sectionId = "";
        const paramPairs = [];

        parts.forEach((part) => {
            if (!part) return;
            if (!part.includes("=")) {
                sectionId = part;
            } else {
                paramPairs.push(part);
            }
        });

        return { sectionId, params: new URLSearchParams(paramPairs.join("&")) };
    }

    function writeHashState(sectionId = "") {
        const params = new URLSearchParams();
        if (activeProject && activeProject.id !== PROJECTS_DATA[0].id) {
            params.set("project", activeProject.id);
        }
        if (activeFilter && activeFilter !== "all") {
            params.set("filter", activeFilter);
        }
        if (activeBaIndex !== 0) {
            params.set("ba", String(activeBaIndex));
        }

        const queryStr = params.toString();
        const prefix = sectionId ? `#${sectionId}` : "#";
        const nextHash = queryStr ? `${prefix}${sectionId ? "&" : ""}${queryStr}` : prefix;

        if (window.location.hash !== nextHash) {
            history.replaceState(null, "", nextHash);
        }
    }

    function getInitialStateFromHash() {
        const { sectionId, params } = parseHashState();

        const projectParam = params.get("project");
        const matchedProject = PROJECTS_DATA.find((p) => p.id === projectParam);

        const filterParam = params.get("filter");
        const validFilter =
            filterParam && VALID_FILTERS.has(filterParam) ? filterParam : "all";

        const baParam = params.get("ba");
        let validBa = 0;
        if (baParam !== null) {
            const byIdIndex = PROJECTS_DATA.findIndex((p) => p.id === baParam);
            if (byIdIndex >= 0) {
                validBa = byIdIndex;
            } else {
                const parsedNum = Number(baParam);
                if (Number.isInteger(parsedNum) && parsedNum >= 0 && parsedNum < PROJECTS_DATA.length) {
                    validBa = parsedNum;
                }
            }
        }

        return {
            sectionId,
            projectId: matchedProject ? matchedProject.id : PROJECTS_DATA[0].id,
            filter: validFilter,
            baIndex: validBa,
        };
    }

    const prefersReducedMotion = () =>
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function attachSwipe(el, { onLeft, onRight, threshold = 45 }) {
        if (!el) return;
        let startX = 0;
        let startY = 0;
        let tracking = false;

        el.addEventListener(
            "touchstart",
            (e) => {
                if (e.touches.length !== 1) return;
                startX = e.touches[0].clientX;
                startY = e.touches[0].clientY;
                tracking = true;
            },
            { passive: true }
        );

        el.addEventListener(
            "touchmove",
            (e) => {
                if (!tracking || e.touches.length !== 1) return;
                const dx = e.touches[0].clientX - startX;
                const dy = e.touches[0].clientY - startY;
                if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 16) tracking = false;
            },
            { passive: true }
        );

        el.addEventListener(
            "touchend",
            (e) => {
                if (!tracking || !e.changedTouches.length) return;
                tracking = false;
                const dx = e.changedTouches[0].clientX - startX;
                const dy = e.changedTouches[0].clientY - startY;
                if (Math.abs(dx) < threshold || Math.abs(dx) < Math.abs(dy)) return;
                if (dx < 0 && typeof onLeft === "function") onLeft();
                if (dx > 0 && typeof onRight === "function") onRight();
            },
            { passive: true }
        );
    }

    // ------------------------------------------------------------------------
    // 3. RESPONSIVE NAVIGATION, SMOOTH SCROLL & BACK TO TOP
    // ------------------------------------------------------------------------
    const header = document.querySelector(".site-header");
    const navToggle = document.querySelector(".nav-toggle");
    const primaryNav = document.getElementById("primary-nav");
    const backToTopBtn = document.getElementById("back-to-top");

    function setNavOpen(open, { returnFocus = false } = {}) {
        if (!navToggle || !primaryNav) return;
        navToggle.setAttribute("aria-expanded", String(open));
        primaryNav.classList.toggle("is-open", open);
        const label = navToggle.querySelector("span:first-child");
        if (label) label.textContent = open ? "Close" : "Menu";
        if (!open && returnFocus) navToggle.focus();
    }

    if (navToggle && primaryNav) {
        navToggle.addEventListener("click", () => {
            const expanded = navToggle.getAttribute("aria-expanded") === "true";
            setNavOpen(!expanded);
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
                setNavOpen(false, { returnFocus: true });
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 900) setNavOpen(false);
        });
    }

    document.addEventListener("click", (e) => {
        const link = e.target.closest('a[href^="#"]');
        if (!link) return;
        const hash = link.getAttribute("href");
        if (!hash || hash === "#") return;
        const targetId = hash.slice(1);
        const target = document.getElementById(targetId);
        if (!target) return;

        e.preventDefault();
        const offset = header ? header.offsetHeight + 16 : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({
            top: Math.max(0, top),
            behavior: prefersReducedMotion() ? "auto" : "smooth",
        });
        writeHashState(targetId);
        if (primaryNav && primaryNav.contains(link)) setNavOpen(false);
    });

    if (backToTopBtn) {
        window.addEventListener(
            "scroll",
            () => {
                backToTopBtn.classList.toggle("is-visible", window.scrollY > 420);
            },
            { passive: true }
        );

        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion() ? "auto" : "smooth",
            });
            writeHashState("");
        });
    }

    // ------------------------------------------------------------------------
    // 4. SCROLL REVEAL ANIMATIONS
    // ------------------------------------------------------------------------
    let observer = null;
    if (!prefersReducedMotion() && "IntersectionObserver" in window) {
        observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add("is-revealed");
                    observer.unobserve(entry.target);
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
        );
    }

    function revealElements(root = document) {
        const reduced = prefersReducedMotion();
        root.querySelectorAll("[data-animate]:not(.is-revealed)").forEach((el, i) => {
            if (reduced || !observer) {
                el.classList.add("is-revealed");
                return;
            }
            el.style.transitionDelay = `${Math.min(i % 4, 3) * 70}ms`;
            observer.observe(el);
        });
    }

    // ------------------------------------------------------------------------
    // 5. 6-SLIDE HERO TRANSITIONS
    // ------------------------------------------------------------------------
    const heroStage = document.getElementById("hero-stage");
    const heroImg = document.getElementById("hero-slide-img");
    const heroCaption = document.getElementById("hero-slide-caption");
    const heroPrev = document.getElementById("hero-prev");
    const heroNext = document.getElementById("hero-next");
    const heroDots = document.getElementById("hero-dots");
    let heroIndex = 0;

    if (heroDots) {
        heroDots.innerHTML = HERO_SLIDES.map(
            (s, i) =>
                `<button type="button" class="hero-dot" data-hero-dot="${i}" aria-pressed="${i === 0}" aria-label="Go to slide ${i + 1}: ${s.caption}"></button>`
        ).join("");

        heroDots.addEventListener("click", (e) => {
            const dot = e.target.closest("[data-hero-dot]");
            if (dot) setHeroSlide(Number(dot.getAttribute("data-hero-dot")));
        });
    }

    function setHeroSlide(idx, { animate = true } = {}) {
        heroIndex = ((idx % HERO_SLIDES.length) + HERO_SLIDES.length) % HERO_SLIDES.length;
        const slide = HERO_SLIDES[heroIndex];
        if (!heroImg) return;

        const apply = () => {
            heroImg.src = slide.src;
            heroImg.alt = slide.alt;
            if (heroCaption) heroCaption.textContent = slide.caption;
            if (heroDots) {
                heroDots.querySelectorAll(".hero-dot").forEach((d, i) => {
                    d.setAttribute("aria-pressed", String(i === heroIndex));
                });
            }
        };

        if (animate && !prefersReducedMotion()) {
            heroImg.classList.add("is-swapping");
            window.setTimeout(() => {
                apply();
                heroImg.classList.remove("is-swapping");
            }, 180);
        } else {
            apply();
        }
    }

    if (heroPrev) heroPrev.addEventListener("click", () => setHeroSlide(heroIndex - 1));
    if (heroNext) heroNext.addEventListener("click", () => setHeroSlide(heroIndex + 1));

    attachSwipe(heroStage, {
        onLeft: () => setHeroSlide(heroIndex + 1),
        onRight: () => setHeroSlide(heroIndex - 1),
    });

    if (!prefersReducedMotion()) {
        window.setInterval(() => {
            setHeroSlide(heroIndex + 1);
        }, 5200);
    }

    // ------------------------------------------------------------------------
    // 6. PROJECT DETAIL, INDIVIDUAL 6-IMAGE GALLERIES & LIGHTBOX
    // ------------------------------------------------------------------------
    const detailMeta = document.getElementById("detail-meta");
    const detailHeading = document.getElementById("detail-heading");
    const detailTagline = document.getElementById("detail-tagline");
    const detailSummary = document.getElementById("detail-summary");
    const detailOverview = document.getElementById("detail-overview");
    const detailVision = document.getElementById("detail-vision");
    const detailHighlights = document.getElementById("detail-highlights");
    const detailMaterials = document.getElementById("detail-materials");

    const detailGalleryStage = document.getElementById("detail-gallery-stage");
    const detailMainImg = document.getElementById("detail-main-img");
    const detailCaption = document.getElementById("detail-caption");
    const detailCounter = document.getElementById("detail-counter");
    const detailThumbs = document.getElementById("detail-thumbs");
    const detailPrev = document.getElementById("detail-prev");
    const detailNext = document.getElementById("detail-next");
    const detailLightboxOpen = document.getElementById("detail-lightbox-open");

    const lightboxModal = document.getElementById("lightbox-modal");
    const lightboxBox = document.getElementById("lightbox-box");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const lightboxCounter = document.getElementById("lightbox-counter");
    const lightboxClose = document.getElementById("lightbox-close");
    const lightboxPrev = document.getElementById("lightbox-prev");
    const lightboxNext = document.getElementById("lightbox-next");

    let galleryIdx = 0;
    let lastFocused = null;

    function syncLightbox() {
        const items = activeProject.gallery || [];
        if (!items.length || !lightboxImg) return;
        const item = items[galleryIdx];
        lightboxImg.src = item.src;
        lightboxImg.alt = item.alt;
        if (lightboxCaption) lightboxCaption.textContent = `${activeProject.name} — ${item.caption}`;
        if (lightboxCounter) lightboxCounter.textContent = `${galleryIdx + 1} / ${items.length}`;
    }

    function showGalleryFrame(idx, { animate = true } = {}) {
        const items = activeProject.gallery || [];
        if (!items.length || !detailMainImg) return;
        galleryIdx = ((idx % items.length) + items.length) % items.length;
        const item = items[galleryIdx];

        const apply = () => {
            detailMainImg.src = item.src;
            detailMainImg.alt = item.alt;
            if (detailCaption) detailCaption.textContent = item.caption;
            if (detailCounter) detailCounter.textContent = `${galleryIdx + 1} / ${items.length}`;
            if (detailThumbs) {
                detailThumbs.querySelectorAll(".thumb-btn").forEach((btn, i) => {
                    btn.setAttribute("aria-pressed", String(i === galleryIdx));
                });
            }
            if (lightboxModal && !lightboxModal.hidden) syncLightbox();
        };

        if (animate && !prefersReducedMotion()) {
            detailMainImg.classList.add("is-fading");
            window.setTimeout(() => {
                apply();
                detailMainImg.classList.remove("is-fading");
            }, 140);
        } else {
            apply();
        }
    }

    function renderProjectDetail(projectId, { persist = false } = {}) {
        const project =
            PROJECTS_DATA.find((p) => p.id === projectId) || PROJECTS_DATA[0];
        activeProject = project;
        galleryIdx = 0;

        if (detailHeading) detailHeading.textContent = project.name;
        if (detailTagline) detailTagline.textContent = project.tagline;
        if (detailSummary) detailSummary.textContent = project.summary;
        if (detailVision) detailVision.textContent = project.vision;

        if (detailMeta) {
            detailMeta.innerHTML = `
        <div><dt>Category</dt><dd>${project.category}</dd></div>
        <div><dt>Location</dt><dd>${project.location}</dd></div>
        <div><dt>Area</dt><dd>${project.area}</dd></div>
        <div><dt>Year</dt><dd>${project.year}</dd></div>
      `;
        }

        if (detailOverview) {
            detailOverview.innerHTML = project.overview.map((p) => `<p>${p}</p>`).join("");
        }

        if (detailHighlights) {
            detailHighlights.innerHTML = project.highlights.map((h) => `<li>${h}</li>`).join("");
        }

        if (detailMaterials) {
            detailMaterials.innerHTML = project.materials
                .map(
                    (m) =>
                        `<li><span class="swatch-chip" style="background-color:${m.hex};" aria-hidden="true"></span>${m.name}</li>`
                )
                .join("");
        }

        if (detailThumbs) {
            detailThumbs.innerHTML = project.gallery
                .map(
                    (g, i) => `
            <button type="button" class="thumb-btn" data-thumb="${i}" aria-pressed="${i === 0}" aria-label="Show ${g.caption}">
              <img src="${g.src}" alt="${g.alt}" width="240" height="180" loading="lazy">
            </button>
          `
                )
                .join("");
        }

        showGalleryFrame(0, { animate: false });
        if (persist) writeHashState("project-detail");
    }

    function openLightbox() {
        if (!lightboxModal) return;
        lastFocused = document.activeElement;
        syncLightbox();
        lightboxModal.hidden = false;
        document.body.style.overflow = "hidden";
        if (lightboxClose) lightboxClose.focus();
    }

    function closeLightbox() {
        if (!lightboxModal || lightboxModal.hidden) return;
        lightboxModal.hidden = true;
        document.body.style.overflow = "";
        if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    }

    if (detailPrev) detailPrev.addEventListener("click", () => showGalleryFrame(galleryIdx - 1));
    if (detailNext) detailNext.addEventListener("click", () => showGalleryFrame(galleryIdx + 1));

    if (detailThumbs) {
        detailThumbs.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-thumb]");
            if (btn) showGalleryFrame(Number(btn.getAttribute("data-thumb")));
        });
    }

    attachSwipe(detailGalleryStage, {
        onLeft: () => showGalleryFrame(galleryIdx + 1),
        onRight: () => showGalleryFrame(galleryIdx - 1),
    });

    attachSwipe(lightboxBox, {
        onLeft: () => {
            showGalleryFrame(galleryIdx + 1, { animate: false });
            syncLightbox();
        },
        onRight: () => {
            showGalleryFrame(galleryIdx - 1, { animate: false });
            syncLightbox();
        },
    });

    if (detailLightboxOpen) detailLightboxOpen.addEventListener("click", openLightbox);
    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    if (lightboxPrev) {
        lightboxPrev.addEventListener("click", () => {
            showGalleryFrame(galleryIdx - 1, { animate: false });
            syncLightbox();
        });
    }
    if (lightboxNext) {
        lightboxNext.addEventListener("click", () => {
            showGalleryFrame(galleryIdx + 1, { animate: false });
            syncLightbox();
        });
    }

    if (lightboxModal) {
        lightboxModal.addEventListener("click", (e) => {
            if (e.target.closest("[data-close-lightbox]")) closeLightbox();
        });

        lightboxModal.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                e.preventDefault();
                closeLightbox();
            } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                showGalleryFrame(galleryIdx - 1, { animate: false });
                syncLightbox();
            } else if (e.key === "ArrowRight") {
                e.preventDefault();
                showGalleryFrame(galleryIdx + 1, { animate: false });
                syncLightbox();
            }
        });
    }

    document.addEventListener("click", (e) => {
        const trigger = e.target.closest("[data-open-project]");
        if (!trigger) return;
        const id = trigger.getAttribute("data-open-project");
        if (!id) return;
        const projectIdx = PROJECTS_DATA.findIndex((p) => p.id === id);
        renderProjectDetail(id, { persist: false });
        if (projectIdx >= 0) {
            loadTransformation(projectIdx, { persist: false });
        }
        writeHashState("project-detail");
    });

    // ------------------------------------------------------------------------
    // 7. DYNAMIC RENDERING & PORTFOLIO FILTERING
    // ------------------------------------------------------------------------
    const featuredList = document.getElementById("featured-projects-list");
    const portfolioGrid = document.getElementById("portfolio-grid");
    const portfolioCount = document.getElementById("portfolio-count");

    function syncFilterButtons() {
        document.querySelectorAll("[data-filter]").forEach((b) => {
            const val = b.getAttribute("data-filter");
            const isMatch = val === activeFilter;
            b.classList.toggle("is-active", isMatch);
            b.setAttribute("aria-pressed", String(isMatch));
        });
    }

    function renderFeaturedProjects() {
        if (!featuredList) return;
        const items = PROJECTS_DATA.filter((p) => p.featured);
        featuredList.innerHTML = items
            .map(
                (p) => `
          <article class="featured-item" data-animate>
            <span class="featured-item__index">${p.code}</span>
            <div>
              <p class="meta-line">${p.location} · ${p.category} · ${p.area} · ${p.year}</p>
              <h3>${p.name}</h3>
              <p class="featured-item__desc">${p.description}</p>
              <ul class="highlight-row" aria-label="Design highlights">
                ${p.highlights.slice(0, 4).map((h) => `<li>${h}</li>`).join("")}
              </ul>
            </div>
            <div>
              <a href="#project-detail" class="text-action" data-open-project="${p.id}">View Project &rarr;</a>
            </div>
          </article>
        `
            )
            .join("");
        revealElements(featuredList);
    }

    function renderPortfolioGrid() {
        if (!portfolioGrid) return;
        const filtered =
            activeFilter === "all"
                ? PROJECTS_DATA
                : PROJECTS_DATA.filter((p) => p.filterGroup === activeFilter);

        if (portfolioCount) {
            portfolioCount.textContent = `${filtered.length} of ${PROJECTS_DATA.length} projects`;
        }

        portfolioGrid.innerHTML = filtered
            .map(
                (p) => `
          <article class="project-card" data-animate>
            <div>
              <p class="meta-line">${p.location} · ${p.category} · ${p.area}</p>
              <h3>${p.name}</h3>
              <p class="project-card__desc">${p.description}</p>
            </div>
            <div>
              <a href="#project-detail" class="text-action" data-open-project="${p.id}">View Project &rarr;</a>
            </div>
          </article>
        `
            )
            .join("");
        revealElements(portfolioGrid);
    }

    document.querySelectorAll("[data-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const nextFilter = btn.getAttribute("data-filter") || "all";
            activeFilter = VALID_FILTERS.has(nextFilter) ? nextFilter : "all";
            syncFilterButtons();
            renderPortfolioGrid();
            writeHashState("projects");
        });
    });

    // ------------------------------------------------------------------------
    // 8. BEFORE / AFTER TRANSFORMATION SLIDER (ALL 6 PROJECTS)
    // ------------------------------------------------------------------------
    const baPresets = document.getElementById("ba-presets");
    const baStage = document.getElementById("ba-stage");
    const baBeforeImg = document.getElementById("ba-before-img");
    const baAfterImg = document.getElementById("ba-after-img");
    const baRange = document.getElementById("ba-range");
    const baPercent = document.getElementById("ba-percent");
    const baNotes = document.getElementById("ba-notes");

    function updateSplitPosition(val) {
        const clamped = Math.max(0, Math.min(100, Number(val)));
        if (baStage) baStage.style.setProperty("--split", `${clamped}%`);
        if (baRange) baRange.value = String(clamped);
        if (baPercent) baPercent.textContent = `${Math.round(clamped)}%`;
    }

    function renderBeforeAfterPresets() {
        if (!baPresets) return;
        baPresets.innerHTML = PROJECTS_DATA.map((p, idx) => {
            const ba = p.beforeAfter;
            return `
        <button
          type="button"
          class="filter-btn ${idx === activeBaIndex ? "is-active" : ""}"
          data-ba-index="${idx}"
          aria-pressed="${idx === activeBaIndex}"
        >
          ${ba.label}
        </button>
      `;
        }).join("");

        baPresets.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-ba-index]");
            if (!btn) return;
            loadTransformation(Number(btn.getAttribute("data-ba-index")), { persist: true });
        });
    }

    function loadTransformation(index, { persist = false } = {}) {
        const safeIdx =
            ((index % PROJECTS_DATA.length) + PROJECTS_DATA.length) % PROJECTS_DATA.length;
        activeBaIndex = safeIdx;
        const ba = PROJECTS_DATA[safeIdx].beforeAfter;

        if (baBeforeImg) {
            baBeforeImg.src = ba.beforeSrc;
            baBeforeImg.alt = ba.beforeAlt;
        }
        if (baAfterImg) {
            baAfterImg.src = ba.afterSrc;
            baAfterImg.alt = ba.afterAlt;
        }
        if (baNotes) {
            baNotes.textContent = `${ba.label}: ${ba.notes}`;
        }
        if (baPresets) {
            baPresets.querySelectorAll("[data-ba-index]").forEach((btn, i) => {
                const isCurrent = i === safeIdx;
                btn.classList.toggle("is-active", isCurrent);
                btn.setAttribute("aria-pressed", String(isCurrent));
            });
        }
        updateSplitPosition(50);
        if (persist) writeHashState("transformations");
    }

    if (baRange) {
        baRange.addEventListener("input", (e) => updateSplitPosition(e.target.value));
    }

    if (baStage) {
        let dragging = false;
        const setFromPointer = (clientX) => {
            const rect = baStage.getBoundingClientRect();
            if (!rect.width) return;
            const pct = ((clientX - rect.left) / rect.width) * 100;
            updateSplitPosition(pct);
        };

        baStage.addEventListener("pointerdown", (e) => {
            dragging = true;
            baStage.setPointerCapture(e.pointerId);
            setFromPointer(e.clientX);
        });

        baStage.addEventListener("pointermove", (e) => {
            if (!dragging) return;
            setFromPointer(e.clientX);
        });

        baStage.addEventListener("pointerup", () => {
            dragging = false;
        });
    }

    // ------------------------------------------------------------------------
    // 9. INTERACTIVE SERVICE CARDS
    // ------------------------------------------------------------------------
    const servicesGrid = document.getElementById("services-grid");
    const serviceInspector = document.getElementById("service-inspector");
    const inquiryTypeSelect = document.getElementById("inq-type");
    let selectedServiceId = SERVICES_DATA[0].id;

    function renderServiceInspector() {
        if (!serviceInspector) return;
        const svc =
            SERVICES_DATA.find((s) => s.id === selectedServiceId) || SERVICES_DATA[0];

        serviceInspector.innerHTML = `
      <div class="service-inspector__top">
        <div>
          <p class="kicker">SELECTED DISCIPLINE</p>
          <h3>${svc.title}</h3>
        </div>
        <a href="#contact" class="btn btn--outline" data-select-service-type="${svc.inquiryValue}">Inquire About This Service</a>
      </div>
      <p class="section-lead">${svc.summary}</p>
      <ul class="dash-list">
        ${svc.deliverables.map((d) => `<li>${d}</li>`).join("")}
      </ul>
    `;
    }

    function renderServices() {
        if (!servicesGrid) return;
        servicesGrid.innerHTML = SERVICES_DATA.map(
            (s) => `
        <button
          type="button"
          class="service-card ${s.id === selectedServiceId ? "is-selected" : ""}"
          data-service-id="${s.id}"
          aria-pressed="${s.id === selectedServiceId}"
          data-animate
        >
          <div>
            <p class="kicker">DISCIPLINE</p>
            <h3>${s.title}</h3>
            <p>${s.summary}</p>
          </div>
          <span class="text-action">${s.id === selectedServiceId ? "Selected" : "Inspect Deliverables"}</span>
        </button>
      `
        ).join("");

        servicesGrid.querySelectorAll("[data-service-id]").forEach((card) => {
            card.addEventListener("click", () => {
                selectedServiceId = card.getAttribute("data-service-id");
                if (inquiryTypeSelect) {
                    const matched = SERVICES_DATA.find((s) => s.id === selectedServiceId);
                    if (matched) inquiryTypeSelect.value = matched.inquiryValue;
                }
                renderServices();
                renderServiceInspector();
            });
        });

        revealElements(servicesGrid);
    }

    document.addEventListener("click", (e) => {
        const link = e.target.closest("[data-select-service-type]");
        if (!link || !inquiryTypeSelect) return;
        inquiryTypeSelect.value = link.getAttribute("data-select-service-type");
    });

    // ------------------------------------------------------------------------
    // 10. INQUIRY FORM VALIDATION & LIVE FORMSPREE SUBMISSION
    // ------------------------------------------------------------------------
    const form = document.getElementById("project-inquiry-form");
    const statusBox = document.getElementById("inquiry-status");
    const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const PHONE_RE = /^[+\d][\d\s()-]{7,18}$/;

    function clearError(input) {
        input.removeAttribute("aria-invalid");
        const err = input.parentElement?.querySelector(".error-msg");
        if (err) err.remove();
    }

    function showError(input, msg) {
        clearError(input);
        input.setAttribute("aria-invalid", "true");
        const span = document.createElement("span");
        span.className = "error-msg";
        span.textContent = msg;
        input.parentElement?.appendChild(span);
    }

    function checkField(input) {
        const val = input.value.trim();
        clearError(input);
        if (input.hasAttribute("required") && !val) {
            showError(input, "This field is required.");
            return false;
        }
        if (input.type === "email" && val && !EMAIL_RE.test(val)) {
            showError(input, "Enter a valid email address.");
            return false;
        }
        if (input.type === "tel" && val && !PHONE_RE.test(val)) {
            showError(input, "Enter a valid phone number.");
            return false;
        }
        return true;
    }

    function setStatusMessage(message, { isError = false } = {}) {
        if (!statusBox) return;
        statusBox.textContent = message;
        statusBox.style.borderLeftColor = isError ? "#9A2B2B" : "#252522";
        statusBox.hidden = false;
    }

    if (form) {
        const inputs = [...form.querySelectorAll("input, select, textarea")];
        const submitBtn = form.querySelector('button[type="submit"]');

        inputs.forEach((field) => {
            field.addEventListener("blur", () => checkField(field));
            field.addEventListener("input", () => {
                if (field.getAttribute("aria-invalid") === "true") checkField(field);
            });
        });

        form.addEventListener("submit", async (e) => {
            e.preventDefault();
            if (statusBox) statusBox.hidden = true;

            const validList = inputs.map((f) => checkField(f));
            const firstBad = inputs.find((_, idx) => !validList[idx]);
            if (firstBad) {
                firstBad.focus();
                return;
            }

            const payload = Object.fromEntries(new FormData(form).entries());
            payload._subject = "New Atelier Noir Project Inquiry";

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = "Sending Inquiry...";
            }

            try {
                const res = await fetch(FORMSPREE_ENDPOINT, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Accept: "application/json",
                    },
                    body: JSON.stringify(payload),
                });

                const data = await res.json().catch(() => ({}));

                if (!res.ok) {
                    const detail = Array.isArray(data.errors)
                        ? data.errors.map((item) => item.message).join(" ")
                        : `Formspree responded with status ${res.status}`;
                    throw new Error(detail);
                }

                form.reset();
                inputs.forEach(clearError);
                setStatusMessage(
                    "Thank you for considering Atelier Noir. Your project inquiry has been sent via Formspree."
                );
            } catch (err) {
                setStatusMessage(
                    `Unable to send your inquiry right now (${err.message}). Please try again or email hello@ateliernoir.example.`,
                    { isError: true }
                );
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = "Submit Project Inquiry";
                }
            }
        });
    }

    // ------------------------------------------------------------------------
    // 11. INITIALIZE STUDIO & HASH SYNC
    // ------------------------------------------------------------------------
    const initialState = getInitialStateFromHash();
    activeFilter = initialState.filter;
    activeBaIndex = initialState.baIndex;

    setHeroSlide(0, { animate: false });
    renderFeaturedProjects();
    syncFilterButtons();
    renderPortfolioGrid();
    renderProjectDetail(initialState.projectId, { persist: false });
    renderBeforeAfterPresets();
    loadTransformation(activeBaIndex, { persist: false });
    renderServices();
    renderServiceInspector();
    revealElements(document);

    window.addEventListener("hashchange", () => {
        const next = getInitialStateFromHash();
        activeFilter = next.filter;
        syncFilterButtons();
        renderPortfolioGrid();
        renderProjectDetail(next.projectId, { persist: false });
        loadTransformation(next.baIndex, { persist: false });
    });
})();