import test from 'node:test'
import assert from 'node:assert/strict'
import { media } from '../abstracao_input/media.js'

test('as duas notas têm o mesmo peso', () => {
  assert.equal(media(8, 6), 7)
  assert.equal(media(6, 8), 7)
  assert.equal(media(7.5, 0), 3.75)
})
