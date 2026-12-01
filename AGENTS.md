# Obvious Experiences — design rules

## Visual balance (explicit user requirement)

Keep every page visually balanced at desktop, tablet and mobile sizes, in French and English.

- Give equally important experiences or options equal visual weight, column width and media dimensions.
- Align corresponding headings, media, descriptions and separators. Use shared grid rows/subgrid for parallel blocks so differing copy lengths do not shift their baselines; avoid fixed text heights that clip translations.
- Balance image crops around the actual subject, not only equal image dimensions. Keep the participant, microphone or phone legible and avoid large empty areas dominating one side.
- Keep spacing, type scale and content density consistent. Intentional asymmetry must preserve overall balance and clear hierarchy.
- On mobile, use natural content heights and a consistent rhythm; do not carry desktop alignment gaps into stacked layouts.
- Before publishing layout changes, inspect the affected section in FR and EN on desktop and mobile. Check matching row positions, overflow, subject visibility and readable copy.

## Interaction palette

Hover glitch accents use grey (#8b9098), blue (#648dbf), warm white (#fffef9) and gold (#b99a60), matching the home ink animation. Use the shared --glitch-* CSS variables; do not reintroduce red/green/cyan RGB fringes. Preserve reduced-motion handling.
