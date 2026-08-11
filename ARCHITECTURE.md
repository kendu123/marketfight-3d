# MarketFight 3D - Technical Architecture

This document details the software architecture, WebGL rendering pipeline, data stream integration, Web Audio synthesis, and agent orchestra system powering **MarketFight 3D**.

---

## 🏗️ System Overview

```
                      +-----------------------------+
                      |   Financial Data Sources    |
                      |  - Binance Live WebSockets  |
                      |  - Yahoo Finance Chart API  |
                      +--------------+--------------+
                                     |
                                     v
                      +-----------------------------+
                      |  Real-Time Orderbook Engine |
                      |   (bids/asks & buyRatio)    |
                      +--------------+--------------+
                                     |
                                     v
                      +-----------------------------+
                      |    Three.js 3D WebGL Scene  |
                      |  - Dynamic Terrain          |
                      |  - Clash Line Interpolation |
                      |  - Procedural Unit Factories|
                      +--------------+--------------+
                                     |
              +----------------------+----------------------+
              |                                             |
              v                                             v
+---------------------------+                 +---------------------------+
|  Web Audio API Synthesizer |                 | 7-Agent Orchestra Drawer  |
|  - Cannon Explosions      |                 | - Telemetry Log Stream    |
|  - Laser & Plasma Blasts  |                 | - Skill CLI Specs         |
|  - Victory Fanfare        |                 +---------------------------+
+---------------------------+
```

---

## 🔌 1. Data Ingestion Architecture

- **Crypto Pair Feeds (`wss://stream.binance.com:9443`):**
  - Subscribes to Binance `@depth20@100ms` WebSockets.
  - Ingests real-time 20-level order depth updated every 100 milliseconds.
- **Stock Ticker Feeds (`https://query1.finance.yahoo.com/v8/finance/chart/`):**
  - Fetches regular market prices and 1-day chart stats via a CORS-proxy layer (`api.allorigins.win`).
  - Synthesizes 15-level depth centered dynamically around live regular market price.

---

## 🎨 2. Three.js Rendering Pipeline

- **Scene Configuration:** ACESFilmicToneMapping (`exposure: 1.35`), directional sun shadow maps (`PCFSoftShadowMap`, 1024x1024), exponential fog.
- **Dynamic Terrain & Territory Scaling:**
  - Multi-color vertex-shaded plane geometry with heightmap displacement.
  - Holographic Green & Red Territory meshes scale and shift position dynamically along the Mid Price Clash Line (`smoothClashX`).
- **Engulfed Unit Dissolution:**
  - When units are overtaken by opponent territory color, they dissolve into energy particles and trigger rear bunker command to spawn replacement units.

---

## 🔊 3. Web Audio API Synthesis

- Uses native `window.AudioContext` for zero-dependency procedural audio synthesis:
  - **Explosion:** Low-pass filtered noise buffer + sub-bass triangle pitch drop.
  - **Laser/Gunshot:** Sawtooth pitch-down frequency sweep.
  - **Plasma Cannon:** Low-end square-wave pulse.
  - **Dissolve Chime:** Sine wave pitch-up sweep.
  - **Victory:** 4-note triangle-wave chord blast.

---

## 🎼 4. Agent Orchestra Specification

Located in `.agents/skills/*`:

1. `dev-orchestrator`: Workflow conductor.
2. `concept-architect`: Product design & unit rules.
3. `system-architect`: WebGL & network specs.
4. `core-developer`: Three.js graphics & physics.
5. `qa-balance-engineer`: 60 FPS profiling & win triggers.
6. `devops-release`: Web packaging & static hosting.
7. `liveops-maintainer`: Telemetry logging.
