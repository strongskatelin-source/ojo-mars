# Visual Design Guide: MARS玉皇秘術｜開運不求人

## 1. Global Visual Language
The interface adopts an "International luxury advertising x Eastern numerology" design language. 
- **Color Palette**: Dominated by deep darks (`#08070D` Profound Black and `#241632` Deep Purple) as canvases, illuminated by `#C6A875` (Champagne Gold) for accents and interactions. Primary text is `#F3EFE7` (Warm White).
- **Typography**: A dual-rhythm hierarchy. Display and headings use `Noto Serif TC` to impart an elegant, metaphysical, and premium authority. Body copy, UI labels, and captions use `Noto Sans TC` for high readability in a digital context.
- **Imagery & Ornaments**: 70% realistic photography, 30% metaphysical imagery. Uses delicate gold/purple SVG line art for array formations, small white jasmine flowers, and black luxury cars. 
- **Prohibitions**: Giant sycees (Yuanbao), thick glowing bands, golden cracks, fictional deities, and explicit product packaging imagery are strictly forbidden.
- **Layout & Structure**: Mobile-first design, centered with a `max-width` of 480px on larger screens. Generous whitespace ensures a premium feel. 

## 2. Signature Surfaces
- **Global Canvas**: Solid `background-app` (`#08070D`).
- **Card/Secondary Surface**: `background-surface` (`#241632`), occasionally transitioning via `--bg-gradient-surface` for depth.
- **Metaphysical Arrays (SVG)**: Rendered with `--accent-gold` thin strokes (`stroke-width: 1` or `1.5`), utilizing CSS animations (`opacity` pulse or slight `rotation`) to emulate spiritual energy without resorting to heavy glowing effects.
- **Primary CTA Buttons**: Solid `accent-gold` background with `button-text-primary` (`#08070D`) text. Secondary CTAs use a hollow style with a gold border.

## 3. Page Visual Structure (Mobile First, 9 Screens)

### 3.1 Hero (品牌主視覺)
- **Hierarchy**: Full-viewport dark background with a subtle, intricate gold SVG array.
- **Focal Point**: 
  - Main Heading: "開運不求人" (Display size, Serif, Gold).
  - Subheading: "一噴一擦天庫降臨，五行歸一陣法成。" (Warm White).
  - Centerpiece: A CSS/SVG silhouette of a black luxury car surrounded by a delicate 3D Five-Element array, with slow pulsing opacity on the lines.
- **Actions**: Two CTA buttons side-by-side (Hollow "了解開運原理" and Solid "立即請領 NT$1,500").
- **Motion**: Staggered fade-in (Heading → Subheading → Car Array → CTAs).

### 3.2 Life Needs (人生需求)
- **Background**: `background-surface` (`#241632`).
- **Hierarchy**: Main heading "有能力，不代表有機會。" followed by three distinct pain-point cards.
- **Cards**: Dark cards with a delicate gold left-border line. High contrast between the card background and the text.
- **Footer Text**: Emphasized in gold italics at the bottom.

### 3.3 Professional Numerology (專業命理)
- **Background**: `background-app` (`#08070D`).
- **Hierarchy**: Title followed by an interactive SVG diagram representing the Four Palaces of Zi Wei Dou Shu.
- **Interaction (Four Palaces)**: 
  - Layout: Cross-like symmetry (Life/Travel on horizontal, Career/Wealth on vertical).
  - Visuals: Nodes are delicate gold circles connected by thin gold lines. 
  - Active State: Clicking a node updates the central text description to explain the specific palace.

### 3.4 Heavenly Treasury Array (天庫陣法)
- **Background**: Gradient from `background-surface` down to `background-app`.
- **Hierarchy**: Title -> 2x2 Grid (or vertical stack) of four core elements (Car, Flower, Coating, Merit) -> Central Array Graphic.
- **Graphics**: 
  - Elements use fine white/gold line SVG icons (e.g., jasmine outline).
  - Central array graphic slowly rotates (CSS ease-linear).

### 3.5 Five Fortunes (天庫五運)
- **Background**: `background-app` (`#08070D`).
- **Interaction (Ring Diagram)**: 
  - Layout: Circular diagram with 5 nodes spaced 72 degrees apart.
  - Visuals: Central active text, nodes are circles. Active node is bright gold, inactive nodes are dimmed gold (`accent-gold-dim`).
  - Active State: Clicking updates the central text.

### 3.6 DIY Application (DIY自主啟陣)
- **Background**: `background-surface` (`#241632`).
- **Hierarchy**: Title followed by a 3-step sequence (scrollable or vertical cards).
- **Cards**: Realistic SVG/line-art illustrations for washing, spraying, and wiping.
- **Highlight**: A prominent pill/card stating "一噴一擦陣法成，翻面收淨迎好運。" (Gold border, Black background).

### 3.7 Four Methods (自主開運四法)
- **Background**: `background-app` (`#08070D`).
- **Layout**: 2x2 Grid of scenario cards.
- **Cards**: Each contains a gold SVG symbol, a title, and description.

### 3.8 Product & Sales (商品成交)
- **Background**: `background-surface` (`#241632`).
- **Hierarchy**: Product Image Placeholder -> Name -> Specs (Large, Gold) -> Descriptions -> Bonus Badge (Gold) -> Large CTA Button -> FAQ Accordion.
- **FAQ Accordion**: Interactive list. Open states reveal text beneath with smooth expansion.

### 3.9 Brand Mission (品牌使命)
- **Background**: `background-app` (`#08070D`).
- **Hierarchy**: Large declarative typography ("希望，不應該是一種奢侈品。" etc.), alternating Warm White and Gold.
- **Footer**: Brand Logo Text ("MARS綠色洗車實驗所") and placeholders for social links.

### 3.10 Fixed Global Elements
- **Bottom Bar**: `fixed` at bottom, high `z-index`. Dark translucent background with upward shadow. Contains the "NT$1,500 請領" (Gold) and "LINE私訊" (Green) buttons.
- **Floating Button**: A LINE green circular FAB on the bottom right (above the bottom bar if necessary).