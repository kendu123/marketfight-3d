---
name: liveops-maintainer
description: "LiveOps Maintainer skill for streaming live API telemetry, orderbook data health monitoring, agent activity logs, and post-launch updates."
category: operations
risk: safe
tags: "[liveops, telemetry, monitoring, analytics, orderbook-feed]"
date_added: "2026-08-10"
---

# liveops-maintainer

## Purpose

The `liveops-maintainer` skill monitors real-time market data feed health, tracks active user telemetry, displays continuous agent logs, and manages live feature updates.

## Key Capabilities

1. **Market Feed Telemetry:** Monitor WebSocket ping/pong latency, order depth update frequency, and API rate limits.
2. **Live Agent Activity Streaming:** Stream logs to the Agent Orchestra HUD showing agent thought loops, state updates, and metrics.
3. **Dynamic Configuration:** Allow live toggling of tickers (BTC/USDT, ETH/USDT, SOL/USDT, AAPL, TSLA) and feed modes (Live Crypto WebSocket vs. Real-time Equity Polling vs. Simulated Stress Feed).
