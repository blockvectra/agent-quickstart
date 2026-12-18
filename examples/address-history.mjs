#!/usr/bin/env node
/**
 * Zero-dependency Address History (ERC-20 / ERC-721 Transfers) example using
 * BlockVectra's indexed Data API.
 *
 * Usage:
 *   export BLOCKVECTRA_API_KEY="bv_live_..."
 *   node examples/address-history.mjs [chain] [address] [standard]
 *
 * Example:
 *   node examples/address-history.mjs bsc_mainnet 0x8894E0a0c962CB723c1976a4421c95949bE2D4E3 erc20
 */

const API_BASE = "https://api.blockvectra.com/v1/data";

const apiKey = process.env.BLOCKVECTRA_API_KEY?.trim();
if (!apiKey) {
  console.error(
    "Missing BLOCKVECTRA_API_KEY. Get a free $3 (30M CU) key at https://blockvectra.com/en/get-api-key/?ref=gh-agent-quickstart",
  );
  process.exit(1);
}

const chain = process.argv[2] || "bsc_mainnet";
const address = process.argv[3] || "0x8894E0a0c962CB723c1976a4421c95949bE2D4E3";
const standard = process.argv[4] || "erc20"; // required: "erc20" or "erc721"

if (standard !== "erc20" && standard !== "erc721") {
  console.error('Invalid standard: must be "erc20" or "erc721".');
  process.exit(1);
}

const params = new URLSearchParams({
  standard,
  direction: "all",
  limit: "10",
  clamp: "true",
});

const url = `${API_BASE}/${encodeURIComponent(chain)}/addresses/${encodeURIComponent(address)}/transfers?${params.toString()}`;

const res = await fetch(url, {
  headers: {
    "x-api-key": apiKey,
    accept: "application/json",
  },
  signal: AbortSignal.timeout(15_000),
});

const body = await res.json().catch(() => null);

if (res.status === 422 && body?.error?.code === "no_coverage") {
  console.error(
    JSON.stringify(
      {
        status: 422,
        code: "no_coverage",
        message: "Requested block range is outside the indexed coverage floor for this dataset.",
        hint: "Check GET /{chain}/status/freshness to inspect per-dataset coverage bounds, or omit from_block with clamp=true.",
      },
      null,
      2,
    ),
  );
  process.exit(2);
}

if (!res.ok) {
  console.error(`Request failed: HTTP ${res.status}`, body?.error?.code || "");
  process.exit(1);
}

console.log(
  JSON.stringify(
    {
      chain,
      address,
      standard,
      head_block: body?.head_block ?? null,
      count: Array.isArray(body?.items) ? body.items.length : 0,
      next_cursor: body?.next_cursor ?? null,
      sample: Array.isArray(body?.items) ? body.items.slice(0, 3) : [],
    },
    null,
    2,
  ),
);
