const test = require('node:test')
const assert = require('node:assert/strict')
const { execFileSync } = require('node:child_process')
const path = require('node:path')

function run (file, ...args) {
  return execFileSync(process.execPath, [path.resolve(__dirname, '..', file), ...args], {
    encoding: 'utf8'
  }).trim().split(/\r?\n/)
}

test('módulo interno soma os três pares do exemplo', () => {
  assert.deepEqual(run('modulos/modulo_interno/index.js'), ['5', '16', '245'])
})

test('a CLI interpreta argumentos nomeados como números, em qualquer ordem', () => {
  assert.deepEqual(run('modulos/pratica_com_args/index.js', '--b=4', '--a=12'), ['16'])
  assert.deepEqual(run('modulos/pratica_com_args/index.js', '--a=-7', '--b=2'), ['-5'])
})
