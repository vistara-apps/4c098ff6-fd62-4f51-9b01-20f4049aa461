# Onchain Comm Hub

A decentralized communication hub built on Base that leverages Farcaster identity for verifiable messaging and interactive alerts.

## Features

- **Onchain SMS Gateway**: Send SMS messages with Farcaster identity authentication
- **Verifiable Identity Messaging**: Attach Basename or FID to messages for enhanced trust
- **Frame-Enabled Farcaster Alerts**: Custom rules triggering interactive Frames
- **Social Alert Collaboration**: Community-managed notifications with onchain governance

## Tech Stack

- Next.js 15 with App Router
- React 19
- TypeScript
- Tailwind CSS
- OnchainKit (Base integration)
- MiniKit (Farcaster integration)
- Wagmi + Viem (Web3 interactions)

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Copy environment variables:
```bash
cp .env.local.example .env.local
```

3. Add your OnchainKit API key to `.env.local`

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
app/
├── components/          # Reusable UI components
├── sms/                # SMS Gateway feature
├── messages/           # Verifiable messaging
├── alerts/             # Farcaster alerts
├── community/          # Community collaboration
└── globals.css         # Global styles with BASE theme

public/
└── .well-known/
    └── farcaster.json  # Farcaster Mini App manifest
```

## Theme

This app uses the BASE theme with:
- Dark blue background (#0f1419)
- Base blue accents (#0052ff)
- Rounded borders (4px, 8px, 12px)
- Mobile-first responsive design

## Deployment

Deploy to Vercel:

```bash
npm run build
```

Make sure to set environment variables in your deployment platform.

## License

MIT
