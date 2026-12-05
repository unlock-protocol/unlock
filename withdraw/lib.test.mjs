// ABOUTME: Tests for the withdraw tool's pure helpers: shard lookup and version→withdraw-variant resolution.
// ABOUTME: Run with `node --test withdraw/lib.test.mjs`.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { shardFor, variantForVersion } from './lib.mjs'

test('shardFor keys on the first address byte, lower-cased', () => {
  assert.equal(shardFor('0xD4e591519425C0180f38b0064d362679C432196e'), 'd4.json')
  assert.equal(shardFor('0x0393152f881b127b64f3bb6110c337c7933565a7'), '03.json')
})

test('shardFor rejects non-addresses', () => {
  assert.throws(() => shardFor('nope'))
  assert.throws(() => shardFor('0x123'))
})

test('variantForVersion maps each PublicLock era to its confirmed withdraw signature', () => {
  // v12+ let the caller choose the recipient.
  assert.equal(variantForVersion(15).signature, 'withdraw(address,address,uint256)')
  assert.equal(variantForVersion(13).signature, 'withdraw(address,address,uint256)')
  assert.equal(variantForVersion(12).signature, 'withdraw(address,address,uint256)')
  // v5-v11 take (token, amount) and pay the beneficiary.
  assert.equal(variantForVersion(11).signature, 'withdraw(address,uint256)')
  assert.equal(variantForVersion(8).signature, 'withdraw(address,uint256)')
  assert.equal(variantForVersion(6).signature, 'withdraw(address,uint256)')
  assert.equal(variantForVersion(5).signature, 'withdraw(address,uint256)')
  // v4 and earlier take only an amount.
  assert.equal(variantForVersion(4).signature, 'withdraw(uint256)')
})

test('variantForVersion returns null for an unreadable version', () => {
  assert.equal(variantForVersion(0), null)
  assert.equal(variantForVersion(undefined), null)
})

test('variant capabilities are internally consistent', () => {
  assert.equal(variantForVersion(13).recipient, true)
  assert.equal(variantForVersion(8).recipient, false)
  assert.equal(variantForVersion(8).token, true)
  assert.equal(variantForVersion(4).token, false)
})
