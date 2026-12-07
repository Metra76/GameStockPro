import sys,json
OTRAS=[("Nike Kobe 6 Protro Grinch","EU 44"),("Nike SB Dunk Low Concepts Orange Lobster","EU 45"),("Nike LDWaffle sacai x Fragment Light Smoke Grey","EU 44"),
("Nike Dunk Low Off-White Lot 34","EU 44"),("Air Jordan 4 White Thunder","EU 45"),("Air Jordan 11 Gamma Blue 2025","EU 45"),
("Air Jordan 4 Frozen Moments (W)","EU 44"),("Nike SB Dunk Low Neckface","EU 45"),("Air Jordan 4 SE Black Canvas","EU 45"),
("Nike SB Dunk Low Run The Jewels","EU 45"),("Nike Dunk Low LeBron Fruity Pebbles","EU 45"),("Lote Yeezy Foam Runner + Slides","")]
def desc(modelo,sku,eu,us,uk,extra_es,extra_en,caja_es="",caja_en=""):
    otras="".join(f"• {m}{' — '+t if t else ''}<br>" for m,t in OTRAS if m!=modelo)
    return f"""<p><b>👟 {modelo.upper()}</b><br>Ref. / Style code: <b>{sku}</b><br>Talla / Size: <b>EU {eu} · US {us} · UK {uk}</b></p>
<p>🇪🇸 Zapatillas <b>nuevas, sin usar (deadstock)</b>, con su caja original. 100% originales: la etiqueta de la caja coincide con la etiqueta interior (fotos).<br>
📦 Incluye: {extra_es}{caja_es}<br>
🚚 Envío en 24-48 h laborables, doble caja y bien protegidas. Envío a todo el mundo con seguimiento.<br>
🌍 Envío internacional: tarifa genérica; según el país puede variar, consúltame antes de comprar.<br>
💬 Acepto ofertas razonables. Las fotos son del par exacto que recibirás.</p>
<p>🇬🇧 <b>Brand new, unworn (deadstock)</b>, in original box. 100% authentic: box label matches the inner tag (see photos).<br>
📦 Includes: {extra_en}{caja_en}<br>
🚚 Ships within 1-2 business days, double-boxed. Worldwide tracked shipping.<br>
🌍 International shipping: standard rate, may vary by country — please ask before buying.<br>
💬 Reasonable offers welcome. Photos show the exact pair you will receive.</p>
<p>🔥 <b>Tengo más modelos disponibles (Jordan, Dunk, Yeezy…): pregúntame. / More pairs available — just ask.</b></p>"""
