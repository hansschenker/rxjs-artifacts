import { csv } from './csv.mjs'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { join, matchesGlob } from 'node:path'

const file = name => new URL('../data/' + name, import.meta.url)
const read = name => readFileSync(file(name), 'utf8').replaceAll('\r\n', '\n')
const catalog = JSON.parse(read('inventory.json'))
const { owner, revisions, datasets } = catalog
const args = process.argv.slice(2)
const groupById = new Map(datasets.map(row => [row.id, row]))
assert.equal(groupById.size, datasets.length, 'Duplicate dataset ID')
const raw = (repo, path) => `https://raw.githubusercontent.com/${owner}/${repo}/${revisions[repo]}/${path}`
const github = (repo, path) => `https://github.com/${owner}/${repo}/blob/${revisions[repo]}/${path}`

function readCSV(name) {
  const [header, ...lines] = read(name).trimEnd().split('\n')
  const keys = header.split(',')
  const rows = lines.map(line => {
    const fields = [...(',' + line).matchAll(/,(?:"((?:[^"]|"")*)"|([^,]*))/g)]
    assert.equal(fields.length, keys.length, line)
    return Object.fromEntries(fields.map((m,i) => [keys[i], m[1]?.replaceAll('""','"') ?? m[2]]))
  })
  assert.equal(csv(rows), read(name), 'CSV round trip failed for ' + name)
  return rows
}
function tsv(text) {
  const [head, ...lines] = text.replace(/\r?\n$/, "").split(/\r?\n/)
  const keys = head.split('\t')
  return lines.map(line => {
    const fields = line.split('\t')
    assert.equal(fields.length, keys.length, line)
    return Object.fromEntries(keys.map((k,i) => [k, fields[i]]))
  })
}
function index(rows, key) {
  const out = new Map()
  for (const row of rows) {
    const id = key(row)
    assert(id && !out.has(id), 'Missing or duplicate key ' + id)
    out.set(id, row)
  }
  return out
}

// Read the committed revision, even when a sibling checkout has pending changes.
function materialize(directory) {
  const git = (repo, ...parameters) => execFileSync('git', ['-C', join(directory,repo), ...parameters],
    { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 })
  const source = (repo, path) => git(repo, 'show', revisions[repo] + ':' + path)
  const lists = new Map()
  for (const [repo, sha] of Object.entries(revisions)) {
    assert.match(sha, /^[a-f0-9]{40}$/)
    const entries = git(repo, 'ls-tree','-r',sha).trimEnd().split('\n')
    lists.set(repo, new Map(entries.map(line => {
      const [metadata,path] = line.split('\t')
      return [path, metadata.split(' ')[2]]
    })))
  }
  const data = new Map()
  const files = []
  const manifests = new Map()
  const sourceGroups = [...datasets].sort((a,b) => Number(a.id === 'traces') - Number(b.id === 'traces'))
  for (const d of sourceGroups) {
    const paths = [...lists.get(d.repo).keys()].filter(p => matchesGlob(p,d.path) && !d.exclude?.includes(p))
    assert(paths.length, 'No files for ' + d.id)
    const group = []
    d.format = d.path.split('.').at(-1)
    d.files = paths.length
    d.records = 0
    d.url = paths.length === 1 ? raw(d.repo,paths[0])
      : `https://github.com/${owner}/${d.repo}/tree/${revisions[d.repo]}/${d.path.split('/')[0]}`
    for (const path of paths) {
      const text = source(d.repo,path)
      const doc = d.format === 'tsv' ? tsv(text) : JSON.parse(text)
      const rows = d.collection === '@document' ? [doc] : d.collection === '$' ? doc : doc[d.collection]
      assert(rows && typeof rows === 'object', path)
      const count = Object.keys(rows).length
      assert(count > 0, path)
      if (d.key === '@key') assert(!Array.isArray(rows), path)
      else {
        assert(Array.isArray(rows), path)
        if (d.key && d.key !== '@position') {
          const fields = d.key.split('+')
          index(rows, row => fields.every(k => row[k]) && fields.map(k => row[k]).join('|'))
        }
      }
      let subject = ''
      if (d.id === 'manifests') {
        subject = doc.metadata.operator
        manifests.set(path.replace('.manifest.json','.trace.json'),subject)
      }
      if (d.id === 'traces') {
        subject = manifests.get(path)
        assert(subject, path)
      }
      if (d.id === 'specs') subject = doc.id + ' ' + doc.title
      if (d.id === 'contracts') subject = doc.id
      if (d.id === 'card-specs') subject = doc.operator
      group.push(doc)
      d.records += count
      files.push({dataset:d.id, repo:d.repo, path, format:d.format, subject, records:String(count),
        collection:d.collection, key:d.key, revision:revisions[d.repo], blob:lists.get(d.repo).get(path), github:github(d.repo,path), raw:raw(d.repo,path)})
    }
    data.set(d.id, group)
  }
  for (const input of catalog.operatorTableSources) input.url = github(input.repo,input.path)
  const one = id => data.get(id)[0]
  const names = catalog.operatorTableSources.map(s => source(s.repo,s.path))
  const operators = mapOperators(one, data.get('specs'), ...names)
  const api = new Set(one('api').entries.map(r => r.id))
  const units = one('rkus')
  const pin = one('rku-source')
  assert.equal(pin.blob, git('rxjs-rag','rev-parse',revisions['rxjs-rag'] + ':knowledge/rkus.json').trim())
  assert.equal(pin.recordCount, units.length)
  assert.deepEqual(new Set(Object.keys(one('behavior-facets'))),new Set(units.map(r => r.id)))
  for (const r of units) {
    assert.equal(r.dimensionRegistryVersion, one('dimensions').schemaVersion)
    for (const id of [...r.semanticIdentity.apiIds, ...(r.evidence.apiAliases ?? []).flatMap(a => a.apiIds)]) assert(api.has(id),id)
  }
  const terms = new Set(one('terms').map(t => t.id))
  for (const s of one('statements')) assert(terms.has(s.termId) && one('glossary-sources')[s.repo],s.text)
  for (const item of one('bdd').operators) {
    const mapping = one('scenarios').operators[item.operator]
    assert.deepEqual(new Set(Object.values(mapping).flat()),new Set(item.rules.map((_,i) => i+1)),item.operator)
  }
  assert.equal(manifests.size, groupById.get('traces').files)
  // File listings follow catalog order regardless of the validation order.
  const order = new Map(datasets.map((d,i) => [d.id,i]))
  files.sort((a,b) => order.get(a.dataset) - order.get(b.dataset))
  return {files, operators}
}

