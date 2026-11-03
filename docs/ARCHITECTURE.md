# Architecture

Autofix is a single-page static site. No build step, no dependencies.

```
index.html  ──►  assets/css/style.css   (design tokens + all sections)
            ──►  assets/js/script.js    (mobile nav toggle + close on click)
            ──►  assets/images/*        (hero, services, about, work, footer art)
```

## Page sections

| Anchor | Section | Notes |
|--------|---------|-------|
| `#home` | Hero | background image, car banner, CTA |
| `#services` | Services | 5 service cards around a central car |
| `#about` | About | feature list, banner and shape art |
| `#projects` | Projects | 3 project cards |
| `#contact` | Footer | opening hours, contact info, socials |

## CSS approach

- Design tokens live in `:root` (colors, typography, spacing, shadows, transitions).
- Mobile-first. Breakpoints: `575px`, `768px`, `992px`, `1200px`, `1400px`.
- See `STYLE_GUIDE.md` for the full token list.

## JavaScript

`script.js` only toggles the `active` class on the navbar and the hamburger button, and closes the menu after a link is tapped.
