# GameDApp Prototype - BSC Gaming Platform

A blockchain-powered gaming platform with tokenized economy on Binance Smart Chain.

## Features

- 🎮 **BEP20 Token Integration** - Custom game token (GTK) for in-game economy
- 💰 **Token Acquisition** - Earn tokens through gameplay and claim rewards
- 🛒 **In-Game Shop** - Purchase items and upgrades with tokens
- 🔗 **Wallet Integration** - Connect with MetaMask, Trust Wallet, and more
- ⚡ **Low Fees** - Fast and cheap transactions on BSC network
- 📱 **Responsive Design** - Works on mobile, tablet, and desktop

## Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS v3
- **Web3**: wagmi + viem + ethers.js v6
- **Wallet**: RainbowKit
- **Blockchain**: Binance Smart Chain (BSC)

## Getting Started

### Prerequisites

- Node.js 18+
- MetaMask or compatible Web3 wallet
- BSC Testnet BNB for gas fees

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

## Smart Contract Deployment

1. Install Hardhat or Truffle
2. Configure BSC Testnet in your deployment script
3. Deploy the `GameToken.sol` contract
4. Update `TOKEN_ADDRESS` in `src/hooks/useGameToken.js`

### BSC Testnet Configuration

- **Network Name**: BSC Testnet
- **RPC URL**: https://data-seed-prebsc-1-s1.binance.org:8545
- **Chain ID**: 97
- **Currency Symbol**: BNB
- **Block Explorer**: https://testnet.bscscan.com

## Demo Mode

The app currently runs in demo mode with simulated token operations. To use real blockchain:

1. Deploy the GameToken contract to BSC Testnet
2. Update TOKEN_ADDRESS in useGameToken.js
3. Uncomment the actual contract interaction code
4. Connect your wallet and test!

## Architecture

```
src/
├── components/          # React components
│   ├── Header.jsx      # App header with wallet connection
│   ├── Hero.jsx        # Landing page
│   ├── TokenStats.jsx  # Token statistics display
│   ├── ClaimRewards.jsx # Reward claiming interface
│   ├── GameShop.jsx    # In-game shop
│   └── CosmicBackground.jsx # Animated background
├── hooks/
│   └── useGameToken.js # Token interaction logic
├── App.jsx             # Main app component
└── main.jsx            # App entry point with Web3 providers

contracts/
└── GameToken.sol       # BEP20 token smart contract
```

## License

MIT