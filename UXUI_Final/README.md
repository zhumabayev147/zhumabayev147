# UniLayer: SFT6309 final project

Class, grades, lessons and rooms of one study day. For second-year IITU students.

| What | Where |
|---|---|
| Clickable prototype, 220 screens and states | `prototype.html` (works offline) |
| Report, 12 pages | `UniLayer_Report.docx`, `UniLayer_Report.pdf` |
| Slides, 10, with speaker notes | `UniLayer_Presentation.pptx` |
| Figma builder | `figma-plugin/` |
| Screens, diagrams | `screens/`, `diagrams/` |
| Previous concept | `old_Arada/` |

## Build the Figma file

1. Activate the free Figma Education plan first. It allows 9 pages and the Dark mode. Without it the plugin makes 3 combined pages and Light only.
2. Create a new empty design file, open it in the desktop app.
3. Plugins → Development → Import plugin from manifest… → `figma-plugin/manifest.json`.
4. Run "UniLayer builder". It makes about 390 frames, so wait and do not close the file. If it stops, run it again: finished sections are skipped.
5. Look through every page. The plugin was tested on a mock of the Figma API, not in Figma itself.

In Figma the "Dark theme" switch only moves. Dark screens are in Screens / Dark, the full dark theme works in `prototype.html`.

## Flows

1. Home → Join class → Leave → Marked present
2. Home → Grades → Algorithms (RK1, RK2, rating, exam goal) → lesson
3. Home → Rooms → Take a seat

## Still to do by the pair

- [ ] 5 real interviews → report section 2, personas, CJM, slide 3
- [ ] Usability test with 3+ students outside the pair → section 8, slide 9, 3 design changes in Figma
- [ ] Yellow fields in the report, square brackets in the slides
- [ ] Open every source link, check the facts
- [ ] Figma: prototype link for anyone, edit access for the instructor
- [ ] Figma: 5+ named versions, from both accounts
