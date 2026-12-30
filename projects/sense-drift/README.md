# Sense Drift

Group a word’s contexts into provisional meanings and compare their proportions across periods. Switch words or paste your own dated lines.

Online clustering uses cosine similarity over binary sets of nearby words, creates a new group below a 0.2 threshold and aggregates assignments by period. The chart is normalized within each period. It accepts up to 250 short contexts and six provisional senses. The dated illustrations are invented and do not represent historical measurements. Results are sensitive to input order and vocabulary. Official evaluation needs the full supplied corpus and task-specific formatting.

## Running locally

From this folder run `python -m http.server 8040 --bind 127.0.0.1` and visit http://127.0.0.1:8040/. Run `node --test model.test.mjs` to check the model.

## Attribution

OpenAI Codex created the concept, code, tests and copy for Ayush Ojha. The interface uses original code-drawn graphics.

[SemEval 2027 Task 3 · Semantic Change Across Multiple Time Periods](https://www.changeiskey.org/event/2027-semeval/)
