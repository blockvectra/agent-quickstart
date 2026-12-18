# BlockVectra Project Rules (CLAUDE.md)

When this project interacts with EVM chains or indexed blockchain data via BlockVectra:

1. **Discover chains dynamically**: Query `GET https://api.blockvectra.com/v1/chains` to confirm the exact `{chain}` slug (e.g. `eth_mainnet`, `bsc_mainnet`, `base_mainnet`, `arb_mainnet`, `robinhood_mainnet`), `max_logs_block_range`, and WebSocket availability.
2. **Pass API keys via header**: Send `x-api-key: $BLOCKVECTRA_API_KEY` to `https://api.blockvectra.com/v1/{chain}` (no trailing slash). Never commit secrets or place keys in client-side bundles.
3. **Chunk `eth_getLogs` or use the Data API**: Respect `max_logs_block_range` for raw log queries. For wallet/address token transfer history, call `GET https://api.blockvectra.com/v1/data/{chain}/addresses/{address}/transfers` with required `standard=erc20|erc721`, `clamp=true`, and handle HTTP `422` (`no_coverage`).
4. **Live documentation via MCP**: Add `claude mcp add --transport http blockvectra https://docs.blockvectra.com/mcp` to query docs and chain specs directly.
5. **Get a free key**: `https://blockvectra.com/en/get-api-key/?ref=gh-agent-quickstart` (`$3` / 30M CU, no card required).
