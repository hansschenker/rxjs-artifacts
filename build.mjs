import { csv } from './tools/csv.mjs'
import { readFileSync, writeFileSync } from 'node:fs'

const read = path => readFileSync(path, 'utf8').replaceAll('\r\n', '\n')
const seen = new Set()
const inventory = []
const escape = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;')

function link(label, url) {
  const target = new URL(url)
  if (target.protocol !== 'https:') throw Error('Expected HTTPS for ' + label)
  return '<a href="' + escape(url) + '" target="_blank" rel="noopener noreferrer">' + escape(label) + '</a>'
}

// Only the inline formatting used in the inventory is supported.
function inline(text) {
  return escape(text).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
}

function renderRow(line, topic) {
  const cells = line.split('|').slice(1, -1).map(cell => cell.trim())
  const match = /^\[([^\]]+)\]\(([^)]+)\)<br>`([^`]+)`$/.exec(cells[0])
  if (cells.length !== 2 || !match || !cells[1]) throw Error('Malformed row ' + line)
  const [, name, url, repo] = match
  if (!url.startsWith('https://github.com/hansschenker/' + repo + '/blob/')) throw Error('Check source for ' + name)
  if (seen.has(url)) throw Error('Duplicate table ' + url)
  seen.add(url)
  const [note, extras, ...unexpected] = cells[1].split('<br>')
  if (unexpected.length || !note) throw Error('Check second column for ' + name)
  const companions = []
  const links = extras?.split(' · ').map(entry => {
    const parts = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(entry)
    if (!parts) throw Error('Invalid companion link ' + entry)
    companions.push({label:parts[1],url:parts[2]})
    return link(parts[1], parts[2])
  }).join(' ') ?? ''
  const web = companions.find(c => c.url.startsWith('https://netxpert.ch/'))
  const download = companions.find(c => c.url.includes('/raw/'))
  inventory.push({topic, title:name, repo, github:url, comparison:note.replaceAll('`','').replaceAll('**',''),
    interactive:web?.url ?? '', download:download?.url ?? '',
    related:JSON.stringify(companions.filter(c => c !== web && c !== download))})
  return '  <tr><th scope="row">' + link(name, url) + '<small>' + escape(repo) + '</small></th>' +
    '<td>' + inline(note) + '</td><td>' + links + '</td></tr>'
}

const groups = []
for (const section of read('README.md').split(/^## /m).slice(1)) {
  const [title, ...lines] = section.split('\n')
  const rows = lines.filter(line => line.startsWith('|') && !line.startsWith('| Table on GitHub |') && !/^\|[ :|-]+$/.test(line))
  if (!rows.length) continue
  groups.push(['<tbody>', '  <tr><th scope="rowgroup" colspan="3">' + escape(title) + '</th></tr>',
    ...rows.map(line => renderRow(line,title)), '</tbody>'].join('\n'))
}
if (!seen.size) throw Error('No inventory rows found')
const html = read('index.html')
const marker = /<!-- inventory:start -->[\s\S]*?<!-- inventory:end -->/
if (!marker.test(html)) throw Error('Missing inventory markers')
const updated = html.replace(marker, () => '<!-- inventory:start -->\n' + groups.join('\n') + '\n<!-- inventory:end -->')
if (process.argv.includes('--check')) {
  if (csv(inventory) !== read('data/tables.csv')) throw Error('Refresh data/tables.csv with node build.mjs')
  if (updated !== html) throw Error('Refresh index.html with node build.mjs')
} else {
  writeFileSync('index.html', updated)
  writeFileSync('data/tables.csv', csv(inventory))
}
console.log(seen.size + ' entries in ' + groups.length + ' sections')
