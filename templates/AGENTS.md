# BlockVectra Agent Rules (AGENTS.md)

Use these conventions whenever writing code that calls BlockVectra RPC or Data APIs:

- **Base URLs**:
  - Chain catalog (public, unbilled): `GET https://api.blockvectra.com/v1/chains`
  - JSON-RPC 2.0: `POST https://api.blockvectra.com/v1/{chain}` (`x-api-key` header, no trailing slash)
  - Indexed Data API: `GET https://api.blockvectra.com/v1/data/{chain}/...` (`x-api-key` header)
  - Hosted MCP server: `https://docs.blockvectra.com/mcp` (docs-only: `https://docs.blockvectra.com/mcp/docs`)
- **Address History**: Use `GET /v1/data/{chain}/addresses/{address}/transfers?standard=erc20&clamp=true`. `standard` (`erc20` or `erc721`) is required; handle `422 no_coverage` when a requested block range falls outside the dataset's indexed floor.
- **Error Handling**: Respect `429` backoff, `-32011` (`state_window` exceeded), and `402` (insufficient balance).
- **API Key Onboarding**: `https://blockvectra.com/en/get-api-key/?ref=gh-agent-quickstart`.
