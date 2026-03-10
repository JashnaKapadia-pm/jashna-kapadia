# Jashna Kapadia — Product Portfolio

A clean, animated product portfolio showcasing enterprise product management work across AI, fintech, and infrastructure modernization.

## Live Preview

Deploy to GitHub Pages, Netlify, or Vercel — it's pure HTML/CSS/JS with zero build steps.

## Structure

```
jashna-product-portfolio/
├── index.html                          # Homepage with hero + project grid
├── styles.css                          # Full stylesheet (animations, layout, tokens)
├── script.js                           # Scroll reveals, smooth scroll, nav effects
├── timeline.html                       # Career timeline page
├── projects/
│   ├── ai-search-va.html              # AI Search + Virtual Assistant
│   ├── decision-tool.html             # Decision Intelligence Tool
│   ├── migration.html                 # Enterprise Migration Platform
│   ├── requirements.html              # PM Requirements Platform
│   └── salesforce-modernization.html  # Legacy → Salesforce Modernization
└── assets/
    ├── jpm.svg                         # JPMorgan Chase logo
    ├── schwab.svg                      # Charles Schwab logo
    ├── paypal.svg                      # PayPal logo
    └── citi.svg                        # Citi logo
```

## Features

- **Custom SVG illustrations** — every project card has unique generative art (no stock images)
- **Scroll-triggered animations** — cards and timeline items reveal on scroll with staggered delays
- **Floating hero art** — organic morphing blob with spinning orbital elements
- **Responsive** — works on desktop, tablet, and mobile
- **Zero dependencies** — no frameworks, no build tools, just HTML/CSS/JS
- **GitHub Pages ready** — deploy directly

## Deploying to GitHub Pages

1. Push this folder to a GitHub repo
2. Go to **Settings → Pages**
3. Set source to **main branch / root**
4. Your site will be live at `https://yourusername.github.io/jashna-product-portfolio/`

## Customizing

- **Colors**: Edit CSS variables in `:root` at the top of `styles.css`
- **Content**: Edit project descriptions directly in the HTML files
- **Logos**: Replace SVG files in `assets/` with real company logos (PNG or SVG)
- **Add projects**: Duplicate any project page and add a new card to `index.html`

## Logo Note

The included logo files are text-based SVG placeholders. For production, replace them with official company logos downloaded from their press/brand pages.
