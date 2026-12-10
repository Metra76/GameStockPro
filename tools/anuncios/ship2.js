// En la página ReviseItem de eBay: envío nacional gratis, añade tarifa Europa (mismo servicio que el internacional 1)
// y opcionalmente cambia el precio. Uso: await shp(nuevoPrecio|null, precioEuropa)
window.shp = async (newPrice, eu) => {
  const sl = ms => new Promise(r => setTimeout(r, ms));
  for (let i = 0; i < 30 && !document.querySelector('input[name=price]'); i++) await sl(500);
  await sl(1500);
  const set = (n, v) => { const e = document.querySelector('input[name=' + n + ']'); if (!e) return false; e.focus(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); e.blur(); return true; };
  const vis = e => e && e.offsetParent;
  const dialog = re => [...document.querySelectorAll('[role=dialog],div')].filter(d => vis(d) && re.test(d.innerText || '') && d.querySelector('input')).sort((a, b) => a.innerText.length - b.innerText.length)[0];
  const log = [];
  if (newPrice) { set('price', newPrice); log.push('precio ' + newPrice); }
  const intl1 = document.querySelector('input[name=intlShippingPrice1]');
  const intl1v = parseFloat((intl1?.value || '0').replace(',', '.'));
  if (!document.querySelector('input[name=intlShippingPrice2]') && intl1 && intl1v > eu) {
    const card1 = intl1.closest('.shipping-card');
    const svcName = card1.querySelector('.shipping-card__name').innerText.trim();
    const add = [...card1.parentElement.parentElement.querySelectorAll('button')].find(b => /Añadir servicios/.test(b.innerText));
    add.click();
    let dlg; for (let i = 0; i < 20 && !dlg; i++) { await sl(500); dlg = dialog(/Añadir servicios/); }
    if (!dlg) return 'NOADDDLG';
    const txt = c => { let p = c; for (let i = 0; i < 5 && p; i++) { p = p.parentElement; if (p && (p.innerText || '').trim().length > 10) return p.innerText; } return ''; };
    const cb = [...dlg.querySelectorAll('input[type=checkbox]')].map(c => [c, txt(c)]).filter(([c, t]) => t.includes(svcName)).sort((a, b) => a[1].length - b[1].length)[0]?.[0];
    if (!cb) return 'NOSVC ' + svcName;
    if (!cb.checked) cb.click(); await sl(500);
    [...dlg.querySelectorAll('button')].find(b => /^Guardar$/.test(b.innerText.trim())).click();
    await sl(2500);
    const c2 = document.querySelector('input[name=intlShippingPrice2]')?.closest('.shipping-card');
    if (!c2) return 'NOCARD2';
    [...c2.querySelectorAll('button')].find(b => /Realiza envíos a/.test(b.innerText)).click();
    let d2; for (let i = 0; i < 20 && !d2; i++) { await sl(500); d2 = dialog(/Destinos/); }
    if (!d2) return 'NODESTDLG';
    const txt2 = c => { let p = c; for (let i = 0; i < 5 && p; i++) { p = p.parentElement; if (p && (p.innerText || '').trim().length > 3) return p.innerText.trim(); } return ''; };
    const rad = [...d2.querySelectorAll('input[type=radio]')].find(r => /^Destino$/.test(txt2(r)));
    rad?.click(); await sl(1000);
    const eu1 = [...d2.querySelectorAll('input[type=checkbox]')].find(c => /^Europa \(incluido el Reino Unido\)$/.test(txt2(c)));
    if (!eu1) return 'NOEUROPA';
    if (!eu1.checked) eu1.click(); await sl(500);
    [...d2.querySelectorAll('button')].find(b => /^Listo$/.test(b.innerText.trim())).click();
    await sl(1500);
    set('intlShippingPrice2', String(eu).replace('.', ',') + ',00');
    log.push('europa ' + eu);
  } else log.push('sin europa (intl1=' + intl1v + ', ya2=' + !!document.querySelector('input[name=intlShippingPrice2]') + ')');
  const fs = document.querySelector('input[name=freeShipping]');
  if (fs && !fs.checked) { fs.click(); await sl(800); }
  log.push('gratis ES ' + document.querySelector('input[name=freeShipping]')?.checked);
  await sl(800);
  window.scrollTo(0, document.body.scrollHeight); await sl(800);
  [...document.querySelectorAll('button')].filter(b => b.offsetParent && b.getAttribute('aria-label') === 'Modificar').pop().click();
  await sl(8000);
  const t = document.body.innerText;
  return (/El anuncio se ha modificado/.test(t) ? 'OK' : 'FAIL ' + (t.match(/[^\n]*(error|Error|obligatori|revisa)[^\n]{0,150}/)?.[0] || '')) + ' | ' + log.join(' · ');
};
