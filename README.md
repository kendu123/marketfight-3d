# ⚔️ MarketFight 3D

> **Live Orderbook 3D Battlefield & Orchestrated Agentic AI Engine**  
> *Transform real-time stock & crypto spot order books into an immersive 3D Three.js tactical battlefield.*

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Three.js](https://img.shields.io/badge/Three.js-r128-black.svg)](https://threejs.org/)
[![Web Audio API](https://img.shields.io/badge/Web_Audio-Procedural-blue.svg)](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
[![Binance WS](https://img.shields.io/badge/Binance-Live_WebSocket-yellow.svg)](https://binance-docs.github.io/apidocs/spot/en/)
[![Yahoo Finance API](https://img.shields.io/badge/Yahoo_Finance-Live_API-purple.svg)](https://finance.yahoo.com/)

---

## 🌟 Overview

**MarketFight 3D** is a real-time market visualization engine and agentic AI orchestra. It ingests live order depth and real-time market feeds (Bids & Asks) from global financial markets and renders them as opposing military forces clashing on a dynamic 3D battlefield.

- 🟢 **Buy Forces (Bids):** Green Infantry, Armored Tanks, Rocket Trucks, and Cybernetic Mecha Robots pushing right.
- 🔴 **Sell Forces (Asks):** Red Infantry, Armored Tanks, Rocket Trucks, and Cybernetic Mecha Robots pushing left.
- 💥 **Clash Line Physics:** The frontline position shifts dynamically in real-time based on live buy/sell volume pressure.
- ⚡ **Swallowed Territory Elimination:** Expanding territory color engulfs enemy units, dissolving them into energy particles and triggering rear-base command to dispatch fresh reinforcements.

### 📡 Real-Time Live Data Streaming
1. **Crypto Pairs (`BTCUSDT`, `ETHUSDT`, `SOLUSDT`, etc.):** 
   - Connects to **Live Binance WebSockets** (`wss://stream.binance.com:9443`).
   - Ingests **100% REAL-TIME 20-level orderbook depth (Bids & Asks)** updated every **100ms** straight from the exchange orderbook in real time! Zero historical data used!
2. **Stock Tickers (`META`, `NVDA`, `TSLA`, `AAPL`, `MSFT`, etc.):**
   - Ingests **100% REAL-TIME regular, pre-market, and post-market live stock quotes** updated every 3 seconds directly from live stock market feeds.

> **Note:** MarketFight 3D is a **real-time market visualization tool**, NOT a price prediction instrument.

---

## 🚀 Features

- **🔥 Real-Time Crypto Feed:** Direct 100ms L2 orderbook stream via **Binance WebSockets** (`BTC`, `ETH`, `SOL`, `BNB`, `DOGE`, `XRP`, `AVAX`).
- **💻 Real-Time Stock Feed:** Real live market price & daily change % via **Yahoo Finance API** for Magnificent 7, AI stocks, ETFs, and any custom ticker search.
- **🎨 Photorealistic 3D Battlefield:** Multi-color terrain vertex shading (rocky ridges, mud trenches, charred craters), guard towers with rotating spotlights, and dynamic fog.
- **🔊 Procedural Web Audio Engine:** Zero external audio assets! Synthesizes 100% real-time explosions, laser gunshots, mecha plasma blasts, dissolve chimes, and victory fanfare.
- **🤖 Cybernetic Mecha Robots:** Heavy 3D bipedal mecha units featuring dual shoulder plasma cannons, glowing visor cores, and hydraulic leg walk stride physics.
- **🎼 7-Agent Orchestra HUD:** Integrated slide-over drawer monitoring 7 specialized agentic skills (`dev-orchestrator`, `concept-architect`, `system-architect`, `core-developer`, `qa-balance-engineer`, `devops-release`, `liveops-maintainer`).

---

## 🎖️ Battle Unit Legend

| Unit Type | 3D Visual | Order Book Depth Condition | Health (HP) | Weapon System |
| :--- | :--- | :--- | :--- | :--- |
| **Infantry Squad** | 🪖 Platoon of 4 Soldiers | Small Limit Orders (`<$10k`) | 120 HP | Laser Rifles |
| **Armored Tank** | 🚜 Heavy Tread Tank | Medium Limit Walls (`$10k-$50k`) | 100 HP | Articulated Main Cannon |
| **Rocket Truck** | 🚀 Missile Artillery | Whale Orders (`$50k-$100k`) | 80 HP | Arced Missile Salvos |
| **Cyber Robot** | 🤖 Bipedal Heavy Mecha | Mega Whale Orders (`>$100k`) | 150 HP | Dual Plasma Cannons |

---

## ⚡ Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/marketfight-3d.git
cd marketfight-3d
```

### 2. Run Locally
Serve the directory with any static HTTP server:

```bash
# Using npx http-server
npx http-server . -p 8080

# Or using Python 3
python -m http.server 8080
```

### 3. Open in Browser
Navigate to **`http://localhost:8080/`**!

> **Tip:** Click anywhere on the screen or tap **`🔊 AUDIO ON`** in the top right HUD to unlock browser audio playback!

---

## 🎼 7-Agent Orchestra Architecture

MarketFight 3D was built using a structured **1-Agent = 1-Skill** orchestrator architecture:

```
.agents/skills/
├── dev-orchestrator/       # Master Conductor managing workflow phases
├── concept-architect/      # PRD, GDD & unit pressure mapping rules
├── system-architect/       # Technical WebGL pipeline & data stream specs
├── core-developer/         # Three.js 3D rendering & procedural factories
├── qa-balance-engineer/    # 60 FPS profiling & win condition logic
├── devops-release/         # Static packaging & local server hosting
└── liveops-maintainer/     # Real-time WebSocket telemetry & log stream
```

---

## 🤝 Contributing

Contributions are welcome! Please feel free to open an issue or submit a pull request. See [CONTRIBUTING.md](CONTRIBUTING.md) for contribution guidelines.

---

## 📄 License

Distributed under the **MIT License**. See [LICENSE](LICENSE) for details.
