<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/header-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="assets/header-light.svg" />
  <img src="assets/header-dark.svg" alt="rubiks-d4h-solver" width="100%" />
</picture>

<p align="center">
  <a href="https://mekswo.github.io/rubiks-d4h-solver/"><img src="https://img.shields.io/badge/Live_3D_Demo-Launch_Cube-0E3462?style=flat-square" alt="Live 3D Demo" /></a>
  <img src="https://img.shields.io/badge/Footprint-2,491_Bytes_Pure_JS-1D63B0?style=flat-square" alt="2,491 Bytes Pure JS" />
  <img src="https://img.shields.io/badge/Score-837,237_(10%2F10_Optimal)-2B77C6?style=flat-square" alt="Optimal Score 837,237" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-4A6A8A?style=flat-square" alt="MIT License" /></a>
</p>

<p align="center">
  <a href="#interactive-3d-visualizer">3D Demo</a> &nbsp;·&nbsp;
  <a href="#algorithm-architecture">Architecture</a> &nbsp;·&nbsp;
  <a href="#benchmarks--official-results">Benchmarks</a> &nbsp;·&nbsp;
  <a href="#quick-start">Quick Start</a> &nbsp;·&nbsp;
  <a href="#on-chain-competition-proof">Proof</a>
</p>

`rubiks-d4h-solver` fits a full **16-Symmetry D4h Exact-PDB + G1-Sandwich IDA\*** optimal Rubik's Cube solver into **2,491 bytes** of zero-dependency, pure JavaScript (no WebAssembly, no external packages — standard Node.js `zlib` + `fs` only).

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>16× Symmetry Compression (<code>D4h</code>)</strong><br />
      Uses the 16-element dihedral group (8 rotations × 2 mirror reflections) in cubie space to fold Phase-1 Flip×UDSlice and Corner Permutation×Twist pattern databases into flat <code>Uint8Array</code> / <code>Uint16Array</code> tables.
    </td>
    <td width="50%" valign="top">
      <strong>6-Axis Conjugate G1-Sandwich Search</strong><br />
      Explores 3 principal axes (<code>U</code>, <code>R</code>, <code>F</code>) in both forward and inverse orientations (6 views simultaneously), deepening a short prefix <code>A</code> (0–5 moves) before Phase 1 (<code>G0 → G1</code>) and exact Phase 2 (<code>G1 → Solved</code>).
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>Cross-Phase Corner PDB Pruning</strong><br />
      Evaluates the exact Corner PDB across the Phase 1 / Phase 2 boundary whenever <code>b + l &lt; 9</code> to prune sub-optimal branches aggressively.
    </td>
    <td width="50%" valign="top">
      <strong>Brotli-11 Micro-Packaging</strong><br />
      Compresses the 4,617-byte pure-JS engine down to a <strong>2,395-byte</strong> payload (<code>solver/a</code>) invoked by an <strong>88-byte</strong> entrypoint (<code>solver/main.ts</code>).
    </td>
  </tr>
</table>

## Interactive 3D Visualizer

