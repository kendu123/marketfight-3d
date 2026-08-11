---
name: system-architect
description: "Technical System Architect skill for designing system architecture, 3D graphics pipelines, live market data streams, data schemas, and state management structures."
category: architecture
risk: safe
tags: "[architecture, system-design, threejs, web-sockets, graphics-pipeline]"
date_added: "2026-08-10"
---

# system-architect

## Purpose

The `system-architect` skill designs the technical architecture, data pipelines, rendering engine contracts, and state management for high-performance web applications and 3D games.

## Technical Architecture Blueprint

1. **Rendering Subsystem (Three.js):**
   - WebGL 3D Scene with Orbit Controls, Orthographic Tactical Camera toggles, and Bloom Shaders.
   - Procedural Mesh Generation for Infantry, Tanks, Rockets, Projectiles, and Terrain Grid.
   - Particle System Engine for explosions, laser fire, and smoke trails.

2. **Market Data Pipeline:**
   - Real-time Depth Parser supporting REST polling and WebSockets (Binance API `depth?symbol=BTCUSDT&limit=20` / Coinbase public depth / Yahoo stock simulated stream).
   - Order Book Normalizer: Aggregates top 20 Bid levels and Ask levels into actionable volume pressure metrics.

3. **Orchestra UI State Machine:**
   - Real-time Agent Event Emitter broadcasting agent status, logs, current phase, and active tasks to the Agent HUD.
