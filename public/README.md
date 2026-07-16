# Meme Tattoo Landing — asset pack

Внутри папки:

- `full/landing_full.png` — полный PNG лендинга.
- `sections/` — нарезанные секции лендинга: hero, services, why us, recent works, footer.
- `png_transparent/` — отдельные вырезанные PNG-иллюстрации на прозрачном фоне.
- `ui/` — карточки работ / tattoo photo previews.
- `svg/` — простые переиспользуемые UI-иконки: sparkle, arrow, grunge line, socials.
- `docs/design_tokens.css` — цвета, шрифты и базовые CSS-токены.
- `docs/asset_manifest.json` — список ассетов и координаты кропов из исходного изображения.

Важно: это ассеты, извлечённые из сгенерированного PNG. Для продакшена лучше потом перерисовать ключевые иллюстрации в SVG/AI/Figma, но для прототипа, Cursor, Framer, Webflow или Next.js этого пакета достаточно.

Suggested folder usage for Next.js:

```txt
public/
  tattoo-assets/
    full/
    sections/
    png_transparent/
    ui/
    svg/
```
