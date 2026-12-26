---
name: uno-fonts
description: Generate MTSDF font atlases (PNG + JSON) from .ttf or .otf files with the @uno.build/fonts CLI. Use when adding, changing or subsetting a font for uno UI (@uno.build/ui), when characters are missing from rendered text, when tuning atlas size or distance ranges for sharp text, strokes, glows and shadows, or when writing a renderer that decodes mtsdfx atlases.
---

# uno fonts

`@uno.build/fonts` turns a font file into a distance-field atlas: an image with the glyphs and a JSON file with their layout, metrics and kerning. It runs [msdf-atlas-gen](https://github.com/Chlumsky/msdf-atlas-gen) compiled to WebAssembly from a Node.js CLI, so there is nothing to install or compile.

```bash
npx @uno.build/fonts assets/Font.ttf
```

This writes `assets/Font.png` and `assets/Font.json` next to the font, with the default `mtsdfx` type, a size of `64` and printable ASCII.

## Rules that are easy to get wrong

- The default characters are printable ASCII only (`U+0020`–`U+007E`). Accents, `ñ`, `€`, typographic quotes and non-Latin scripts need `-chars` or `-charset`, and `-chars` replaces the default set, so include ASCII in it: `-chars '[0x20, 0x7e], "áéíóúñ€"'`.
- Quote the whole `-chars` value in single quotes, because it contains brackets and double quotes.
- Keep the PNG and the JSON from the same run together. Regenerate both after changing any option.
- Each weight or style is its own font file and its own atlas. For a variable font, use `-varfont "Font.ttf?wght=700"` instead of `-font`; list its axes with `-printvaraxes`.
- `mtsdfx` only writes PNG, and `-effectpxrange` only works with `mtsdfx` and must be greater than or equal to `-pxrange`.

## Choosing options

- Start with the defaults. They suit uno UI text with strokes and shadows.
- Text looks soft or loses corners at large sizes: raise `-size`.
- Wide glows, outlines or soft shadows get cut off: raise `-effectpxrange`. It leaves the text range (`-pxrange`) alone, but it makes the atlas larger.
- The atlas is too large: include fewer characters first, then lower `-size`.
- Many characters: put them in a UTF-8 file and pass it with `-charset chars.txt`. The file uses the same syntax as `-chars`, so text goes in double quotes: `[0x20, 0x7e], "áéíóúñ€"`.

## Use it in uno UI

Put the generated files with the app's assets, then register the font under the name that `fontFamily` will use:

```js
const image = await createImageBitmap(await (await fetch('assets/Font.png')).blob())
const data = await (await fetch('assets/Font.json')).json()
resources.registerFont('Font', { image, data })

node.style('fontFamily', 'Font')
```

`resources` is the `ResourcesWebGPU` instance of `@uno.build/ui`. For text styles, layout and rendering, use the `uno-ui` skill.

## References

- [Overview](index.mdx)
- [CLI options](cli-options.mdx): every option, its values and its default.
- [MTSDFX](mtsdfx.mdx): how the two distance ranges work, and how to decode them in a shader.
