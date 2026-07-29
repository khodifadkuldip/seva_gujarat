# સેવા ગુજરાત | Seva Gujarat

> **ગુજરાતની સરકારી સેવાઓ, દસ્તાવેજો, યોજનાઓ અને અધિકૃત પોર્ટલ્સ માટેની સરળ ગુજરાતી માર્ગદર્શિકા**

Seva Gujarat is a comprehensive Gujarati-language reference guide that helps citizens easily navigate Gujarat state and Indian central government services. It provides step-by-step guides, document requirements, eligibility criteria, fees, and official portal links for 100+ government services — all in Gujarati.

## Overview

Navigating government services can be overwhelming, especially with language barriers. Seva Gujarat bridges this gap by offering a one-stop, bilingual (Gujarati-first) platform that explains:

- How to apply for government documents (online & offline)
- What documents are required
- Who is eligible
- What fees to expect
- Where the official portals are

The platform organizes services by life events (birth, school admission, marriage, buying property, etc.) and categories (identity documents, land records, health, banking, pensions, business, etc.), making it intuitive even for first-time users.

## Features

- **100+ Government Services** — Detailed guides for services like Birth Certificate, Aadhaar, 7/12 Utaro, Income Certificate, Caste Certificate, Driving Licence, Passport, and more
- **Smart Search** — Instantly search across all services, portals, and schemes in Gujarati
- **Life Events** — Services grouped by real-life events (birth, school admission, marriage, retirement, etc.)
- **Service Categories** — 10+ categories including Birth & Family, Student Services, Identity Documents, Land & Agriculture, Health, Banking, Property, Pension, Business, and Legal Documents
- **Government Portals** — Direct links to official portals (Digital Gujarat, AnyROR, iKhedut, Parivahan, Passport Seva, GST, PM-JAY, ABHA, e-District, etc.)
- **Scheme Guides** — Information on central & state government schemes (PM-KISAN, Ayushman Bharat, Atal Pension, etc.)
- **Step-by-step Processes** — Both online and offline application procedures
- **Document Checklists** — Complete list of required documents for each service
- **Fee & Processing Time** — Transparent fee structure and expected timelines
- **FAQ Section** — Answers to commonly asked questions
- **SEO Optimized** — Meta tags and structured data for search engine visibility
- **Responsive Design** — Works seamlessly on desktop, tablet, and mobile
- **Dark Mode** — Built-in dark mode support
- **Gujarati Language** — Full interface and content in Gujarati

## Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | UI framework |
| **Vite 8** | Build tool & dev server |
| **Tailwind CSS 4** | Utility-first styling |
| **React Router 7** | Client-side routing |
| **Framer Motion 12** | Animations & transitions |
| **Lucide React** | Icon library |
| **ESLint** | Code linting |

## Project Structure

```
seva-gujarat/
├── public/
│   ├── images/           # Static images (categories, blog, hero, schemes)
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/           # Build-time assets
│   ├── components/       # Reusable UI components (25+)
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   ├── HeroSlider.jsx
│   │   ├── SmartSearch.jsx
│   │   ├── ServiceCard.jsx
│   │   ├── FAQSection.jsx
│   │   ├── SEO.jsx
│   │   ├── TrustSection.jsx
│   │   └── ...
│   ├── data/             # Content data files
│   │   ├── categories.js # Service categories
│   │   ├── services.js   # 100+ service guides
│   │   ├── portals.js    # Government portal links
│   │   ├── schemes.js    # Government scheme details
│   │   ├── lifeEvents.js # Life-event groupings
│   │   ├── faqData.js    # Frequently asked questions
│   │   └── ...
│   ├── hooks/            # Custom React hooks
│   │   ├── useDarkMode.js
│   │   └── useSearch.js
│   ├── pages/            # Route pages (15+)
│   │   ├── Home.jsx
│   │   ├── ServicesIndex.jsx
│   │   ├── CategoryPage.jsx
│   │   ├── ServicePage.jsx
│   │   ├── SchemesPage.jsx
│   │   ├── PortalsPage.jsx
│   │   ├── SearchResults.jsx
│   │   ├── LifeEventsPage.jsx
│   │   └── ...
│   ├── utils/            # Utility functions
│   ├── App.jsx           # Route definitions
│   ├── main.jsx          # Entry point
│   └── index.css         # Global styles + Tailwind
├── index.html
├── vite.config.js
├── eslint.config.js
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js >= 18
- npm >= 9

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Opens at **http://localhost:5173** by default.

### Build

```bash
npm run build
```

Output goes to `dist/`.

### Preview Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Deployment

Build the project (`npm run build`) and deploy the `dist/` folder to any static hosting (Vercel, Netlify, GitHub Pages, Cloudflare Pages). Ensure the server is configured as an SPA so all routes fall back to `index.html`.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Pages & Routes

| Route | Page |
|---|---|
| `/` | Home |
| `/services` | All services index |
| `/services/:categoryId` | Category listing |
| `/service/:serviceId` | Individual service guide |
| `/categories` | All categories |
| `/schemes` | Government schemes |
| `/portals` | Government portals |
| `/documents` | Document guides |
| `/calculators` | Calculators |
| `/life-events` | Life-event groupings |
| `/search` | Search results |
| `/blog` | Blog index |
| `/blog/:postId` | Blog post |
| `/disclaimer` | Disclaimer |
| `/privacy` | Privacy policy |
| `/terms` | Terms of use |

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## License

This project is for informational purposes. Government service details are based on publicly available information from official sources. Always verify details on the respective official portals.
