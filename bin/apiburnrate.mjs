#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataset = JSON.parse(readFileSync(join(__dirname, '..', 'models.json'), 'utf8'));

function parseArgs(argv) {
  const opts = {
    requests: 100_000,
    inTokens: 1_500,
    outTokens: 400,
    cachePct: 50,
    batch: false,
    provider: null,
    json: false,
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') opts.help = true;
    else if (arg === '--batch' || arg === '-b') opts.batch = true;
    else if (arg === '--json') opts.json = true;
    else if (arg === '--requests' || arg === '-r') opts.requests = Number(argv[++i]);
    else if (arg === '--in' || arg === '-i') opts.inTokens = Number(argv[++i]);
    else if (arg === '--out' || arg === '-o') opts.outTokens = Number(argv[++i]);
    else if (arg === '--cache' || arg === '-c') opts.cachePct = Number(argv[++i]);
    else if (arg === '--provider' || arg === '-p') opts.provider = String(argv[++i] || '').toLowerCase();
  }
  return opts;
}

const opts = parseArgs(process.argv.slice(2));

if (opts.help) {
  console.log(`ApiBurnRate CLI — LLM API Cost Estimator (Verified ${dataset.lastUpdated})
Interactive web tools: https://apiburnrate.com/calculators/llm-api-cost/

Usage:
  apiburnrate [options]

Options:
  -r, --requests <n>    Monthly API requests (default: 100000)
  -i, --in <n>          Average input tokens per request (default: 1500)
  -o, --out <n>         Average output tokens per request (default: 400)
  -c, --cache <0-90>    Prompt cache hit rate percentage (default: 50)
  -b, --batch           Apply 50% asynchronous Batch API discount
  -p, --provider <name> Filter provider: openai | anthropic | google
      --json            Output machine-readable JSON
  -h, --help            Show this help message
`);
  process.exit(0);
}

const cacheFrac = Math.min(90, Math.max(0, Number.isFinite(opts.cachePct) ? opts.cachePct : 0)) / 100;
const reqs = Math.max(0, Number.isFinite(opts.requests) ? opts.requests : 0);
const inTok = Math.max(0, Number.isFinite(opts.inTokens) ? opts.inTokens : 0);
const outTok = Math.max(0, Number.isFinite(opts.outTokens) ? opts.outTokens : 0);

const models = dataset.models.filter((m) =>
  opts.provider ? m.provider.toLowerCase() === opts.provider : true
);

const results = models
  .map((m) => {
    const monthlyIn = reqs * inTok;
    const cachedIn = monthlyIn * cacheFrac;
    const freshIn = monthlyIn - cachedIn;
    const monthlyOut = reqs * outTok;
    const mult = opts.batch && m.supportsBatch ? 1 - m.batchDiscount : 1;
    const monthlyCost =
      ((freshIn / 1e6) * m.inputPer1M +
        (cachedIn / 1e6) * m.cachedInputPer1M +
        (monthlyOut / 1e6) * m.outputPer1M) *
      mult;
    return {
      model: m.name,
      provider: m.provider,
      tier: m.tier,
      monthlyCost: Number(monthlyCost.toFixed(2)),
      annualCost: Number((monthlyCost * 12).toFixed(2)),
      costPer1kRequests: reqs > 0 ? Number(((monthlyCost / reqs) * 1000).toFixed(4)) : 0,
    };
  })
  .sort((a, b) => a.monthlyCost - b.monthlyCost);

if (opts.json) {
  console.log(JSON.stringify({ lastUpdated: dataset.lastUpdated, input: opts, results }, null, 2));
  process.exit(0);
}

const fmt = (n) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

console.log(
  `\nApiBurnRate.com — LLM API Cost Estimate (Rates verified ${dataset.lastUpdated})\n` +
    `Workload: ${reqs.toLocaleString('en-US')} req/mo | ${inTok} in / ${outTok} out | ${Math.round(cacheFrac * 100)}% cache | ${opts.batch ? 'Batch -50%' : 'Real-Time'}\n`
);

console.log(
  'Model'.padEnd(24) +
    'Provider'.padEnd(12) +
    'Monthly'.padStart(12) +
    'Annual'.padStart(14) +
    '$/1K Req'.padStart(12)
);
console.log('-'.repeat(74));

for (const row of results) {
  console.log(
    row.model.padEnd(24) +
      row.provider.padEnd(12) +
      fmt(row.monthlyCost).padStart(12) +
      fmt(row.annualCost).padStart(14) +
      `$${row.costPer1kRequests.toFixed(3)}`.padStart(12)
  );
}

console.log('\nInteractive visual calculator & live JSON API: https://apiburnrate.com/calculators/llm-api-cost/\n');
