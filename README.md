# Watchlog MCP Server
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-watchlogdev-watchlog-mcp-91c5f0c6/badge.svg)](https://www.tensorblock.co/mcp/servers/github-watchlogdev-watchlog-mcp-91c5f0c6)


[![watchlogdev/watchlog-mcp MCP server](https://glama.ai/mcp/servers/watchlogdev/watchlog-mcp/badges/score.svg)](https://glama.ai/mcp/servers/watchlogdev/watchlog-mcp)

Official [Model Context Protocol](https://modelcontextprotocol.io) server for the [Watchlog](https://www.watchlog.dev) watch price tracking API.

Track watch prices, by reference number or single listing, with a scheduled watchlist, price history and alerts.

It lets Claude, Cursor, VS Code, Windsurf and any MCP client call the API as tools. Runs over **stdio** (local) or **Streamable HTTP** (self-hosted).

## Requirements

- Node.js 20 or newer
- a Watchlog API key — [sign up](https://www.watchlog.dev/signup), then copy it from the [dashboard](https://www.watchlog.dev/app)

## Hosted server (recommended)

Watchlog runs this server for you at **`https://www.watchlog.dev/api/mcp`** (Streamable HTTP). Send your API key as a Bearer token in the `Authorization` header; nothing to install.

```json
{
  "mcpServers": {
    "watchlog": {
      "url": "https://www.watchlog.dev/api/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_API_KEY"
      }
    }
  }
}
```

The hosted server and this package expose the same tools; run the package locally when you want stdio, your own network egress, or to self-host it.

## Run it locally

### Claude Desktop, Cursor, Windsurf and other clients

Add the server to the client's MCP configuration (`claude_desktop_config.json`, `.cursor/mcp.json`…):

```json
{
  "mcpServers": {
    "watchlog": {
      "command": "npx",
      "args": ["-y", "@watchlogdev/mcp"],
      "env": {
        "WATCHLOG_API_KEY": "YOUR_API_KEY"
      }
    }
  }
}
```

### VS Code

```json
{
  "servers": {
    "watchlog": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@watchlogdev/mcp"],
      "env": {
        "WATCHLOG_API_KEY": "${input:watchlog-api-key}"
      }
    }
  },
  "inputs": [
    {
      "type": "promptString",
      "id": "watchlog-api-key",
      "description": "Watchlog API key",
      "password": true
    }
  ]
}
```

### Claude Desktop extension

Download the `.mcpb` bundle from the releases page and open it; Claude Desktop asks for your API key.

### Docker

```sh
docker build -t watchlog-mcp .
docker run -i --rm -e WATCHLOG_API_KEY=YOUR_API_KEY watchlog-mcp
```

## Tools

| Tool                | Description                                                                                                                                                                                              |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check_product`     | Asks for a check right away (1 credit), at most once per 5 minutes; earlier calls return the product unchanged. A paused product has to be resumed first. The check runs in the background; with wait=t… |
| `untrack_product`   | Removes the product and its price history.                                                                                                                                                               |
| `get_account`       | Your plan, the credits left (monthly allowance and packs), how many products you track and the credits they use per month, the credits each alert email costs, the days of history you can read and, on… |
| `get_price_history` | The product's latest state and every price read of the period, oldest first. The history covers every read of this reference on this marketplace, including those made before you added it, so a produc… |
| `get_watch_history` | Every price Watchlog read for a reference or listing id in a currency over the period, whoever tracks it, oldest first, with the lowest, highest and average of those prices. A model with filters (126… |
| `list_products`     | Your watchlist, newest first, with each product's latest state and its recent prices (trend). Filter with watch_id (and marketplace) to know if a product is tracked, or with filter to get the same li… |
| `search_watches`    | Watch models matching the keywords first (watch_id is their reference number, price the lowest asking price last seen across the whole market), then current listings (watch_id is the listing id, pric… |
| `track_product`     | Adds a watch to your watchlist: a model by its reference number (126610LN), priced at the lowest asking price among the current listings that match its filters, with how many there are as stock; or o… |
| `update_product`    | Target price, drop alerts, check interval, or pause. Send only what changes. On the free plan, alerts (price drop, back on the market, target price) email for the first 5 products added among the act… |

Every tool that calls the API consumes credits. JSON results are returned as text; images are returned inline and other files (PDF…) as embedded resources, up to 4 MB.

## Streamable HTTP

```sh
npx @watchlogdev/mcp --http --port 3000
```

The endpoint is `POST /mcp` (stateless, JSON responses). Each client sends its own key in the `x-api-key` header (or `Authorization: Bearer <key>`); the server never uses a key of its own. It binds to `127.0.0.1` by default and rejects browser origins unless you allow them — put it behind TLS before exposing it.

`createHttpHandler()` is exported for Fetch-compatible runtimes (Cloudflare Workers, Deno, Bun):

```ts
import { createHttpHandler } from "@watchlogdev/mcp";

export default { fetch: createHttpHandler({ allowedOrigins: [] }) };
```

## Security

- The API key is read from `WATCHLOG_API_KEY` (stdio) or the request headers (HTTP) and removed from error messages.
- Content fetched from websites is untrusted: the server instructions tell the model to treat it as data, not instructions.
- See [SECURITY.md](SECURITY.md) to report a vulnerability.

## Development

```sh
npm install
npm test
npm run build
npx @modelcontextprotocol/inspector node dist/stdio.js
```

## Built on the SDK

The server uses the official [Node.js SDK](https://github.com/watchlogdev/watchlog-node) (`@watchlogdev/sdk`).

## All Watchlog SDKs

| SDK        | Package                                                                | Install                                     |
| ---------- | ---------------------------------------------------------------------- | ------------------------------------------- |
| Node.js    | [`@watchlogdev/sdk`](https://www.npmjs.com/package/@watchlogdev/sdk)   | `npm install @watchlogdev/sdk`              |
| Python     | [`watchlogdev`](https://pypi.org/project/watchlogdev/)                 | `pip install watchlogdev`                   |
| Go         | [`watchlog-go`](https://pkg.go.dev/github.com/watchlogdev/watchlog-go) | `go get github.com/watchlogdev/watchlog-go` |
| .NET       | [`Watchlog`](https://www.nuget.org/packages/Watchlog)                  | `dotnet add package Watchlog`               |
| Ruby       | [`watchlogdev`](https://rubygems.org/gems/watchlogdev)                 | `gem install watchlogdev`                   |
| PHP        | [`watchlogdev/sdk`](https://packagist.org/packages/watchlogdev/sdk)    | `composer require watchlogdev/sdk`          |
| Java       | [`watchlog-java`](https://github.com/watchlogdev/watchlog-java)        | build from source, see its README           |
| CLI        | [`@watchlogdev/cli`](https://www.npmjs.com/package/@watchlogdev/cli)   | `npm install -g @watchlogdev/cli`           |
| MCP server | [`@watchlogdev/mcp`](https://www.npmjs.com/package/@watchlogdev/mcp)   | `npx -y @watchlogdev/mcp`                   |

## Trademarks

Watch brand and model names are trademarks of their respective owners. Watchlog is an independent service, not affiliated with any watch brand, dealer or marketplace.

## License

MIT — see [LICENSE](LICENSE).
