import assert from 'node:assert/strict'

// CSV uses one physical line per record. Double quotes escape commas and quotation marks.
export function csv(rows) {
  const columns = Object.keys(rows[0])
  const field = value => {
    assert.equal(typeof value, 'string')
    assert(!/[\r\n]/.test(value))
    return /[",]/.test(value) ? '"' + value.replaceAll('"','""') + '"' : value
  }
  return [columns.join(','), ...rows.map(row => columns.map(key => field(row[key])).join(','))].join('\n') + '\n'
}
