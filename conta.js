let atual = '0', anterior, sinal, novo = false, resumo = ''
function tecla(t) {
  if (t === 'C' || atual === 'erro') {
    atual = '0'
    anterior = sinal = undefined
    novo = false
    resumo = ''
    if (t === 'C') return atual
  }
  if (/^[0-9.]$/.test(t)) {
    if (novo) atual = '0'
    novo = false
    if (!sinal) resumo = ''
    if (t === '.' && !atual.includes('.')) atual += '.'
    if (t !== '.' && atual.length < 15) atual = atual === '0' ? t : atual + t
  } else if (t === '⌫' && !novo) {
    atual = atual.slice(0,-1) || '0'
    if (atual === '-') atual = '0'
  } else if (t === '%' || t === '±') {
    atual = String(Number(atual) / (t === '%' ? 100 : -1))
    novo = false
    if (!sinal) resumo = ''
  } else if (['+','-','*','/','='].includes(t)) {
    if (sinal && !novo) {
      const a = anterior, b = Number(atual)
      resumo = a + ' ' + sinal + ' ' + b + ' ='
      const r = {'+':a+b,'-':a-b,'*':a*b,'/':a/b}[sinal]
      atual = Number.isFinite(r) ? String(Number(r.toPrecision(13))) : 'erro'
      sinal = undefined
      novo = true
      if (atual === 'erro') return atual
    }
    if (t !== '=') {
      anterior = Number(atual)
      sinal = t
      resumo = atual + ' ' + sinal
      novo = true
    }
  }
  return atual
}
if (typeof document === 'undefined') module.exports = tecla
else {
  const teclas = ['C','⌫','%','/','7','8','9','*','4','5','6','-','1','2','3','+','±','0','.','=']
  function usar(t) {
    document.querySelector('output').value = tecla(t).replace('.',',')
    document.querySelector('small').textContent = resumo.replaceAll('.',',')
  }
  for (const t of teclas) {
    const botao = document.createElement('button')
    botao.textContent = {'*':'×','/':'÷','.':','}[t] || t
    botao.onclick = () => usar(t)
    document.querySelector('section').append(botao)
  }
  document.onkeydown = e => {
    if (e.ctrlKey || e.altKey || e.metaKey) return
    const t = {Enter:'=',Escape:'C',Backspace:'⌫',',':'.'}[e.key] || e.key
    if (teclas.includes(t)) { e.preventDefault(); usar(t) }
  }
}
