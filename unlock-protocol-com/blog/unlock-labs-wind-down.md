---
title: Unlock Labs is winding down
subTitle: The protocol lives on-chain forever. Here's what's changing, and how to withdraw any funds held by your locks.
authorName: Julien Genestoux
publishDate: December 8, 2026
description: Unlock Labs, the company, is winding down. The Unlock Protocol contracts remain on-chain and permissionless, but the hosted services will be retired. Lock managers should withdraw any funds held by their locks using our new static, self-serve tool.
image: /images/blog/unlock-labs-wind-down/wind-down.png
---

After many years building Unlock, we have decided to wind down Unlock Labs, the company. We want to be direct and give the community as much time and clarity as possible, so this post explains exactly what is changing, what is not, and what you should do.

## The protocol is not going anywhere

Unlock Protocol is a set of smart contracts deployed across more than a dozen networks. Those contracts are permissionless and immutable in the ways that matter: **your locks keep working, your keys remain valid, and no one — including us — can take them away.** Nothing about winding down the company changes that. The protocol does not depend on Unlock Labs to keep running.

## What is being retired

Unlock Labs operated a number of **hosted, off-chain services** as a convenience on top of the protocol. Over the coming weeks and months, these will be retired:

- the dashboard app used to create and manage locks,
- the subgraph used to index on-chain data,
- the RPC proxy,
- and the email notification service.

These are conveniences, not the protocol. Everything they did can be done directly against the contracts on-chain.

## Action needed: withdraw funds held by your locks

Some locks hold a balance — membership payments that were never withdrawn. **While the hosted dashboard is still the easiest way to withdraw, we have built a permanent, self-serve tool so you can always get your funds out, with or without our servers.**

👉 **[unlock-protocol.github.io/unlock](https://unlock-protocol.github.io/unlock/)**

It is fully static and runs entirely in your browser and your wallet:

- connect the wallet that manages (or is the beneficiary of) your locks,
- it reads your locks' balances directly on-chain, across every supported network,
- and you withdraw to your own wallet. We never touch your keys or your funds.

The tool and its data live in the [Unlock monorepo](https://github.com/unlock-protocol/unlock/tree/master/withdraw), so it can be rebuilt and re-hosted by anyone, forever.

If you manage locks, **please take a few minutes to withdraw any balances now**, while it is fresh and while we are still around to help if something looks off.

## Governance and the DAO

<!-- TODO(julien): confirm the governance wording — what happens to the DAO, the UP token, and the treasury. -->

## Thank you

Unlock has only ever been possible because of the people who built on it, deployed locks, wrote integrations, and pushed the idea that memberships belong to their owners. Thank you. The protocol you helped build will keep running long after the company is gone.

If you have questions, reach us at <!-- TODO(julien): contact address/channel --> before the hosted services are retired.
