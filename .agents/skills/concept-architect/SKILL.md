---
name: concept-architect
description: "Product and Game Concept Architect skill for defining project requirements, Game Design Documents (GDD), core gameplay loops, orderbook pressure mapping rules, and user stories."
category: planning
risk: safe
tags: "[concept, gdd, prd, game-design, requirements]"
date_added: "2026-08-10"
---

# concept-architect

## Purpose

The `concept-architect` skill handles the ideation and specification phase of software and game applications. It creates Game Design Documents (GDD), Product Requirement Documents (PRD), unit-to-market mapping rules, and UX flow specifications.

## Key Responsibilities

1. **Product Requirements (PRD):** Define user stories, target market, data sources, and functional goals.
2. **Game Design Document (GDD):**
   - Core gameplay mechanics: Green (Buy Bids) vs. Red (Sell Asks).
   - Unit Hierarchy: 
     - Light Volume (< $10k limit depth) -> Infantry squad.
     - Medium Volume ($10k - $50k depth) -> Armored Tanks.
     - High Volume / Whale Wall (> $50k depth) -> Rocket Batteries & Heavy Artillery.
   - Clash Mechanics: Tug-of-war clash zone moving dynamically with Bid/Ask volume delta.
   - Win Condition: 100% order dominance or base overrun triggers victory explosion and round reset.
3. **UX & Visual Theme:** Cyberpunk / Tactical Holographic Command HUD.
