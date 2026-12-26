# DESIGN.md: Rift Studio

Source of truth for all UI work. Follow it strictly. Do not add sections, effects, or colors that are not listed here.

## 1. Project
- Rift Studio: independent software studio in Indonesia (websites and custom apps)
- Page type: landing page and portfolio
- Primary goal: WhatsApp consultation
- Stack: Astro, TypeScript, Tailwind CSS, React (interactive components only), Motion, Lucide
- UI copy language: Indonesian
- Tagline: "Moving Forward, Staying Rooted."

## 2. Art Direction
- Editorial Swiss layout: large type, strict alignment, generous whitespace
- Real project screenshots are the main visuals
- Quality bar: the restraint and precision of Linear, Stripe, and Apple product pages
- Liquid glass is an accent material, used ONLY on: navbar, theme toggle, secondary buttons, mobile menu, slider handle, floating WhatsApp button
- Content sits on solid surfaces

### Never
Gradient blobs, gradient text, purple, neon glow, pill badges above headings, floating decorative cards, everything centered, identical 3-card grids, emoji, fake stats, fake testimonials, fake logos.

## 3. Color Tokens
Use CSS variables mapped in Tailwind. Never hardcode hex in components.

| Token | Light | Dark |
|---|---|---|
| primary | #344AE7 | #344AE7 |
| primary-hover | #2A3BC4 | #4A5EF0 |
| primary-text | #344AE7 | #8C9BFF |
| accent | #A8480A | #FFA05C |
| background | #F5F6FF | #090D1F |
| surface | #FFFFFF | #121833 |
| text | #10182F | #F5F6FF |
| text-muted | #4A5272 | #B8C0E0 |
| border | #D9DCF5 | #2A3260 |

- Text on primary: #FFFFFF
- Accent only on small details
- Theme follows system preference and remembers the user's choice

## 4. Glass Material
- backdrop-filter: blur(20px) saturate(180%)
- Light background: rgba(255,255,255,0.65)
- Dark background: rgba(18,24,51,0.55)
- 1px translucent border, inset top highlight, soft shadow
- Reduced transparency: use solid surface

## 5. Typography
Font: Plus Jakarta Sans

| Style | Size | Weight | Line height | Tracking |
|---|---|---|---|---|
| H1 | clamp(40px, 6.5vw, 88px) | 700 | 1.02 | -0.035em |
| H2 | clamp(32px, 4vw, 52px) | 700 | 1.1 | -0.025em |
| H3 | 24px | 600 | 1.3 | 0 |
| Body | 17px | 400 | 1.6 | 0 |

Body text max 60 characters per line.

## 6. Grid and Spacing
- Container: max 1200px
- Desktop: 12 columns, 24px gutter, 48px side margin
- Tablet: 8 columns, 20px gutter, 32px side margin
- Mobile: 4 columns, 16px gutter, 20px side margin
- All sections share the same left and right edges
- Spacing scale only: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128
- Section padding: 128 / 96 / 64 (desktop / tablet / mobile)
- Heading to paragraph 24px, paragraph to buttons 32px
- Section header to content 64px (40px mobile)
- Space inside a group is always smaller than space between groups

## 7. Components
- Radius: media and panels 24px, inputs 12px, buttons full
- Button: 48px tall, 24px side padding
- Primary button: solid primary, white text
- Secondary button: glass
- Dividers: 1px hairlines instead of card boxes

## 8. Page Structure
1. **Navbar:** floating glass, 64px, 16px from top. Logo left; Layanan, Portfolio, Proses, Harga, FAQ center; theme toggle and "Konsultasi Gratis" right
2. **Hero:** see section 9
3. **Layanan:** sticky heading in cols 1-4; three hairline rows in cols 5-12: Company Profile, Toko Online, Sistem & Aplikasi Custom
4. **Portfolio:** first project full width 16:9, next two 6 cols each 4:3; no card borders
5. **Kenapa Rift Studio:** heading cols 1-4; 2x2 text grid cols 5-12
6. **Proses:** five columns with top line: Konsultasi, Desain, Development, Revisi, Launch
7. **Harga:** one joined panel, three columns (Basic, Bisnis, Custom); middle tinted with the only solid button; prices stay as [harga] until provided
8. **Tentang:** large tagline statement in cols 3-11
9. **FAQ:** heading cols 1-4; accordion cols 5-12
10. **CTA:** solid primary block, heading left, text and white WhatsApp button right
11. **Footer:** logo cols 1-5, navigation 7-9, contacts 10-12

**Project page (/portfolio/:slug):** title, full-width screenshot, Latar Belakang, Masalah, Solusi, Fitur, Galeri, Hasil, CTA, next project. Labels in cols 1-4, content in 5-12.

## 9. Hero
- H1 (cols 1-9): "Pelanggan sudah cari usahamu. Apa yang mereka temukan?" Second sentence in primary-text
- Paragraph (cols 1-5): "Rift Studio bikin website yang membuat usahamu terlihat meyakinkan sejak pertama dibuka."
- Buttons (cols 8-12): "Konsultasi Gratis", "Lihat Portfolio"
- Visual: before/after slider, fictional coffee shop "Kopi Senja", full width, 16:9, labeled "Contoh konsep"
  - Before: messy social media profile, unanswered price questions, no menu or address
  - After: polished website with photography, menu, prices, hours, location, order button
  - Glass handle; one auto sweep from 85% to 45% in 1.4s; mouse, touch, and arrow keys
- At 1440x900 only 55-65% of the visual is visible in the first screen
- Visual scales 0.92 to 1 on scroll
- Mobile: stacked, slider 4:5

## 10. Motion
- Hero enters once (500ms), image zoom 1.02 on hover, button press 0.97, smooth accordion
- No scroll-jacking, no fade-in on every card
- Reduced motion: no auto sweep, no scaling, slider at 50%

## 11. Accessibility and Quality
- Contrast at least 4.5:1 in both themes
- Visible focus states, full keyboard navigation, alt text
- Touch targets at least 44px
- No horizontal scroll at 320px
- Check 375, 768, 1024, 1440px before finishing

## 12. Content Rules
- Never invent clients, numbers, testimonials, prices, or guarantees
- Unknown content stays as [placeholder]
- Portfolio items without a real client are labeled "Demo/Konsep"