function mapOperators(one, families, composable, practical) {
  const names = text => [...text.matchAll(/^\| \[`([^`]+)`\]\([^)]+\) \| `([^`]+)` \|(?: (.*?) \|)?$/gm)]
  const sections = composable.split(/^## (?:Value|Time)-based operators$/m)
  const teaching = index(['value','time'].flatMap((group,i) => names(sections[i+1]).map(m =>
    ({operator:m[1],teaching_name:m[2],hint:m[3],group}))), row => row.operator)
  const previous = index(names(practical),m => m[1])
  const matrix = index(one('matrix').records.filter(r => r.role === 'operator'),r => r.implementation)
  const profiles = index(one('strategies').operatorProfiles,r => r.name)
  const strategies = index(one('graph').nodes.filter(r => r.kind === 'Strategy'),r => r.atlasId)
  assert.deepEqual(new Set(strategies.keys()),new Set(one('strategies').buckets.map(r => r.id)))
  const units = index(one('rkus'),r => r.id)
  const design = index(one('redesign').bindings.filter(r => r.role === 'pipeable'),r => r.name)
  const spec = index(families.flatMap(f => f.entries.map(r => ({family:f.id,id:r.id}))),r => r.id)
  assert.deepEqual(new Set(spec.keys()), new Set(Object.keys(one('comparisons').results)))
  const bdd = new Set(one('bdd').operators.map(x => x.operator))
  const out = []
  for (const {operator:canonical,alias,strategy} of one('operator-names')) {
    const rku_id = 'operator.' + canonical
    const unit = units.get(rku_id)
    assert.equal(unit.semanticIdentity.strategyId, strategy)
    if (alias) assert(unit.evidence.apiAliases.some(a => a.name === alias && a.canonicalRkuId === rku_id))
    for (const operator of [canonical,alias].filter(Boolean)) {
      const r = matrix.get(operator)
      assert.equal(r.strategy, profiles.get(operator).primary)
      assert.equal(strategies.get(r.strategy).id, strategy)
      const details = spec.get('P:' + operator)
      const choices = one('intentions').filter(i => i.refs.includes(operator)).map(i => i.id)
      const entry = design.get(operator)
      assert(one('family-candidates').some(f => f.id === entry.family))
      assert(teaching.has(operator) && previous.has(operator),operator)
      out.push({...teaching.get(operator),practical_name:previous.get(operator)[2], canonical,
        imports:entry.entrypoints.join(' '),rku_id,strategy_id:strategy,atlas_id:r.strategy,matrix_id:r.id,
        redesign_family:entry.family,spec_family:details?.family ?? '',spec_id:details?.id ?? '',
        bdd_operator:bdd.has(operator) ? operator : '',intention_ids:choices.join(' ')})
    }
  }
  const keys = new Set(index(out,r => r.operator).keys())
  for (const m of [teaching,previous,matrix,profiles,design]) assert.deepEqual(keys,new Set(m.keys()))
  return out.sort((a,b) => a.operator < b.operator ? -1 : a.operator > b.operator ? 1 : 0)
}

function check(files, operators) {
  index(files, row => row.repo + '/' + row.path)
  const grouped = Map.groupBy(files, file => file.dataset)
  assert.deepEqual(new Set(grouped.keys()),new Set(groupById.keys()))
  for (const d of datasets) {
    const rows = grouped.get(d.id)
    assert.equal(rows.length, d.files, d.id)
    assert.equal(rows.reduce((sum, r) => sum + Number(r.records),0), d.records, d.id)
    for (const row of rows) {
      assert(row.repo === d.repo && matchesGlob(row.path,d.path) && !d.exclude?.includes(row.path),row.path)
      assert.match(row.blob,/^[0-9a-f]{40}$/)
      assert.equal(row.raw,raw(d.repo,row.path))
      assert.equal(row.github,github(d.repo,row.path))
      assert.equal(row.revision,revisions[d.repo])
      for (const name of ['format','collection','key']) assert.equal(row[name],d[name])
    }
    if (d.files === 1) assert.equal(d.url,rows[0].raw)
  }
  const byName = index(operators,r=>r.operator)
  assert.equal(operators.filter(r=>r.group === 'value').length,61)
  assert.equal(operators.filter(r=>r.group === 'time').length,53)
  for (const row of operators) {
    assert.equal(byName.get(row.canonical)?.rku_id,row.rku_id)
    assert.equal(row.rku_id,'operator.'+row.canonical)
    assert.equal(row.matrix_id,'operator:'+row.operator)
  }
  assert.equal(operators.length,114)
  assert.equal(new Set(operators.map(r=>r.rku_id)).size,groupById.get('operator-names').records)
  assert.equal(byName.get('flatMap').canonical,'mergeMap')
  const latest = byName.get('switchMap')
  assert.deepEqual([latest.teaching_name,latest.strategy_id,latest.atlas_id,latest.redesign_family,latest.spec_family],
    ['switchMapAll','CON.Latest','concurrency.switch','F17','F22'])
  console.log(datasets.length+' datasets, '+files.length+' source files, '+operators.length+' pipeable names')
}

if (args.includes('--sources')) {
  const directory = args[args.indexOf('--sources')+1]
  assert(directory, 'Supply the directory containing the source repositories')
  const {files,operators} = materialize(directory)
  check(files,operators)
  const outputs = {'inventory.json':JSON.stringify(catalog,null,2)+'\n','inventory.csv':csv(files),'operators.csv':csv(operators)}
  for (const [name,body] of Object.entries(outputs)) {
    if (args.includes('--check')) assert(read(name) === body, 'Stale ' + name)
    else writeFileSync(file(name),body)
  }
} else if (!args.length || args[0] === '--check') {
  check(readCSV('inventory.csv'),readCSV('operators.csv'))
  index(readCSV('tables.csv'),r=>r.github)
} else {
  const query = args.join(' ').trim()
  const words = query.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)
  const contains = fields => {
    const text = fields.join(' ').toLowerCase()
    return words.length > 0 && words.every(word => text.includes(word))
  }
  const operators = readCSV('operators.csv')
  const exact = operators.filter(r => r.operator === query)
  const matches = exact.length ? exact : operators.filter(r => [r.teaching_name,r.practical_name,r.strategy_id,r.atlas_id,r.rku_id,...r.intention_ids.split(' ')].includes(query))
  const found = new Set(matches.map(r=>r.operator))
  const tables = readCSV('tables.csv').filter(t => {
    const fields = [t.title,t.comparison,t.repo,t.topic]
    if (!matches.length) return contains(fields)
    const tokens = fields.join(' ').toLowerCase().split(/[^a-z0-9]+/)
    return matches.some(m => [m.operator,m.canonical,m.teaching_name].some(name => tokens.includes(name.toLowerCase())))
  })
  const sources = matches.length ? readCSV('inventory.csv').filter(r =>
    (['manifests','traces'].includes(r.dataset) && found.has(r.subject)) ||
    (r.dataset === 'specs' && matches.some(m => m.spec_family && r.subject.startsWith(m.spec_family+' ')))) : []
  const entries = matches.length
    ? ['intentions','rkus','behavior-facets','strategies','matrix','bdd','comparisons'].map(id => groupById.get(id))
    : datasets.filter(d => contains([d.id,d.useFor,d.repo,d.path]))
  console.log(JSON.stringify({matches, tables, datasets:entries, files:sources.map(({dataset,path,raw})=>({dataset,path,raw}))},null,2))
}
