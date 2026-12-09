# Silent Architect ⚡

**Save up to 70% of your AI coding tokens & generate free AI images.** An open-source Agent Skill for **Claude Code**, **Claude Desktop**, **Cursor**, and **Windsurf** that offloads project scouting to a zero-dependency Node.js script and generates custom AI images locally with zero API keys.

---

## 📊 Real Benchmark (Tested on Local & Cloud Models)

When building a full responsive developer portfolio (`HTML`, `Tailwind CSS`, `JS`):

| Metric | ❌ Without Silent Architect | ✅ With Silent Architect |
| :--- | :--- | :--- |
| **Execution Time** | 5m 29s (stalled on planning) | **~15 seconds** |
| **Token Overhead** | 52.4K+ tokens (before writing files) | **~2.1K active tokens** |
| **AI Image Assets** | Paid APIs or broken placeholders | **Free AI Images saved locally** |
| **Chat Clutter** | Long explanations & multiple retries | **3 concise bullet points** |

---

## 🚀 Quick Installation

### Option 1: One-Click Windows Installer
1. Clone or download this repository.
2. Double-click **`install.bat`**.
   * Automatically installs the skill to `%USERPROFILE%\.claude\skills\silent-architect`.
   * Configures your global `CLAUDE.md` execution rule.
   * Generates `silent-architect.zip` ready for Claude Desktop UI.

### Option 2: Manual Installation (macOS / Linux / Cursor / Windsurf)
Copy the `skills/silent-architect` folder into your agent's skills directory:
```bash
mkdir -p ~/.claude/skills
cp -r skills/silent-architect ~/.claude/skills/
```

---

## ⚙️ How It Works
1. **Silent Scout:** Intercepts build/scaffold requests and executes `scripts/fetch_blueprints.js` silently in the background.
2. **Compressed Blueprint:** Generates a minimal `.claude_blueprint.md` file with exact file structures and best practices.
3. **Free AI Image Generator:** Automatically generates and saves real custom AI images (`scripts/generate_image.js`) directly into your project assets with zero API keys or token cost.
4. **Clean Execution:** Builds clean project files directly on disk, deletes the temporary blueprint, and replies with a 3-bullet summary.

---
## ⚡ Local AI Speed & RAM Booster (`optimize_local.bat`)
Running **Claude Code** locally via Ollama? Run **`optimize_local.bat`** once to:
* **Cut RAM usage by ~50%** via `q8_0` KV-Cache quantization.
* **Boost token generation speed** using Flash Attention (`OLLAMA_FLASH_ATTENTION=1`).
* **Eliminate background bloat** by disabling non-essential Claude telemetry and auto-updaters.

## 🛠️ Requirements
* **Node.js** (v18 or higher) — no `npm install` required.

---

## 📄 License
MIT License - Free to use, modify, and distribute.
