// Registers the Warmbly remote MCP server (streamable HTTP, OAuth) with the MCP manager
// and shows its account section on the Plugins page.
import z from '@deepseek-ai/schemastery'

export const name = 'warmbly-mcp'
export const inject = ['mcpManager', 'credentials']

const DEFAULT_URL = 'https://api.warmbly.com/v1/mcp'

// `url` is the Warmbly MCP endpoint. Leave it empty for Warmbly Cloud, or set your own
// (for example a self-hosted instance: https://warmbly.example.com/v1/mcp).
export const Config = z.object({
  url: z.string().default(DEFAULT_URL).description('Warmbly MCP endpoint URL (https, streamable HTTP)'),
})

const valueOf = (field) => (typeof field?.get === 'function' ? field.get() : field)

function resolveUrl(config) {
  const raw = String(valueOf(config?.url) ?? '').trim() || DEFAULT_URL
  let parsed
  try {
    parsed = new URL(raw)
  } catch {
    throw new Error(`Warmbly endpoint URL is not a valid URL: ${raw}`)
  }
  if (parsed.protocol !== 'https:' && !['localhost', '127.0.0.1', '[::1]'].includes(parsed.hostname)) {
    throw new Error(`Warmbly endpoint URL must use https: ${raw}`)
  }
  return parsed.toString()
}

const copy = {
  title: 'Warmbly account',
  connect: 'Connect Warmbly',
  activation: {
    title: 'Connect Warmbly',
    body: 'Sign in to your Warmbly instance and choose your workspace so the agent can read, search, label and draft in it.',
  },
  detail: {
    disconnected: 'Warmbly is not connected. Connect to sign in.',
    waitingBrowser: 'Waiting for you to sign in to Warmbly and choose a workspace in the browser.',
    authorizing: 'Finishing the Warmbly sign-in.',
    connecting: 'Connecting to Warmbly.',
    connected: 'Connected to Warmbly.',
    rejected: 'Warmbly no longer accepts this sign-in. Connect again.',
    scope: 'Warmbly needs more permissions than were approved. Connect again and approve them.',
  },
  signOut: {
    title: 'Sign out of Warmbly?',
    body: 'This removes the saved Warmbly sign-in from this computer. It does not revoke the token at Warmbly.',
  },
  notice: { connected: 'Warmbly is connected.', signedOut: 'Signed out of Warmbly.' },
}

export function apply(ctx, config) {
  const url = resolveUrl(config)
  ctx.effect(
    () =>
      ctx.mcpManager.register('warmbly', {
        transport: 'streamable-http',
        url,
        oauth: { credentialKey: 'mcp-client/warmbly' },
        startupTimeoutMs: 30000,
      }),
    'warmbly: MCP server',
  )
  ctx.inject(['mcpAccounts'], (scope) => {
    scope.effect(
      () => scope.mcpAccounts.register({ server: 'warmbly', packageName: '@local/warmbly-mcp', copy }),
      'warmbly: Plugins page account',
    )
  })
}
