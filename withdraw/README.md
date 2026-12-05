<!-- ABOUTME: The static, backend-free tool lock managers use to withdraw funds as Unlock Labs winds down. -->
<!-- ABOUTME: Served via GitHub Pages; reads and signs through the viewer's own wallet, no Unlock server. -->

# Withdraw your Unlock locks

Unlock Labs is winding down. The protocol contracts stay on-chain forever, but the hosted dashboard, subgraph and
RPC will be retired. This page is the durable, self-service way for a lock manager to get their funds out without
any Unlock server.

**Live page:** https://unlock-protocol.github.io/unlock/withdraw/ _(enable GitHub Pages for this repo to activate)._

## How it works

- Fully static: one HTML page plus a sharded copy of the lock index. No backend, no API.
- Everything runs in your browser and your wallet. Balances are read through your wallet's RPC; withdrawals are
  plain transactions **you** sign. Nothing here can move funds without your signature.
- Connect the wallet that manages your locks and it finds them from the index; or paste any lock address.
- The correct `withdraw` function is detected from each lock's own bytecode, because it differs by version
  (`withdraw(uint256)` on the oldest locks, `withdraw(address,uint256)` on v9–v11, `withdraw(address,address,uint256)`
  on v12+). Older locks send to the lock's **beneficiary**; newer ones let you send to yourself. The page shows
  the destination before you sign.

## Contents

- `index.html` — the app.
- `lib.mjs` — pure helpers (shard lookup, withdraw-variant resolution); `lib.test.mjs` covers them (`node --test withdraw/lib.test.mjs`).
- `data/shards/` — the lock index, sharded by the first byte of each controller address (role managers plus
  on-chain owner/beneficiary). `manifest.json` documents the schema. Discovery only — control is verified on-chain
  before any withdrawal.

The index is a snapshot and is also archived to IPFS/Arweave; it is re-derivable from chain (factory `NewLock`
events) if it ever needs rebuilding.
