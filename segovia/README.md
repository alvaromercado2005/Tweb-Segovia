# Discover Segovia – ITW Project

An imaginary website presenting the city of Segovia.

## Team

| Member | Responsibility |
|---|---|
| [Name 1] | Shared template, `base.css`, `layout.css`, `index.html` |
| [Name 2] | `history.html`, `sightseeing.html`, `events.html` |
| [Name 3] | `services.html`, `living-in-segovia.html`, `contact.html`, form |

## Structure

```
segovia/
├── index.html              Home page (landing with photos)
├── history.html            History and notable people
├── sightseeing.html        Monuments, nature and surroundings
├── events.html             Events, calendar and news
├── services.html           Food, restaurants and accommodation
├── living-in-segovia.html  Section for residents
├── contact.html            Tourist office, opening hours, map and form
├── css/
│   ├── base.css            Variables, reset, typography, links, accessibility
│   ├── layout.css          Fixed header, global menu, multi-column grid, footer
│   ├── components.css      Hero, cards, gallery, tables, form, effects
│   └── print.css           Print styles
└── img/                    Images by section (logo.png made by the team)
    ├── home/
    ├── history/
    ├── monuments/
    ├── events/
    └── services/
```

## How the requirements are met

| Requirement | Where |
|---|---|
| At least 6 documents | 7 HTML pages |
| Fixed global navigation | `nav.main-menu` inside `header.site-header`, identical on every page |
| Fixed header | `position: sticky` on `.site-header` (layout.css) |
| Footer | `footer.site-footer` on every page |
| Images | Hero, gallery, cards and `figure` in each section |
| Multi-column layout | CSS Grid with `grid-template-areas` on `.page` (3 columns on desktop, 2 on tablet, 1 on mobile) |
| No tables for layout | Tables only contain data (calendar, opening hours, accommodation) |
| Semantic HTML5 | `header`, `nav`, `main`, `article`, `section`, `aside`, `footer`, `figure`, `time`, `address`, `details`… |

## CSS techniques from the syllabus

- CSS variables, Google Fonts, `box-sizing: border-box` (units 3 and 7)
- Descendant selectors, attribute selectors, pseudo-classes (`:hover`, `:focus`, `:target`, `:nth-child`, `:valid`) and pseudo-elements (`::before`, `::after`, `::first-letter`, `::placeholder`)
- `float` + `clear` for images inside text (unit 5)
- `position: sticky` on the header and the local menu (unit 5)
- Flexbox in the menu and the cards; Grid for the page and the gallery (units 6 and 7)
- *Mobile first* media queries with breakpoints at 768 px and 1200 px (unit 7)
- `column-count` for text in columns (unit 3)
- `filter`, `transform`, `transition` and `@keyframes` (unit 8)
- `@media print` and `@page` (unit 8)
- "Skip to content" link with `.sr-only` (unit 11)

## Validation

- HTML: https://validator.w3.org/
- CSS: https://jigsaw.w3.org/css-validator/

## Image credits

The images in `img/` are placeholders. Replace them with real photos keeping the same
file name, and note their source and licence here, for example:

| File | Author | Source | Licence |
|---|---|---|---|
| img/home/aqueduct.jpg | [author] | Wikimedia Commons | CC BY-SA 4.0 |
