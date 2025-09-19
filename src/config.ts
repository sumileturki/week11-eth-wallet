import { http, createConfig } from 'wagmi'
import { mainnet, base, sepolia } from 'wagmi/chains'   // ✅ add sepolia
import { injected, metaMask, safe } from 'wagmi/connectors'

export const config = createConfig({
  chains: [sepolia, mainnet, base],   // ✅ put sepolia first so it’s default
  connectors: [
    injected(),
    metaMask(),
    safe(),
  ],
  transports: {
    [mainnet.id]: http(),
    [base.id]: http(),
    [sepolia.id]: http(),   // ✅ add transport for sepolia
  },
})
