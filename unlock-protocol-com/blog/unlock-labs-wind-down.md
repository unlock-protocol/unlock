---
title: Unlock Labs is winding down
subTitle: The protocol lives on-chain forever. Here's what's changing, and how to withdraw any funds held by your locks.
authorName: Julien Genestoux
publishDate: December 12, 2026
description: Unlock Labs, the company, is winding down. The Unlock Protocol contracts remain on-chain and permissionless, but the hosted services will be retired on January 15, 2027. Lock managers should withdraw any funds held by their locks using our static, self-serve tool.
---

After many years building Unlock, we have decided to wind down Unlock Labs, the company. We want to be direct and give the community as much time and clarity as possible, so this post explains exactly what is changing, what is not, and what you should do.

## The protocol is not going anywhere

Unlock Protocol is a set of smart contracts deployed across more than a dozen networks. Those contracts are permissionless and do not depend on Unlock Labs: **your locks keep working and your keys remain valid.** Nothing about winding down the company changes that.

The one exception is **Base**. A malicious governance proposal passed in the Unlock DAO on Base and became executable on December 1, 2026. Treat locks on Base as compromised: lock managers should withdraw the funds held by their locks on Base, and members should revoke the token approvals they granted to locks on Base, for example with [revoke.cash](https://revoke.cash/).

## What is being retired

Unlock Labs operated a number of **hosted, off-chain services** as a convenience on top of the protocol. Creating new locks from the dashboard is already disabled. On **January 15, 2027**, we will retire:

- the dashboard app used to create and manage locks, and its checkout,
- credit card payments, including card-based subscriptions,
- automatic renewals of recurring memberships, paid in crypto or by card,
- and the email notification service.

The subgraph used to index on-chain data and the RPC proxy will be wound down around the same time.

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

## If you sell memberships or tickets

- **Download your member list** from each lock's page in the dashboard ("Download member list") before January 15, 2027. Emails and other details collected at checkout are stored off-chain and will not be available after that date.
- **Tell your members** that automatic renewals and card subscriptions stop on January 15, 2027. Their keys stay valid until they expire.
- **Move your sales elsewhere** if you want to keep selling after that date: the contracts keep accepting on-chain purchases, but you will need your own checkout.

## Thank you

Unlock has only ever been possible because of the people who built on it, deployed locks, wrote integrations, and pushed the idea that memberships belong to their owners. Thank you. The protocol you helped build will keep running long after the company is gone.

If you have questions, reach us at [hello@unlock-protocol.com](mailto:hello@unlock-protocol.com) before the hosted services are retired.
