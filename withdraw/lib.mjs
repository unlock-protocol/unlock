// ABOUTME: Pure helpers for the static withdraw tool: shard lookup and per-lock withdraw-variant resolution.
// ABOUTME: Withdraw ABIs vary across PublicLock versions, so the variant is detected from the lock's bytecode.

// Candidate withdraw variants, richest first. The tool picks the first whose selector is in the lock's bytecode.
// `recipient` true means the caller chooses where funds go; false means they go to the lock's beneficiary.
export const WITHDRAW_VARIANTS = [
  { selector: 'd9caed12', signature: 'withdraw(address,address,uint256)', recipient: true, token: true },
  { selector: 'f3fef3a3', signature: 'withdraw(address,uint256)', recipient: false, token: true },
  { selector: '2e1a7d4d', signature: 'withdraw(uint256)', recipient: false, token: false },
  { selector: '3ccfd60b', signature: 'withdraw()', recipient: false, token: false },
]

// Shard filename holding a controller address (keyed by the first byte, chars 2-3 of the 0x address).
export function shardFor(address) {
  const a = String(address).toLowerCase()
  if (!/^0x[0-9a-f]{40}$/.test(a)) throw new Error(`not an address: ${address}`)
  return `${a.slice(2, 4)}.json`
}

// Resolve which withdraw variant a lock supports from its deployed bytecode (hex, with or without 0x).
// Returns the variant, or null if the contract exposes no known withdraw.
export function resolveWithdraw(bytecode) {
  const code = String(bytecode || '').toLowerCase()
  for (const v of WITHDRAW_VARIANTS) if (code.includes(v.selector)) return v
  return null
}
