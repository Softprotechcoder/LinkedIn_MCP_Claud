# LinkedIn MCP — System Design

An interactive system design reference for automating LinkedIn with Claude AI via the Model Context Protocol (MCP). Covers 3 distinct approaches with architecture diagrams, sequence flows, data models, and a comparison framework.

## Overview

This is a single-page HTML app that documents how to connect Claude Desktop or Cline (VS Code) to LinkedIn through three different MCP server strategies.

| Approach | Method | Best for |
|---|---|---|
| 01 · Browser Automation | Patchright Chromium headless browser | Reading jobs, profiles, sending DMs |
| 02 · Official API | Custom FastMCP server + LinkedIn REST API | Reliable posting, profile management |
| 03 · n8n Workflow | Self-hosted n8n with MCP Trigger node | Full pipeline automation + scheduling |

## Structure

```
LinkedIn_Claud_MCP/
├── index.html      # Main app shell, tab layout, all content sections
├── styles.css      # Dark theme design system (CSS variables, components)
├── diagrams.js     # All Mermaid diagram source strings (DIAGRAMS object)
└── app.js          # Tab switching + Mermaid render logic
```

## Running Locally

Open `index.html` directly in a browser — no build step or server required.

```bash
# macOS / Linux
open index.html

# Windows
start index.html
```

Diagrams are rendered client-side via [Mermaid 10.6.1](https://mermaid.js.org/) loaded from CDN. An internet connection is required on first load for the CDN script and Google Fonts.

## Tabs

| Tab | Content |
|---|---|
| 00 · Overview | Full architecture map, capability matrix across all 3 approaches |
| 01 · Browser Automation | Component + sequence diagrams, setup steps, MCP tool reference |
| 02 · Official API | Component + sequence diagrams, FastMCP server skeleton, OAuth scopes, rate limits |
| 03 · n8n Workflow | Component + sequence diagrams, n8n setup steps, workflow templates |
| 04 · Data Models | ER diagram, `search_jobs` and `create_post` input/output schemas |
| 05 · Comparison | Decision flowchart, recommended production stack, tradeoff summary |

## Approach Quick Start

### Approach 1 — Browser Automation (fastest setup)

```bash
# 1. Install uv
curl -LsSf https://astral.sh/uv/install.sh | sh

# 2. Login once (opens a browser window)
uvx linkedin-scraper-mcp@latest --login

# 3. Add to ~/.config/claude/claude_desktop_config.json
{
  "mcpServers": {
    "linkedin": {
      "command": "uvx",
      "args": ["linkedin-scraper-mcp@latest"],
      "env": { "UV_HTTP_TIMEOUT": "300" }
    }
  }
}
```

### Approach 2 — Official API

Requires a LinkedIn Developer App with `w_member_social` scope. Run the included `auth_setup.py` once to obtain and cache an OAuth token, then wire `server.py` (FastMCP) into Claude Desktop.

```json
{
  "mcpServers": {
    "linkedin-api": {
      "command": "python",
      "args": ["server.py"]
    }
  }
}
```

### Approach 3 — n8n Workflow

```bash
# Run n8n locally
npx n8n
# or
docker run -d -p 5678:5678 n8nio/n8n
```

Then add the MCP proxy in Claude Desktop config pointing at `http://localhost:5678`.

## Diagram Compatibility Notes

All Mermaid diagrams are written for **Mermaid 10.6.1** with these constraints:

- No `\n` inside node labels — use `<br/>` only
- No `direction` inside subgraphs
- No `<-->` bidirectional arrows — use two separate arrows
- No `A --> B & C` multi-target syntax
- No emoji in subgraph or node labels
- No `<br/>` in `participant as` aliases

## Tech Stack

- **Mermaid 10.6.1** — diagram rendering
- **JetBrains Mono** — monospace font
- **Syne** — display / heading font
- Vanilla HTML, CSS, JS — zero dependencies beyond CDN assets
