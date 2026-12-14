const tecla = require('./conta')
const assert = require('node:assert/strict')
for (const [entrada, esperado] of Object.entries({'2+3=':'5','0.1+0.2=':'0.3','3/0=':'erro','25%':'0.25','8-3*2=':'10','9⌫4±':'-4'}))
  assert.equal([...'C'+entrada].map(tecla).at(-1), esperado)