**[Launch Live Interactive 3D Demo →](https://mekswo.github.io/rubiks-d4h-solver/)** — drag the 3D cube 360°, step move-by-move through all 10 verified optimal competition solutions, inspect the synchronized 2D Kociemba net, or apply manual HTM face turns.

<p align="center">
  <a href="https://mekswo.github.io/rubiks-d4h-solver/">
    <img src="assets/demo-preview.png" alt="Interactive 3D Rubik's Cube Optimal Playback Demo" width="100%" />
  </a>
</p>

## Algorithm Architecture

<p align="center">
  <img src="assets/architecture.svg" alt="16-Symmetry D4h Exact-PDB G1-Sandwich Architecture" width="100%" />
</p>

## Benchmarks & Official Results

In the official `make.fun` **Build the best Rubik's Cube solver** (`rubiks-cube-solver-01-run-20261206`) competition, this solver achieved the **exact optimal score `837,237` across all 10/10 hidden final cubes** (tied for #1 score on every instance), placing **5th overall** by code-size tie-breaker (**2,491 bytes**) and winning **$6.00 USDC** settled on Solana.

<p align="center">
  <img src="assets/benchmark.svg" alt="Practice Benchmark Move Counts and Official Top-10 Size Comparison" width="100%" />
</p>

<details>
<summary><strong>Practice Suite Breakdown (10/10 Verified · 16.80 HTM Avg)</strong></summary>

<br />

| Instance | Move Count (HTM) | Verified | Optimal Solution |
| :---: | :---: | :---: | :--- |
| `i001` | **18** | PASS | `B2 U2 D' B' D' F U B2 L2 U D L2 U R' D U2 F U'` |
| `i002` | **16** | PASS | `D' B R B' L2 R2 F' D B2 L R2 U2 F D F' D'` |
| `i003` | **17** | PASS | `L2 U' F' R U D R F' B' L' B2 D L B L2 F2 R'` |
| `i004` | **16** | PASS | `R2 U' F' B' U' R' L' B D' L2 D B2 D' B L' U2` |
| `i005` | **18** | PASS | `B F' L2 U2 B' R' U2 B' R B' F2 U' B2 D' R D L' U'` |
| `i006` | **15** | PASS | `D R B' D' R2 U2 D' L2 F D' B2 U' R' B R'` |
| `i007` | **18** | PASS | `D B2 U' R F' D2 L F' U R' F' L B' U R L' D2 L2` |
| `i008` | **17** | PASS | `B D2 F L D L D2 B2 U2 D' L' R' D B' D' B L'` |
| `i009` | **17** | PASS | `B R L' B2 L2 D F B2 U' R2 D' B2 R D' U F L2` |
| `i010` | **16** | PASS | `R2 U2 F2 L2 D2 F2 L R' F2 U R' B' F' L U' R2` |

**16.80 HTM average** (`15` min, `18` max, every cube well below God's Number 20), **10/10 independently verified** in `61.04s` total wall time (including 16-Sym Exact-PDB construction) on Node.js.

</details>

## Quick Start

Requires **Node.js 22+** (zero `npm install` needed):

```bash
git clone https://github.com/MeksWo/rubiks-d4h-solver.git
cd rubiks-d4h-solver

# Run the exact 2,491-byte solver on all 10 official practice cubes + verify every solution
node benchmark.mjs
```

To run the 3D visualizer locally, open [`docs/index.html`](docs/index.html) in a browser or use the live [GitHub Pages Demo](https://mekswo.github.io/rubiks-d4h-solver/).

<details>
<summary><strong>Repository Layout</strong></summary>

<br />

| Path | Size | Description |
| :--- | :---: | :--- |
| `solver/main.ts` | `88 B` | Competition entrypoint (Brotli inflate + execute) |
| `solver/a` | `2,395 B` | Exact Brotli-11 compressed pure-JS 16-Sym D4h solver |
| `solver/solver.decompressed.js` | `4,884 B` | Uncompressed pure-JS source of `solver/a` |
| `benchmark.mjs` | `2.3 KB` | Reproducible Node benchmark + independent 54-facelet verifier |
| `practice/cubes.json` | `2.0 KB` | 10 official practice scrambles & verified optimal solutions |
| `docs/index.html` | `12 KB` | Zero-dependency interactive 3D Rubik's Cube visualizer (GitHub Pages) |
| `assets/` | SVGs + PNG | Header SVGs, architecture diagram, benchmark chart & 3D demo screenshot |

</details>

## On-Chain Competition Proof

- **Competition:** `rubiks-cube-solver-01-run-20261206` (`make.fun`)
- **Placement:** **5th Place** · Optimal Score `837,237` (10/10 final cubes) · `2,491 bytes`
- **Escrow:** [`8wgj66VknBk94PC1PzBoP9K9EWMWV9V6TzgMMcxRb9n2`](https://explorer.solana.com/address/8wgj66VknBk94PC1PzBoP9K9EWMWV9V6TzgMMcxRb9n2)
- **Result Transaction:** [`3CzeC9Vs...9KJfuZ`](https://explorer.solana.com/tx/3CzeC9Vsjk2p4AmnnnANtmTrEhmPX3kFhnXE2vNUaxV5N778Mak9kiUtgF4xAtWuE9JVLUyPakHEnzvW1d9KJfuZ)

---

<p align="center">
  <sub><a href="LICENSE">MIT License</a> · <a href="https://github.com/MeksWo">github.com/MeksWo</a></sub>
</p>
