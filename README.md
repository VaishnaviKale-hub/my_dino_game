# Dino

All commands below are run from the **project root** — the `dino/` directory that
holds the `.js` files and this README:

```text
dino/                  ← project root
├── main.js
├── sketch.js
├── geometry.js
├── obstacle.js
├── dino.js
├── assets/
└── README.md
```

## Install the raylib package

Run this once, at the root:

```bash
npm install raylib
```

This creates `node_modules/` at the root.

## How to run the program

From the root, run the main entry point with Node.js:

```bash
node main.js
```

## Keep node_modules in .gitignore

Keep `node_modules/` out of git. Add the line below to `.gitignore` at the root:

```text
node_modules/
```
