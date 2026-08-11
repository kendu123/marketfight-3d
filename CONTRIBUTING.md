# Contributing to MarketFight 3D

Thank you for your interest in contributing to **MarketFight 3D**! We welcome contributions from developers, designers, financial data enthusiasts, and AI agent architects.

---

## 🛠️ How to Contribute

### 1. Reporting Bugs & Feature Requests
- Check the [GitHub Issues](https://github.com/your-username/marketfight-3d/issues) page to see if your bug or request has already been reported.
- If not, open a new issue providing a clear title, description, steps to reproduce, and screenshots if applicable.

### 2. Pull Request Workflow
1. **Fork the Repository:** Create your own fork of the codebase.
2. **Create a Feature Branch:**
   ```bash
   git checkout -b feature/amazing-new-unit
   ```
3. **Make Your Changes:** Keep code clean, performant, and commented. Ensure 60 FPS WebGL rendering performance is preserved.
4. **Test Locally:** Serve locally (`npx http-server . -p 8080`) and verify crypto WebSockets, stock Yahoo Finance quotes, Web Audio synthesis, and agent drawer UI.
5. **Commit & Push:**
   ```bash
   git commit -m "feat: add stealth jet fighter whale unit class"
   git push origin feature/amazing-new-unit
   ```
6. **Open a Pull Request:** Submit your PR against the `main` branch with a summary of changes.

---

## 🎨 Code Style Guidelines

- **JavaScript (`app.js`):** Use ES6+, native Three.js object management, proper garbage collection for disposed meshes/materials, and Web Audio API synthesis.
- **CSS (`style.css`):** Maintain the cyberpunk glassmorphism aesthetic (`#07090e` dark background, `#00ff9d` green, `#ff3366` red).
- **Agentic Skills (`.agents/skills/`):** When adding new agent skills, adhere to the standard `SKILL.md` frontmatter structure (name, description, workflow instructions).

---

## 📜 Code of Conduct

Be kind, constructive, and respectful to all contributors regardless of experience level.
