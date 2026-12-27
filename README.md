# Open LLM API Pricing Ledger & CLI Estimator

[![Live Calculator](https://img.shields.io/badge/Interactive_Calculator-ApiBurnRate.com-0f172a?style=flat-square)](https://apiburnrate.com/calculators/llm-api-cost/)
[![Open JSON API](https://img.shields.io/badge/JSON_API-CC0--1.0-10b981?style=flat-square)](https://apiburnrate.com/api/models.json)
[![Last Verified](https://img.shields.io/badge/Rates_Verified-2026--12--27-2563eb?style=flat-square)](https://apiburnrate.com/compare/openai-vs-anthropic-vs-gemini-pricing/)

A clean, audited late-2026 **LLM API token pricing dataset** (`models.json` — **16 verified models**) and zero-dependency Node.js CLI calculator covering **OpenAI**, **Anthropic**, and **Google Gemini** — maintained by **[ApiBurnRate.com](https://apiburnrate.com/)**.

---

## Verified Late-2026 LLM API Rates (USD / 1M Tokens — 16 Models)

| Model | Provider | Tier | Context | Input / 1M | Output / 1M | Cached In / 1M | Cache Off | Batch API |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| **Gemini 2.5 Flash-Lite** | Google | Economy | 1M | $0.10 | $0.40 | $0.01 | 90% | 50% off |
| **GPT-6 Luna** | OpenAI | Economy | 256K | $0.10 | $0.50 | $0.01 | 90% | 50% off |
| **Claude Haiku 5.5** | Anthropic | Economy | 200K | $0.10 | $0.50 | $0.01 | 90% | 50% off |
| **Gemini 3.8 Flash** | Google | Mid-Tier | 1M | $0.75 | $3.75 | $0.075 | 90% | 50% off |
| **GPT-6.1 Terra** | OpenAI | Mid-Tier | 400K | $1.00 | $5.00 | $0.05 | 95% | 50% off |
| **Gemini 4 Hydrogen** | Google | Mid-Flagship | 2M | $1.50 | $7.50 | $0.075 | 95% | 50% off |
| **GPT-6.2 Sol** | OpenAI | Flagship | 400K | $2.00 | $10.00 | $0.10 | 95% | 50% off |
| **Claude Sonnet 5.5** | Anthropic | Flagship | 1M | $2.00 | $10.00 | $0.10 | 95% | 50% off |
| **Claude Sonnet 5.6** | Anthropic | Flagship | 1M | $2.00 | $10.00 | $0.10 | 95% | 50% off |
| **Gemini 4 Neon** | Google | Flagship | 2M | $3.00 | $15.00 | $0.15 | 95% | 50% off |
| **Claude Opus 5.5** | Anthropic | Frontier | 1M | $4.00 | $20.00 | $0.20 | 95% | 50% off |
| **Claude Opus 5.6** | Anthropic | Frontier | 1M | $4.00 | $20.00 | $0.20 | 95% | 50% off |
| **Gemini 4 Carbon** | Google | Frontier | 2M | $4.00 | $20.00 | $0.20 | 95% | 50% off |
| **GPT-6.2 Astra** | OpenAI | Frontier Pro | 400K | $8.00 | $40.00 | $0.40 | 95% | 50% off |
| **GPT-6.3 Astra** | OpenAI | Frontier Pro | 400K | $8.00 | $40.00 | $0.40 | 95% | 50% off |
| **Claude Fable 5.2** | Anthropic | Frontier Pro | 1M | $8.00 | $40.00 | $0.40 | 95% | 50% off |

---

## Fetch Live JSON via Edge API (CORS Enabled, CC0-1.0)

```bash
curl -s https://apiburnrate.com/api/models.json | jq '.models[] | {name, provider, inputPer1M, outputPer1M, cachedInputPer1M}'
```

```js
const res = await fetch('https://apiburnrate.com/api/models.json');
const { lastUpdated, models } = await res.json();
```

---

## Zero-Dependency CLI Usage

Run instant monthly and annual burn-rate projections from your terminal (Node.js 18+):

```bash
# Default: 100K req/mo, 1,500 input tokens, 400 output tokens, 50% prompt cache hit rate
node bin/apiburnrate.mjs

# Document RAG batch job: 10K docs/mo, 12K in / 800 out, 30% cache, 50% Batch API
node bin/apiburnrate.mjs --requests 10000 --in 12000 --out 800 --cache 30 --batch

# Machine-readable JSON output for FinOps / CI checks
node bin/apiburnrate.mjs --requests 250000 --in 4000 --out 700 --cache 70 --json
```

---

## Interactive Web Calculators & Engineering Guides

- **[LLM API Cost Calculator](https://apiburnrate.com/calculators/llm-api-cost/)** — Live sliders, prompt caching (0%–90%), 50% Batch toggle, and visual provider bars.
- **[AI Agent ROI Calculator](https://apiburnrate.com/calculators/ai-agent-roi/)** — Multi-step agent token burn vs. human labor savings & payback period.
- **[GPU Rental vs. API Break-Even Calculator](https://apiburnrate.com/calculators/gpu-rental-vs-api/)** — H100 / A100 / L40S cluster TCO vs. serverless APIs.
- **[RAG Pipeline Cost Calculator](https://apiburnrate.com/calculators/rag-pipeline-cost/)** — Indexing embeddings + Vector DB + LLM generation breakdown.
- **[Context Window & Token Cost Estimator](https://apiburnrate.com/calculators/context-window-token-estimator/)** — Local prompt token counter with 1-call & 1,000-call standard vs. cached tables.
- **[Prompt Caching Cost Savings Guide](https://apiburnrate.com/guides/prompt-caching-cost-savings/)** — Write-surcharge break-even math across OpenAI, Anthropic, and Google.
- **[Open Data & Embeddable Widget Docs](https://apiburnrate.com/open-data/)** — Free responsive `<iframe>` embed snippet for developer blogs and FinOps dashboards.

## Contributing Price Updates

Spotted an official vendor price drop or new model launch? Open a Pull Request editing `models.json` with a link to the provider's official pricing page, or email `hello@apiburnrate.com`.

## License

- CLI & scripts: **MIT**
- `models.json` pricing dataset: **CC0-1.0** (Public Domain — attribution to [ApiBurnRate.com](https://apiburnrate.com/) appreciated).
