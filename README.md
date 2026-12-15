# dsh-warmbly-mcp

DeepSeek Harness (DSH) bundle that connects [Warmbly](https://warmbly.com) over remote MCP (streamable HTTP) with OAuth sign-in. Tools appear as `mcp__warmbly__*`.

## Endpoint URL

By default the bundle connects to Warmbly Cloud (`https://api.warmbly.com/v1/mcp`). To use your own or a self-hosted instance, set `url` in the plugin config:

```yaml
- insert:
    - id: warmbly-mcp
      name: '@local/warmbly-mcp'
      inject: [credentials]
      config:
        url: https://warmbly.example.com/v1/mcp
```

The URL must be `https` (plain `http` is only accepted for localhost).

## Install

Install this repository as a bundle from DSH Market or through Plugin Manager, then press **Connect Warmbly** on the Plugins page and sign in.
