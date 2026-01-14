# 🛡️ RPGERAL - A Universal RPG Manager & Sheet Generator

An **open-source**, community-driven web application designed to simplify character creation and session management across multiple tabletop RPG systems.

While the project launches with a primary focus on the **Ordem Paranormal** system, it is architected to be a universal repository where any system can be integrated through simple data structures.

## 🚀 The Vision

The goal is to bridge the gap between a static PDF character sheet and a complex Virtual Tabletop (VTT). This tool is built for players who want a sleek, automated UI that handles the math, and Game Masters (GMs) who need a lightweight way to manage combat and share story elements in real-time.

---

## ✨ Core Functionalities

### 1. Automatic Character Sheet Generation

* **System-Specific Logic:** Automated calculation of attributes, skills, and defenses.
* **Dynamic UI:** The interface adapts its visual style (fonts, colors, and layouts) to match the "vibe" of the chosen RPG system (e.g., a dark, investigative aesthetic for *Ordem Paranormal*).
* **Export Options:** Generate print-ready PDFs or digital-first interactive sheets.

### 2. Multi-System Repository

* **Open-Source & Extensible:** Built to allow the community to add new RPG systems via JSON configuration files without needing to rewrite core logic.
* **Universal Engine:** A modular architecture that handles common RPG tropes (HP, Sanity, Inventory, Leveling) across different rulesets.

---

## 🗺️ Roadmap: Future Functionalities

We are moving toward a "VTT-lite" experience focused on speed and ease of use:

* **⚔️ Real-Time Combat System:**
* **Shared Dice Roller:** A global log where all players and the GM can see rolls instantly.
* **Live Status Tracking:** A centralized dashboard where the GM can monitor and modify player HP, Sanity, and status effects in real-time.


* **📁 Asset & Folder Manager:**
* **GM Handouts:** A system for GMs to upload and "reveal" letters, maps, and clues to players during a session.
* **Image Optimization:** High-quality visuals that load instantly for all participants.


* **👥 Room Management:** * Private sessions where players can join a specific "Room" to link their sheets to the GM's dashboard.

---

## 🛠️ Tech Stack

This project is built using a modern React stack for maximum performance and community contribution:

* **Framework:** [React 18](https://react.dev/) (Powered by [Vite](https://vitejs.dev/))
* **Backend & Auth:** [Supabase](https://supabase.com/) (Real-time database, Authentication, and Storage)
* **Styling:** [Tailwind CSS](https://tailwindcss.com/)
* **Icons:** [Lucide React](https://lucide.dev/)
* **Routing:** [React Router](https://reactrouter.com/)
* **State Management:** React Context API (Auth) & [Zustand](https://github.com/pmndrs/zustand) (Game State)

---

## 🤝 How to Contribute

We welcome contributions from the community! Before you start, please read our **[Contributing Guide](CONTRIBUTING.md)** to understand:

- 📜 **Legal Agreement:** What happens to your code when you contribute
- 🛠️ **Contribution Types:** System data, UI/UX, translations, and more
- 🚀 **Development Process:** How to fork, branch, and submit PRs
- 🎨 **Code Style Guide:** React patterns, Tailwind conventions, and i18n requirements

### Quick Start for Contributors

1. **Fork** the repository
2. **Read** [CONTRIBUTING.md](CONTRIBUTING.md) carefully
3. **Pick** an issue or propose a new feature
4. **Submit** a Pull Request following our guidelines

### Ways to Contribute

- 🌐 **Add New RPG Systems:** Create JSON schemas for D&D 5E, Tormenta20, Call of Cthulhu, etc.
- 🎨 **Improve UI/UX:** Enhance components, add animations, optimize mobile experience
- 🌍 **Translate:** Add support for Spanish, French, German, and more languages
- 🐛 **Fix Bugs:** Help us squash issues reported by the community
- 📖 **Documentation:** Improve guides, add examples, write tutorials

---

## 📄 License

This project's source code is **Source Available**. You are welcome to view the code and contribute via Pull Requests to improve the official RPGERAL platform. However, **redistribution, hosting of separate instances, or commercial use** of this code is strictly **prohibited** without explicit written permission from the project maintainers.

By contributing to this project, you agree to the terms outlined in [CONTRIBUTING.md](CONTRIBUTING.md).
