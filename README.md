# Sense Drift

Group a word’s contexts into provisional meanings and compare their proportions across periods. Switch words or paste your own dated lines.

[Open Sense Drift](https://winterlabs.srv1165436.hstgr.cloud/sense-drift/) · [Watch the 18-second film](https://winterlabs.srv1165436.hstgr.cloud/sense-drift/watch.html) · [Read the project notes](projects/sense-drift/README.md)

[![Sense Drift film poster](projects/sense-drift/poster.jpg)](https://winterlabs.srv1165436.hstgr.cloud/sense-drift/watch.html)

Built for [SemEval 2027 Task 3 · Semantic Change Across Multiple Time Periods](https://www.changeiskey.org/event/2027-semeval/). OpenAI Codex developed the project and tests at Ayush Ojha’s request. See the [full credits and limitations](projects/sense-drift/README.md) for the methods, data and tools used.

## Run locally

Use Node.js 22 or newer and Python 3.12 from the repository root. The browser build uses Node's built-in modules.

```sh
npm test
npm run build
npm start
```

Open [the local app](http://127.0.0.1:8090/sense-drift/). The server binds to loopback. The film streams from Winter Labs.

## Browser checks

In a Python virtual environment, run these commands after the build. The test starts its own server for desktop and mobile checks.

```sh
python -m pip install -r test/requirements.txt
python -m playwright install chromium
python test/flows.py sense-drift
```

To test the hosted app and film playback, run `python test/flows.py sense-drift --url https://winterlabs.srv1165436.hstgr.cloud --video`.

## Source and film

The [application source](projects/sense-drift/) matches the [deployed project snapshot](https://github.com/ayushozha/winter-labs-2026/tree/b629026505c9d953a981ae38e6973d7a48311fbb/projects/sense-drift/) byte for byte. The per-project build and test runner are adapted for this repository.

The [Motion Studio composition](https://github.com/ayushozha/winter-labs-2026/tree/b629026505c9d953a981ae38e6973d7a48311fbb/motion/sense-drift) includes the creative brief and render checks. [Download the MP4](https://winterlabs.srv1165436.hstgr.cloud/films/sense-drift.mp4). The film’s SHA-256 digest is `c31756b07c8cb7155facf13b30f74fd03e102e8c98f19393f4621066515ffd25`.
