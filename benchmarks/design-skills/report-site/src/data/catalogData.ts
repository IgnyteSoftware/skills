import type { CatalogData, ReviewerRosterEntry } from '../types';

export const CATALOG_DATA: CatalogData = {
  "title": "Design Skill Bake-Off \u2014 Round 2 Blind Review",
  "categories": [
    {
      "id": "visual_craft",
      "label": "Visual Craft & Taste",
      "short": "Visual Craft",
      "description": "Typography, palette restraint, contrast, surface hierarchy, and freedom from generic AI clich\u00e9s."
    },
    {
      "id": "layout_hierarchy",
      "label": "Layout & Hierarchy",
      "short": "Layout",
      "description": "Scannability, spacing rhythm, visual weight, and responsive fit across desktop and mobile."
    },
    {
      "id": "domain_fit",
      "label": "Domain Fit & Originality",
      "short": "Domain Fit",
      "description": "Feels authentically crafted for this exact audience and product rather than a boilerplate template."
    },
    {
      "id": "ux_polish",
      "label": "UX & State Polish",
      "short": "UX Polish",
      "description": "Clarity of interactive affordances, data legibility, error/modal/active states, and everyday usability."
    }
  ],
  "tests": [
    {
      "id": "t1",
      "code": "Test 1",
      "title": "Open-Ended Brand Invention",
      "subtitle": "Ignyte Software Homepage (Zero Color, Font, or Layout Hints)",
      "brief": "Build a brand-new homepage for Ignyte Software (Lexington, KY custom software consultancy since 2003) using real company copy \u2014 with zero styling, palette, typography, or layout hints.",
      "primaryView": "desktop",
      "accentMode": "light",
      "views": [
        {
          "id": "desktop",
          "label": "Desktop Full",
          "file": "desktop.png"
        },
        {
          "id": "mobile",
          "label": "Mobile (390px)",
          "file": "mobile.png"
        }
      ],
      "seed": null,
      "gridUrl": "/blind/grids/t1_blind.png",
      "designs": [
        {
          "letter": "A",
          "views": {
            "desktop": "/blind/t1/A/desktop.png",
            "mobile": "/blind/t1/A/mobile.png"
          }
        },
        {
          "letter": "B",
          "views": {
            "desktop": "/blind/t1/B/desktop.png",
            "mobile": "/blind/t1/B/mobile.png"
          }
        },
        {
          "letter": "C",
          "views": {
            "desktop": "/blind/t1/C/desktop.png",
            "mobile": "/blind/t1/C/mobile.png"
          }
        },
        {
          "letter": "D",
          "views": {
            "desktop": "/blind/t1/D/desktop.png",
            "mobile": "/blind/t1/D/mobile.png"
          }
        },
        {
          "letter": "E",
          "views": {
            "desktop": "/blind/t1/E/desktop.png",
            "mobile": "/blind/t1/E/mobile.png"
          }
        },
        {
          "letter": "F",
          "views": {
            "desktop": "/blind/t1/F/desktop.png",
            "mobile": "/blind/t1/F/mobile.png"
          }
        }
      ]
    },
    {
      "id": "t2",
      "code": "Test 2",
      "title": "Dense Operational Data UI",
      "subtitle": "Facility LEX-04 Warehouse Sortation & Conveyor Console",
      "brief": "Build a floor-supervisor operations console with live telemetry KPIs, active incident strip, searchable 16-lane sortation table, and an interactive lane inspector with controls (Pause, Clear Fault, Reroute) and photo-eye diagnostics.",
      "primaryView": "desktop-detail",
      "accentMode": "dark",
      "views": [
        {
          "id": "desktop-detail",
          "label": "Desktop + Inspector",
          "file": "desktop-detail.png"
        },
        {
          "id": "desktop",
          "label": "Desktop Overview",
          "file": "desktop.png"
        },
        {
          "id": "mobile",
          "label": "Mobile (390px)",
          "file": "mobile.png"
        }
      ],
      "seed": null,
      "gridUrl": "/blind/grids/t2_blind.png",
      "designs": [
        {
          "letter": "A",
          "views": {
            "desktop-detail": "/blind/t2/A/desktop-detail.png",
            "desktop": "/blind/t2/A/desktop.png",
            "mobile": "/blind/t2/A/mobile.png"
          }
        },
        {
          "letter": "B",
          "views": {
            "desktop-detail": "/blind/t2/B/desktop-detail.png",
            "desktop": "/blind/t2/B/desktop.png",
            "mobile": "/blind/t2/B/mobile.png"
          }
        },
        {
          "letter": "C",
          "views": {
            "desktop-detail": "/blind/t2/C/desktop-detail.png",
            "desktop": "/blind/t2/C/desktop.png",
            "mobile": "/blind/t2/C/mobile.png"
          }
        },
        {
          "letter": "D",
          "views": {
            "desktop-detail": "/blind/t2/D/desktop-detail.png",
            "desktop": "/blind/t2/D/desktop.png",
            "mobile": "/blind/t2/D/mobile.png"
          }
        },
        {
          "letter": "E",
          "views": {
            "desktop-detail": "/blind/t2/E/desktop-detail.png",
            "desktop": "/blind/t2/E/desktop.png",
            "mobile": "/blind/t2/E/mobile.png"
          }
        },
        {
          "letter": "F",
          "views": {
            "desktop-detail": "/blind/t2/F/desktop-detail.png",
            "desktop": "/blind/t2/F/desktop.png",
            "mobile": "/blind/t2/F/mobile.png"
          }
        }
      ]
    },
    {
      "id": "t3",
      "code": "Test 3",
      "title": "Same-Start Critique & Elevate",
      "subtitle": "Master of the Bracket (/landing) Polish from Identical Seed",
      "brief": "All 6 agents started from the exact same Round 1 Control /landing implementation in motb-new and were asked to critique it ruthlessly and elevate visual hierarchy, brand energy, and game-mode clarity.",
      "primaryView": "desktop",
      "accentMode": "dark",
      "hasSeed": true,
      "views": [
        {
          "id": "desktop",
          "label": "Desktop Full",
          "file": "desktop.png"
        },
        {
          "id": "mobile",
          "label": "Mobile (390px)",
          "file": "mobile.png"
        }
      ],
      "seed": {
        "desktop": "/blind/t3/seed/desktop.png",
        "mobile": "/blind/t3/seed/mobile.png"
      },
      "gridUrl": "/blind/grids/t3_blind.png",
      "designs": [
        {
          "letter": "A",
          "views": {
            "desktop": "/blind/t3/A/desktop.png",
            "mobile": "/blind/t3/A/mobile.png"
          }
        },
        {
          "letter": "B",
          "views": {
            "desktop": "/blind/t3/B/desktop.png",
            "mobile": "/blind/t3/B/mobile.png"
          }
        },
        {
          "letter": "C",
          "views": {
            "desktop": "/blind/t3/C/desktop.png",
            "mobile": "/blind/t3/C/mobile.png"
          }
        },
        {
          "letter": "D",
          "views": {
            "desktop": "/blind/t3/D/desktop.png",
            "mobile": "/blind/t3/D/mobile.png"
          }
        },
        {
          "letter": "E",
          "views": {
            "desktop": "/blind/t3/E/desktop.png",
            "mobile": "/blind/t3/E/mobile.png"
          }
        },
        {
          "letter": "F",
          "views": {
            "desktop": "/blind/t3/F/desktop.png",
            "mobile": "/blind/t3/F/mobile.png"
          }
        }
      ]
    },
    {
      "id": "t4",
      "code": "Test 4",
      "title": "Interactive Multi-Step Flow & State Craft",
      "subtitle": "3-Step Tournament & Pool Setup Wizard",
      "brief": "Build a 3-step bracket pool wizard with a live sticky summary sidebar, scoring presets + custom round points, inline validation & error summary, and an accessible confirmation modal.",
      "primaryView": "desktop",
      "accentMode": "light",
      "views": [
        {
          "id": "desktop",
          "label": "Wizard Default",
          "file": "desktop.png"
        },
        {
          "id": "desktop-error",
          "label": "Validation Errors",
          "file": "desktop-error.png"
        },
        {
          "id": "desktop-modal",
          "label": "Launch Modal",
          "file": "desktop-modal.png"
        },
        {
          "id": "mobile",
          "label": "Mobile (390px)",
          "file": "mobile.png"
        }
      ],
      "seed": null,
      "gridUrl": "/blind/grids/t4_blind.png",
      "designs": [
        {
          "letter": "A",
          "views": {
            "desktop": "/blind/t4/A/desktop.png",
            "desktop-error": "/blind/t4/A/desktop-error.png",
            "desktop-modal": "/blind/t4/A/desktop-modal.png",
            "mobile": "/blind/t4/A/mobile.png"
          }
        },
        {
          "letter": "B",
          "views": {
            "desktop": "/blind/t4/B/desktop.png",
            "desktop-error": "/blind/t4/B/desktop-error.png",
            "desktop-modal": "/blind/t4/B/desktop-modal.png",
            "mobile": "/blind/t4/B/mobile.png"
          }
        },
        {
          "letter": "C",
          "views": {
            "desktop": "/blind/t4/C/desktop.png",
            "desktop-error": "/blind/t4/C/desktop-error.png",
            "desktop-modal": "/blind/t4/C/desktop-modal.png",
            "mobile": "/blind/t4/C/mobile.png"
          }
        },
        {
          "letter": "D",
          "views": {
            "desktop": "/blind/t4/D/desktop.png",
            "desktop-error": "/blind/t4/D/desktop-error.png",
            "desktop-modal": "/blind/t4/D/desktop-modal.png",
            "mobile": "/blind/t4/D/mobile.png"
          }
        },
        {
          "letter": "E",
          "views": {
            "desktop": "/blind/t4/E/desktop.png",
            "desktop-error": "/blind/t4/E/desktop-error.png",
            "desktop-modal": "/blind/t4/E/desktop-modal.png",
            "mobile": "/blind/t4/E/mobile.png"
          }
        },
        {
          "letter": "F",
          "views": {
            "desktop": "/blind/t4/F/desktop.png",
            "desktop-error": "/blind/t4/F/desktop-error.png",
            "desktop-modal": "/blind/t4/F/desktop-modal.png",
            "mobile": "/blind/t4/F/mobile.png"
          }
        }
      ]
    },
    {
      "id": "t5",
      "code": "Test 5",
      "title": "Mobile-First Consumer App",
      "subtitle": "Office Madness '26 \u2014 Live Game-Day Bracket Picker & Standings (390\u00d7844)",
      "brief": "Design primarily for a 390\u00d7844 phone viewport (scaling cleanly to 1440\u00d7900 desktop): sticky Group Rank Strip, live/upcoming/final matchup cards with tap-to-pick, group pick splits, standings leaderboard, and bottom tab bar.",
      "primaryView": "mobile",
      "accentMode": "dark",
      "views": [
        {
          "id": "mobile",
          "label": "Mobile Games",
          "file": "mobile.png"
        },
        {
          "id": "mobile-standings",
          "label": "Mobile Standings",
          "file": "mobile-standings.png"
        },
        {
          "id": "desktop",
          "label": "Desktop (1440px)",
          "file": "desktop.png"
        }
      ],
      "seed": null,
      "gridUrl": "/blind/grids/t5_blind.png",
      "designs": [
        {
          "letter": "A",
          "views": {
            "mobile": "/blind/t5/A/mobile.png",
            "mobile-standings": "/blind/t5/A/mobile-standings.png",
            "desktop": "/blind/t5/A/desktop.png"
          }
        },
        {
          "letter": "B",
          "views": {
            "mobile": "/blind/t5/B/mobile.png",
            "mobile-standings": "/blind/t5/B/mobile-standings.png",
            "desktop": "/blind/t5/B/desktop.png"
          }
        },
        {
          "letter": "C",
          "views": {
            "mobile": "/blind/t5/C/mobile.png",
            "mobile-standings": "/blind/t5/C/mobile-standings.png",
            "desktop": "/blind/t5/C/desktop.png"
          }
        },
        {
          "letter": "D",
          "views": {
            "mobile": "/blind/t5/D/mobile.png",
            "mobile-standings": "/blind/t5/D/mobile-standings.png",
            "desktop": "/blind/t5/D/desktop.png"
          }
        },
        {
          "letter": "E",
          "views": {
            "mobile": "/blind/t5/E/mobile.png",
            "mobile-standings": "/blind/t5/E/mobile-standings.png",
            "desktop": "/blind/t5/E/desktop.png"
          }
        },
        {
          "letter": "F",
          "views": {
            "mobile": "/blind/t5/F/mobile.png",
            "mobile-standings": "/blind/t5/F/mobile-standings.png",
            "desktop": "/blind/t5/F/desktop.png"
          }
        }
      ]
    }
  ]
};
export const REVIEWERS_ROSTER: ReviewerRosterEntry[] = [
  {
    "id": "fable",
    "name": "Claude Fable 5.2",
    "short": "Fable",
    "provider": "Anthropic",
    "color": "#0d9488"
  },
  {
    "id": "opus",
    "name": "Claude Opus 5.5",
    "short": "Opus",
    "provider": "Anthropic",
    "color": "#4f46e5"
  },
  {
    "id": "astra",
    "name": "GPT 6.0 Astra",
    "short": "Astra 6.0",
    "provider": "OpenAI",
    "color": "#d97706"
  },
  {
    "id": "neon",
    "name": "Gemini 4 Neon",
    "short": "Neon",
    "provider": "Google",
    "color": "#e11d48"
  }
];
