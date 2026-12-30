# Co-build

Hands-on tutorials for Lyzr Agent Studio. Each one goes from raw data to a deployed agent, with the prompts, tools, Knowledge Base settings and sample files.

Site: https://lyzr-agent-studio.github.io

| Co-build | Categories | Data in Studio | Tools |
| - | - | - | - |
| RFP Vendor Agent | Sales, Procurement | Two Knowledge Bases | Firecrawl, unslop skill |
| Support Conversation Review | Retail, Customer support | Knowledge Base | Firecrawl |
| Campaign Analysis Orchestrator | Marketing | Knowledge Base | Firecrawl |
| ABM Campaign Orchestrator | Sales, Marketing | Knowledge Base | Firecrawl |
| Fundraise Room Manager | Research, Finance | Knowledge Base | composio_search, Tavily |
| Invoice Matching Agent | Finance, Procurement | Semantic Data Model, Knowledge Base | Slack |

The first five use the prompts of agents built in Lyzr Agent Studio. The last one follows a public Lyzr blueprint.

## Run it locally

There is no build step. The pages load their steps with `fetch`, so use a local server:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Structure

- `index.html`: home page and category filters
- `codelabs/<name>/content/manifest.json`: step order and titles
- `codelabs/<name>/content/*.html`: one file per step
- `codelabs/<name>/content/kb.json`: text of the Knowledge Base files, used by the visual
- `data/<name>/`: sample files that readers download
- `assets/flow.js`: the raw data to Knowledge Base visual

## Add a co-build

1. Copy a folder in `codelabs/` and change the title in its `index.html`.
2. Edit the step files and `manifest.json`. Give it a new `progressKey`.
3. Put the sample files in `data/<name>/`, and the text of the Knowledge Base files in `kb.json`.
4. Copy a card in the home page. Draw a new cover SVG (560 by 236) and add the category icons. Set `data-category` to one or more of `sales`, `marketing`, `finance`, `retail`, `customer-support`, `research`, `procurement`. To add a category, edit the list in `assets/home.js` and add an `i-<category>` icon at the top of `index.html`.

## Notes

- Companies, people and figures in `data/` are fictional, except `lyzr_kb_vendor.pdf`. That file holds public facts from lyzr.ai, docs.lyzr.ai and security.lyzr.ai, checked on 30 December 2026. Never add customer data or API keys.
- The brand typeface is Aeonik, which needs a licence for web use. The site falls back to Inter until the licensed files are added in `assets/style.css`.
- Studio screenshots come from docs.lyzr.ai, and the blueprint screenshot from lyzr.ai/blueprints.
- Inter and JetBrains Mono use the SIL Open Font License. See `assets/fonts/`.
