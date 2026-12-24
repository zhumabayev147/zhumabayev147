> New concept: UniLayer, see `UniLayer/` (34 screens, light and dark, clickable prototype). The Arada files below are the previous concept.

# Arada: SFT6309 final project

App for the time between classes, first-year IITU students.

| What | Where |
|---|---|
| Figma file | https://www.figma.com/design/0KSTFKzVoBy7tF9GxEHkMH |
| Report, 12 pages | `Arada_Report.docx`, `Arada_Report.pdf` |
| Slides, 10, with speaker notes | `Arada_Presentation.pptx` |
| Browser prototype | `prototype/index.html` (works offline) |
| Figma builder | `figma-plugin/` |

## Finish the Figma file

1. Activate the free Figma Education plan. It allows 9 pages and the Dark mode. Without it the plugin makes 3 combined pages and Light only.
2. Open the Figma file in the desktop app.
3. Plugins → Development → Import plugin from manifest… → `figma-plugin/manifest.json`.
4. Run "Arada builder". It adds the missing sections and skips the existing ones. If it stops, run it again.
5. Look through every page. The plugin was tested on a mock of the Figma API, not in Figma itself.

Prototype flows: free room, event, teacher.

## Still to do by the pair

- [ ] 5 real interviews → report section 2, personas, CJM, slide 3
- [ ] Usability test with 3+ students outside the pair → section 8, slide 9, 3 design changes in Figma
- [ ] Yellow fields in the report, square brackets in the slides
- [ ] Open every source link, check the facts
- [ ] Figma: prototype link for anyone, edit access for the instructor
- [ ] Figma: 5+ named versions, from both accounts
- [ ] Ask the instructor about the AI rule. AI use is described in report section 11
