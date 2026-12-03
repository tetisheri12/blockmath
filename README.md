# ⛏️ BlockMath

A Brilliant.org-inspired, Minecraft-themed **bilingual (Swedish / English)** interactive math web app designed for an 11-year-old (Swedish *årskurs 5* / Lgr22), with built-in bridges to future programming concepts.

## 10 Interactive Quests (40 Playable Steps)
1. **Basbyggaren / Base Builder** — Area & Perimeter on a clickable voxel grid (*Coding bridge: 2D grids & arrays*)
2. **Kistan / Loot Chest** — Fractions & Percentages with Minecraft-style loot slots (*Coding bridge: ratios & HP bars*)
3. **F3-Kartläsaren / F3 Navigator** — `(X, Y)` Coordinates & vector movement around lava (*Coding bridge: game positions & vectors*)
4. **Balansvågen / Trading Scale** — Solving equations (`x`) on an interactive balance scale (*Coding bridge: variables*)
5. **Redstone-labbet / Redstone Lab** — Binary lamps (`8, 4, 2, 1`) & `AND`/`XOR` logic gates (*Coding bridge: binary & boolean logic*)
6. **Förrådsmästaren / Stack Master** — Multiplication & division with remainder using 16/64 stacks (*Coding bridge: integer division & modulo `%`*)
7. **Spegelbygget / Mirror Build** — Pixel-banner symmetry & bow-aiming angles (`0°–180°`) (*Coding bridge: sprite mirroring & rotation*)
8. **Tärningsgrottan / Loot Drop Lab** — Probability loot tables & average (mean) towers (*Coding bridge: `Math.random()` & loot tables*)
9. **Speedrun: Decimaltal & Hastighet** — Potion tenths (`0.1`) & minecart `distance = speed × time` (*Coding bridge: floats & game physics*)
10. **Mönstermaskinen / Pattern Crafter** — Number sequences & interactive `for`-loop rule builder (*Coding bridge: loops & algorithms*)

## Run Locally
```bash
npm install
npm run dev
```

## Host on GitHub Pages
This repo is pre-configured with `base: './'` in `vite.config.ts` and a GitHub Actions workflow in `.github/workflows/deploy.yml`.

1. Initialize git and push to a new GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial BlockMath app"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Your site will build and deploy automatically at `https://<your-username>.github.io/<your-repo>/`!
