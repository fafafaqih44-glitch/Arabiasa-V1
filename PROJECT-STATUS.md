# Arabiasa MVP — Status and limitations

## Implemented in this source package

- Next.js App Router application shell and responsive navigation.
- Dashboard and class selector (10/11/12).
- Indonesia World / Arabian World selection persisted locally.
- Vocabulary library: 60 entries per grade (180 total), with vocalized and unvocalized Arabic, Indonesian meaning, category, and generated Latin transliteration.
- Grammar reference cards for each grade.
- Five reading passages per grade (15 total) with translation and comprehension item.
- Twenty multiple-choice items per grade (60 total) with keyed answers and explanations.
- Ten driving instruction scenarios per grade (30 total).
- Interactive quiz, XP reward, and basic Base 1 completion check.
- Phaser driving prototype with bus drawn in-game, keyboard/touch controls, lane movement, obstacles, checkpoints, and educational feedback.
- Mistake Review stored locally.
- Progress page, Bus Garage preview, and synthesized original ambient-note loop via Web Audio API.
- LocalStorage persistence, GitHub Actions CI workflow, and Vercel configuration/documentation.

## Not yet implemented / needs further work

- Cloud accounts, teacher dashboard, database synchronization, and multi-device progress.
- A production-grade 2.5D bus model, realistic vehicle physics, detailed NPC traffic AI, and multiple fully authored playable routes for each world.
- Dedicated final bus sprites/model and fully authored Indonesia/Arabian environment art. The current Phaser scene draws a lightweight prototype using primitives; the bus photo is used only as a visual reference.
- Full soundtrack and recorded sound effects. The current ambient audio is a small procedural synth loop, not a finished music production.
- Full example sentences for each vocabulary entry and deeper nahwu/sharaf lesson library.
- Formal review of all Arabic language content by a qualified Arabic teacher before classroom/official use.
- Automated end-to-end browser tests and production runtime testing.

## Verification performed in the authoring environment

- TypeScript/TSX syntax transpilation: passed (no syntax diagnostics).
- Vocabulary seed count: 60 per grade (180 total).
- Question seed count: 20 per grade (60 total).
- Reading count: 5 per grade (15 total).
- Driving scenario count: 10 per grade (30 total).
- `npm install` could not complete in the authoring environment because the npm registry connection timed out. Therefore `npm run typecheck`, `npm run lint`, `npm run test`, and `npm run build` have **not** been verified here. Run them after installing dependencies on a network-enabled machine or CI runner.
