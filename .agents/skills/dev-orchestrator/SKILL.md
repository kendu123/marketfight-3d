---
name: dev-orchestrator
description: "Master conductor skill for orchestrating multi-agent software and game development lifecycles across ideation, architecture, implementation, QA, deployment, and live operations."
category: orchestration
risk: safe
tags: "[orchestrator, workflow, multi-agent, sdlc, gdlc]"
date_added: "2026-08-10"
---

# dev-orchestrator

## Purpose

The `dev-orchestrator` skill acts as the central conductor for multi-agent software and game development projects. It coordinates specialized agents (`concept-architect`, `system-architect`, `core-developer`, `qa-balance-engineer`, `devops-release`, and `liveops-maintainer`), tracks lifecycle progress, enforces quality phase gates, and manages task handoffs.

## When to Use

Use this skill when:
- Managing a complex software or game project end-to-end.
- Coordinating multiple specialized agents to complete a software development pipeline.
- Routing tasks to the appropriate phase specialist agent.
- Checking project phase status and enforcing completion criteria.

## Core Orchestra Roster

1. **🎼 Dev Orchestrator (`dev-orchestrator`)**: Workflow master & task router.
2. **💡 Concept Architect (`concept-architect`)**: Ideation, PRD, GDD, feature specs.
3. **📐 System Architect (`system-architect`)**: System design, schemas, API contracts, engine blueprints.
4. **⚔️ Core Developer (`core-developer`)**: Code execution, 3D graphics, logic, backend APIs.
5. **🎯 QA Balance Engineer (`qa-balance-engineer`)**: Automated testing, performance profiling, game balancing.
6. **🚀 DevOps Release (`devops-release`)**: Build packaging, CI/CD, cloud & app store deployments.
7. **🛰️ LiveOps Maintainer (`liveops-maintainer`)**: Telemetry, live orderbook ingestion monitoring, patching.

## Workflow Phases

```
[Phase 1: Concept] ➔ [Phase 2: Architecture] ➔ [Phase 3: Core Dev] ➔ [Phase 4: QA & Balance] ➔ [Phase 5: Release] ➔ [Phase 6: LiveOps]
```

### Phase Gate Checklist

- **Gate 1 (Concept -> Architecture):** GDD / PRD complete, core loops approved.
- **Gate 2 (Architecture -> Core Dev):** Schemas, API specs, and technical blueprints finalized.
- **Gate 3 (Core Dev -> QA):** Core features & 3D visualization rendering correctly without runtime exceptions.
- **Gate 4 (QA -> Release):** Test suite passed, 60 FPS target met, balance metrics verified.
- **Gate 5 (Release -> LiveOps):** Deployment successful, live endpoints active and serving telemetry.
