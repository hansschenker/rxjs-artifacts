import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { test } from 'node:test'

const lookup = query => JSON.parse(execFileSync(process.execPath, ['tools/inventory.mjs',query], {encoding:'utf8'}))

test('the teaching name leads to a rule, trace and the correct local spec family', () => {
  const { matches, files } = lookup('switchMapAll')
  assert.deepEqual(matches.map(x => [x.operator, x.redesign_family, x.spec_family]), [['switchMap','F17','F22']])
  assert.deepEqual(files.map(x => x.path).sort(), [
    'generated/switchMap.manifest.json', 'generated/switchMap.trace.json', 'specs/F22.json'
  ])
})

test('look up a shared strategy and a narrower teaching intention', () => {
  const latest = lookup('CON.Latest')
  assert.deepEqual(latest.matches.map(x => x.operator), ['switchAll','switchMap','switchMapTo','switchScan'])
  assert.deepEqual(lookup('C04').matches.map(x => x.operator), ['switchAll','switchMap'])
})

test('aliases converge at their RKU while public spellings keep their own records', () => {
  const { matches } = lookup('operator.mergeMap')
  assert.deepEqual(matches.map(x => x.operator), ['flatMap','mergeMap'])
  assert.equal(new Set(matches.map(x => x.matrix_id)).size, 2)
  assert.equal(lookup('mergeWith').matches.length, 1)
  assert.equal(lookup('onErrorResumeNext').matches[0].imports, 'rxjs/operators')
  assert.equal(lookup('onErrorResumeNextWith').matches[0].imports, 'rxjs')
})

test('rediscover a table from a phrase and preserve empty results', () => {
  const hit = lookup('Family - Policy - Parameterization')
  assert.deepEqual(hit.tables.map(x => x.title), ['Family → Policy → Parameterization'])
  assert.deepEqual(lookup('unknown-item-98765'), { matches:[], tables:[], datasets:[], files:[] })
})
