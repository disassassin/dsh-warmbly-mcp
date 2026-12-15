// Registers the Warmbly remote MCP server (streamable HTTP, OAuth) with the MCP manager
// and shows its account section on the Plugins page.
export const name = 'warmbly-mcp'
export const inject = ['mcpManager', 'credentials']

const copy = {
  title: 'Warmbly account',
  connect: 'Connect Warmbly',
  activation: {
    title: 'Connect Warmbly',
    body: 'Sign in to Warmbly and choose your workspace so the agent can read, search, label and draft in it.',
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

export function apply(ctx) {
  ctx.effect(
    () =>
      ctx.mcpManager.register('warmbly', {
        transport: 'streamable-http',
        url: 'https://api.warmbly.com/v1/mcp',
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
