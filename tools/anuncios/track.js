// Cambia un servicio de envío del anuncio abierto (página ReviseItem de eBay) por otro con seguimiento,
// conservando los precios. Uso: await trk('intl'|'dom', /texto actual/, /texto nuevo/)
window.trk = async (kind, fromRe, toRe) => {
  const sl = ms => new Promise(r => setTimeout(r, ms));
  for (let i = 0; i < 30 && !document.querySelector('input[name=price]'); i++) await sl(500);
  await sl(1500);
  const pn = kind === 'intl' ? ['intlShippingPrice1', 'intlShippingExtraPrice1'] : ['domesticShippingPrice1', 'domesticShippingExtraPrice1'];
  const val = n => document.querySelector('input[name=' + n + ']')?.value || '';
  const before = pn.map(val);
  const card = [...document.querySelectorAll('.shipping-card')].find(c => fromRe.test(c.querySelector('.shipping-card__name')?.innerText || ''));
  if (!card) return 'NOCARD ' + [...document.querySelectorAll('.shipping-card__name')].map(e => e.innerText).join(';');
  const menuBtn = [...card.querySelectorAll('button')].pop();
  menuBtn.click(); await sl(700);
  const cambiar = [...document.querySelectorAll('[role=menuitem],button,li,a')].find(e => e.offsetParent && /^Cambiar servicio$/.test(e.innerText.trim()));
  if (!cambiar) return 'NOMENU';
  cambiar.click(); await sl(2000);
  const dlg = [...document.querySelectorAll('[role=dialog]')].find(d => d.offsetParent && /Cambiar servicio/.test(d.innerText));
  if (!dlg) return 'NODLG';
  const radios = [...dlg.querySelectorAll('input[type=radio]')];
  const target = radios.find(r => toRe.test((r.closest('label,li,div')?.innerText || '') + (r.getAttribute('aria-label') || '')));
  if (!target) return 'NOTARGET';
  target.click(); await sl(800);
  const listo = () => [...dlg.querySelectorAll('button')].find(b => /^Listo$/.test(b.innerText.trim()));
  for (let i = 0; i < 3 && document.body.contains(dlg) && dlg.offsetParent; i++) { listo()?.click(); await sl(1200); }
  const set = (n, v) => { const e = document.querySelector('input[name=' + n + ']'); if (!e) return; e.focus(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); e.blur(); };
  pn.forEach((n, i) => before[i] && set(n, before[i]));
  await sl(1000);
  const after = pn.map(val);
  const svc = [...document.querySelectorAll('.shipping-card__name')].map(e => e.innerText).join(' ; ');
  if (!toRe.test(svc)) return 'NOTCHANGED ' + svc;
  window.scrollTo(0, document.body.scrollHeight); await sl(800);
  [...document.querySelectorAll('button')].filter(b => b.offsetParent && b.getAttribute('aria-label') === 'Modificar').pop().click();
  await sl(7000);
  const t = document.body.innerText;
  const ok = /El anuncio se ha modificado/.test(t);
  return (ok ? 'OK' : 'FAIL ' + (t.match(/[^\n]*(error|Error|obligatori|revisa)[^\n]{0,150}/)?.[0] || '')) + ' | ' + before.join('/') + ' -> ' + after.join('/') + ' | ' + svc;
};
