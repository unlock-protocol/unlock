// ABOUTME: Pure helpers for the static withdraw tool: shard lookup and version→withdraw-variant resolution.
// ABOUTME: The withdraw ABI varies across PublicLock versions and is resolved from the lock's on-chain version.

// Withdraw variants by capability. `recipient` means the caller chooses where funds go; otherwise they go to
// the lock's beneficiary. `token` means the call takes a token address (so native or ERC-20 can be targeted).
export const V_RECIPIENT = { signature: 'withdraw(address,address,uint256)', recipient: true, token: true }
export const V_TOKEN = { signature: 'withdraw(address,uint256)', recipient: false, token: true }
export const V_AMOUNT = { signature: 'withdraw(uint256)', recipient: false, token: false }

// Shard filename holding a controller address (keyed by the first byte, chars 2-3 of the 0x address).
export function shardFor(address) {
  const a = String(address).toLowerCase()
  if (!/^0x[0-9a-f]{40}$/.test(a)) throw new Error(`not an address: ${address}`)
  return `${a.slice(2, 4)}.json`
}

// Map a PublicLock version to its withdraw variant. Confirmed from on-chain ABIs: v4 uses withdraw(uint256);
// v5-v11 use withdraw(address,uint256) (funds go to the beneficiary); v12+ use withdraw(address,address,uint256)
// (caller picks the recipient). Resolving by version is reliable; scanning bytecode for the selector is not
// (proxy locks don't contain it, and the literal can be absent even in standalone locks).
export function variantForVersion(version) {
  const v = Number(version)
  if (!(v > 0)) return null
  if (v >= 12) return V_RECIPIENT
  if (v >= 5) return V_TOKEN
  return V_AMOUNT
}
