import test from 'node:test'
import assert from 'node:assert/strict'
import { totalCents } from './cart.mjs'

test('empty basket', () => assert.equal(totalCents([]), 0))
test('one tea', () => assert.equal(totalCents([{ priceCents: 250, quantity: 1 }]), 250))
test('two teas and a cookie', () => {
  const basket = [{ priceCents: 250, quantity: 2 }, { priceCents: 125, quantity: 1 }]
  assert.equal(totalCents(basket), 625)
})
