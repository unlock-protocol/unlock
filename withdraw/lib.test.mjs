// ABOUTME: Tests for the withdraw tool's pure helpers: shard lookup and withdraw-variant resolution.
// ABOUTME: Run with `node --test withdraw/lib.test.mjs`.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { shardFor, resolveWithdraw, WITHDRAW_VARIANTS } from './lib.mjs'

test('shardFor keys on the first address byte, lower-cased', () => {
  assert.equal(shardFor('0xD4e591519425C0180f38b0064d362679C432196e'), 'd4.json')
  assert.equal(shardFor('0x0393152f881b127b64f3bb6110c337c7933565a7'), '03.json')
})

test('shardFor rejects non-addresses', () => {
  assert.throws(() => shardFor('nope'))
  assert.throws(() => shardFor('0x123'))
})

test('resolveWithdraw prefers the richest variant the bytecode exposes', () => {
  // A v15-style lock exposes withdraw(address,address,uint256).
  const v15 = resolveWithdraw('0x6080...d9caed12...f3fef3a3...')
  assert.equal(v15.signature, 'withdraw(address,address,uint256)')
  assert.equal(v15.recipient, true)
})

test('resolveWithdraw falls back to older signatures', () => {
  // v9-v11: withdraw(address,uint256), no recipient choice.
  const v9 = resolveWithdraw('0x...f3fef3a3...')
  assert.equal(v9.signature, 'withdraw(address,uint256)')
  assert.equal(v9.recipient, false)
  // v4: withdraw(uint256) only.
  const v4 = resolveWithdraw('0x...2e1a7d4d...')
  assert.equal(v4.signature, 'withdraw(uint256)')
  assert.equal(v4.token, false)
})

test('resolveWithdraw returns null when no known withdraw is present', () => {
  assert.equal(resolveWithdraw('0xdeadbeef'), null)
})

test('every variant selector is 8 hex chars', () => {
  for (const v of WITHDRAW_VARIANTS) assert.match(v.selector, /^[0-9a-f]{8}$/)
})
