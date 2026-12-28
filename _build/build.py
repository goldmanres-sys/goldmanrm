"""Builds every Goldman page from one menu, one footer and one design.
Run from the repository root:  python3 _build/build.py
Edit words in _build/content.py, products in _build/products.py, looks in assets/site.css.
links/index.html (the Instagram link page) is separate and is not built here."""
import html, json, os, re, sys
from urllib.parse import quote
sys.path.insert(0, os.path.dirname(__file__))
BASE = 'https://goldmanres-sys.github.io/goldmanrm/'
DATE = '2026-12-28'
ICON = {
 'people': '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.6 2.7-6 6-6s6 2.4 6 6M16 5.2a3 3 0 0 1 0 5.6M18 14.4c1.9.8 3 2.7 3 5.6"/>',
 'shield': '<path d="M12 3l7 2.6v5.2c0 4.6-2.9 8.2-7 10.2-4.1-2-7-5.6-7-10.2V5.6z"/><path d="M9 12l2.2 2.2L15.2 10"/>',
 'chart': '<path d="M4 20h16M7 20v-7M12 20V5M17 20v-10"/>',
 'app': '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M8 14h3M14 14h2"/>',
 'words': '<path d="M4 6h10M9 4v2M6 6c.6 3.5 3 6 6.5 7M12 6c-.6 3.5-3 6-6.5 7M13 20l4-9 4 9M14.5 17h5"/>',
 'leaf': '<path d="M5 19C5 11 11 5 20 5c0 9-6 14-15 14zM5 19l7-7"/>',
 'box': '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9"/>',
 'ship': '<path d="M3 14h18l-2.5 6h-13zM6 14V8h12v6M12 8V4"/>',
 'gift': '<rect x="4" y="9" width="16" height="11" rx="1.5"/><path d="M4 13h16M12 9v11M12 9C8 9 7 4 9.5 4S12 9 12 9s0-5 2.5-5S16 9 12 9"/>',
 'post': '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 16l3-4 2 2.5 1.5-2L17 16zM8 7h8"/>',
 'road': '<path d="M5 20c0-5 14-4 14-9s-9-4-9-4M7 7a2 2 0 1 0 0-.01M10 7"/>',
 'chat': '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/>',
 'arrow': '<path d="M5 12h14M13 6l6 6-6 6"/>', 'down': '<path d="M6 9l6 6 6-6"/>', 'menu': '<path d="M4 7h16M4 12h16M4 17h16"/>',
}
icon = lambda n: f'<svg class="i" viewBox="0 0 24 24" aria-hidden="true">{ICON[n]}</svg>'
wa = lambda t: 'https://wa.me/60164741930?text=' + quote(t)
CALL = wa("Hi Goldman, I'd like to book a free 30-minute discovery call.")
e = lambda t: html.escape(t, quote=True)

SERVICES = [  # key, folder, name, icon, one line, the problem in the buyer's words, price line
 ('hr', 'hr-compliance/', 'HR and payroll', 'people', 'Payroll, EPF, SOCSO, EIS, PCB, leave and staff records.', 'Payroll takes days every month.', 'From RM15 per headcount a month'),
 ('compliance', 'compliance-support/', 'Compliance support', 'shield', 'Filing calendars, checklist audits, PDPA measures and SOPs.', 'I worry we missed a filing date.', 'In HR Complete, or quoted alone'),
 ('analytics', 'data-analytics/', 'Data analytics and BI', 'chart', 'Sales, finance and staff numbers in live Power BI dashboards.', 'I only see my numbers at month end.', 'Setup fee plus monthly plan'),
 ('systems', 'business-systems/', 'Business systems', 'app', 'Leave and claims apps, approvals, trackers and portals.', 'Approvals get lost in WhatsApp.', 'Fixed project fee'),
 ('digital', 'website-social-media/', 'Website and social media', 'post', 'Website analytics, content planning and social media management.', 'People visit, but nobody messages us.', 'Quoted after a free call'),
 ('translation', 'translation/', 'Translation and transcription', 'words', 'Documents, meetings, recordings, court audio and video subtitles.', 'We need this in another language.', 'Transcription from RM4 a minute, translation from RM0.40 a word'),
 ('packaging', 'packaging/', 'Sustainable packaging', 'leaf', 'Hot and cold cups, plates, trays, boxes, bags and cutlery.', 'We need to move away from plastic.', 'From 50 pieces, export FOB'),
]
PACK = [('packaging/', 'Packaging overview', 'leaf', 'The range, prices, certificates and printing.'), ('product-range/', 'Full range and sizes', 'box', 'Hot cups, cold cups, straws, plates, boxes and more.'), ('packaging/#system', 'The whole system', 'shield', 'Audit, SOP, packaging, take-back and rewards.'), ('packaging-process/', 'How it is made', 'leaf', 'From loose fibre to finished packaging, and back.'), ('packaging/#export', 'Export and wholesale', 'ship', 'Full and mixed containers, quoted FOB.'), ('packaging/#sample', 'Free sample pack', 'gift', 'Test the fit before you order.')]
COMPANY = [('journey/', 'Our story', 'road', 'From translation in 2017 to one team today.'), ('contact/', 'Contact', 'chat', 'WhatsApp, call, email or visit.')]

def img(name, alt, sizes='100vw', eager=False, cls=''):
    ws = sorted(int(f[:-5].rsplit('-', 1)[1]) for f in os.listdir('photos/w') if re.fullmatch(re.escape(name) + r'-\d+\.webp', f))
    import subprocess
    big = ws[-1]; h = int(subprocess.check_output(['identify', '-format', '%h', f'photos/w/{name}-{big}.webp']))
    ss = ', '.join(f'{{root}}photos/w/{name}-{w}.webp {w}w' for w in ws)
    return f'<img{f" class={chr(34)}{cls}{chr(34)}" if cls else ""} src="{{root}}photos/w/{name}-{big}.webp" srcset="{ss}" sizes="{sizes}" width="{big}" height="{h}" alt="{e(alt)}"' + (' fetchpriority="high">' if eager else ' loading="lazy" decoding="async">')

def nav(cur):
    here = lambda u: ' aria-current="page"' if u == cur else ''
    li = lambda u, n, i, d: f'<li><a href="{{root}}{u}"{here(u)}><i class="ic">{icon(i)}</i><span><b>{n}</b>{d}</span></a></li>'
    grp = lambda id, name, rows, on: f'<li><button type="button" aria-expanded="false" aria-controls="{id}"{" class=here" if on else ""}>{name}{icon("down")}</button><div class="panel" id="{id}"><ul>' + ''.join(li(*r) for r in rows) + '</ul></div></li>'
    sv = [(s[1], s[2], s[3], s[4]) for s in SERVICES]
    folders = [s[1] for s in SERVICES[:6]]
    return f'''<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="in">
<a class="logo" href="{{root}}"><img src="{{root}}assets/logo.webp" alt="Goldman Resources &amp; Management, home" width="119" height="50"></a>
<nav aria-label="Main"><ul class="menu" id="menu">
{grp("m-services", "Services", sv, cur in folders + ["services/"])}
{grp("m-pack", "Packaging", PACK, cur in ("packaging/", "product-range/", "packaging-process/"))}
<li><a href="{{root}}journey/"{here("journey/")}{" class=here" if cur == "journey/" else ""}>Our story</a></li>
<li><a href="{{root}}contact/"{here("contact/")}{" class=here" if cur == "contact/" else ""}>Contact</a></li>
</ul></nav>
<a class="btn" href="{CALL}">Book a free call</a>
<button class="burger" type="button" aria-expanded="false" aria-controls="menu">{icon("menu")}<span>Menu</span></button>
</div></header>'''

def foot():
    a = lambda u, n: f'<li><a href="{{root}}{u}">{n}</a></li>'
    return f'''<footer class="foot"><div class="wrap"><div class="cols">
<div><img src="{{root}}assets/logo.webp" alt="" width="160" height="67" loading="lazy"><p style="margin-top:18px;max-width:28em">Business support and sustainable packaging, for every kind of business in Malaysia.</p></div>
<nav aria-label="Services"><h2>Services</h2><ul>{"".join(a(s[1], s[2]) for s in SERVICES)}</ul></nav>
<nav aria-label="Company"><h2>Explore</h2><ul>{a("product-range/", "Full range and sizes")}{a("packaging-process/", "How packaging is made")}{a("packaging/#export", "Export and wholesale")}{a("packaging/#sample", "Free sample pack")}{a("journey/", "Our story")}{a("contact/", "Contact")}</ul></nav>
<div><h2>Talk to us</h2><ul><li><a href="{wa("Hi Goldman, I have a question.")}">WhatsApp 016-474 1930</a></li><li><a href="tel:+60164741930">Call +60 16-474 1930</a></li><li><a href="mailto:goldmanres@gmail.com">goldmanres@gmail.com</a></li><li><a href="https://www.instagram.com/goldmanresources/">Instagram @goldmanresources</a></li></ul><p style="margin-top:10px">Monday to Saturday, 9am to 6pm</p></div>
</div><div class="base"><span>© 2026 Goldman Resources &amp; Management, SSM 202503306841 (003793119-T)</span><a href="{{root}}terms/">Terms of sale</a><a href="{{root}}privacy/">Privacy notice</a><address>No. 108 (2nd Floor), Lengkok Cempaka 1, Bandar Amanjaya, 08000 Sungai Petani, Kedah</address></div></div></footer>'''

def go(t): return f'<span class="go">{t}{icon("arrow")}</span>'
def steps(rows, cls=''): return f'<ol class="steps {cls}">' + ''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in rows) + '</ol>'
def cells(rows, cls='', h='h3'): return f'<div class="cells {cls}">' + ''.join(f'<div><{h}>{a}</{h}><p>{b}</p></div>' for a, b in rows) + '</div>'
def tiles(rows, cls=''): return f'<div class="tiles {cls}">' + ''.join(f'<details><summary>{a}</summary><p>{b}</p></details>' for a, b in rows) + '</div>'
SEEN = []
def pick(rows, label, cls=''):
    """Tap a choice, see one answer. rows: (button text, panel html). Without scripts every panel shows."""
    SEEN.append(1); n = len(SEEN)
    return f'<div class="pick {cls}"><div class="tabs" role="tablist" aria-label="{label}">' + ''.join(f'<button type="button" role="tab" id="t{n}-{i}" aria-controls="p{n}-{i}" aria-selected="{"true" if i == 0 else "false"}"{"" if i == 0 else " tabindex=-1"}>{a}</button>' for i, (a, b) in enumerate(rows)) + '</div>' + (lambda x: f'<div>{x}</div>' if 'say' in cls else x)(''.join(f'<div class="pane{" on" if i == 0 else ""}" role="tabpanel" id="p{n}-{i}" aria-labelledby="t{n}-{i}">{b}</div>' for i, (a, b) in enumerate(rows))) + '</div>'
def fold(t, body): return f'<details class="fold"><summary>{t}</summary>{body}</details>'
def tick(rows): return '<ul class="tick">' + ''.join(f'<li>{r}</li>' for r in rows) + '</ul>'
def head(t, l='', id=''): return f'<div class="head"><h2>{t}</h2>' + (f'<p class="lead">{l}</p>' if l else '') + '</div>'
def sec(id, body, cls=''): return f'<section class="sec {cls}" id="{id}"><div class="wrap">{body}</div></section>\n'
def faq(rows, cls='tint'): return sec('faq', '<div class="faq"><div><h2>Quick answers</h2><p class="small" style="margin-top:16px">Not here? <a href="' + wa('Hi Goldman, I have a question.') + '">Ask us on WhatsApp</a>.</p></div><div>' + ''.join(f'<details name="faq"><summary>{q}</summary><p>{a}</p></details>' for q, a in rows) + '</div></div>', cls)
def related(keys, title='Works well together'):
    m = {s[0]: (s[1], s[2], s[3], s[4]) for s in SERVICES} | {'process': next(x for x in PACK if x[0]=='packaging-process/'), 'story': COMPANY[0], 'contact': COMPANY[1], 'export': next(x for x in PACK if 'export' in x[0]), 'sample': next(x for x in PACK if 'sample' in x[0])}
    return sec('next', f'<div class="head"><h2>{title}</h2></div><ul class="next">' + ''.join(f'<li><a href="{{root}}{u}"><i class="ic">{icon(i)}</i><div><h3>{n}</h3><p>{d}</p></div></a></li>' for u, n, i, d in (m[k] for k in keys)) + '</ul>')
def cta(t='Tell us what is slowing you down.', l='Free 30-minute call. Clear written price.', b='Book a free call', msg=None, key=''):
    return f'<section class="sec dark" id="start-now"><div class="wrap"><h2 style="max-width:16em">{t}</h2><p class="lead">{l}</p><div class="btns"><a class="btn" href="{wa(msg) if msg else CALL}">{b}</a><a class="btn line" href="{{root}}contact/{"?service=" + key if key else ""}">Send an enquiry</a></div></div></section>\n'
def hero(crumb, h1, lead, btns, glance='', show=''):
    c = '<nav aria-label="Breadcrumb"><ol class="crumb"><li><a href="{root}">Home</a></li>' + ''.join(f'<li><a href="{{root}}{u}">{n}</a></li>' if u else f'<li aria-current="page">{n}</li>' for u, n in crumb) + '</ol></nav>'
    facts = '<dl class="facts">' + ''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a, b in glance) + '</dl>' if show and glance else ''
    g = show if show else '<dl class="glance">' + ''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a, b in glance) + '</dl>' if isinstance(glance, list) else glance
    return f'<div class="hero"><div class="wrap">{c}<div class="grid"><div><h1>{h1}</h1><p class="lead" style="color:#E4EBE6">{lead}</p><div class="btns">{"".join(btns)}</div></div>{g}</div>{facts}</div></div>\n'
btn = lambda t, u, c='': f'<a class="btn {c}" href="{u}">{t}</a>'
def toc(rows): return '<div class="toc"><nav aria-label="On this page"><ul>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in rows) + '</ul></nav></div>\n'

BIZ = {"@type": "LocalBusiness", "@id": BASE + "#business", "name": "Goldman Resources & Management", "alternateName": "Goldman", "legalName": "Goldman Resources & Management", "identifier": "SSM 202503306841 (003793119-T)", "url": BASE, "logo": BASE + "brand/toolkit/social/goldman-avatar-1080.png", "image": BASE + "photos/scene-range.jpg", "telephone": "+60164741930", "email": "goldmanres@gmail.com", "address": {"@type": "PostalAddress", "streetAddress": "No. 108 (2nd Floor), Lengkok Cempaka 1, Bandar Amanjaya", "addressLocality": "Sungai Petani", "addressRegion": "Kedah", "postalCode": "08000", "addressCountry": "MY"}, "areaServed": ["Malaysia", "Worldwide"], "sameAs": ["https://www.instagram.com/goldmanresources/"], "openingHoursSpecification": [{"@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], "opens": "09:00", "closes": "18:00"}],
 "description": "Business services for every kind of business in Malaysia: outsourced HR and payroll, compliance support, data analytics and BI, business systems, website and social media management, translation, transcription and subtitles, and sustainable packaging.",
 "hasOfferCatalog": {"@type": "OfferCatalog", "name": "Goldman business services", "itemListElement": [{"@type": "Offer", "itemOffered": {"@type": "Service", "name": s[2], "description": s[4], "url": BASE + s[1]}} for s in SERVICES]}}

def page(path, title, desc, body, crumb=(), faqs=(), ld=(), css='', script='', index=True):
    root = '/goldmanrm/' if path == '404.html' else '../' * path.count('/')
    url = BASE + path; key = path.strip('/') or 'home'
    graph = list(ld)
    if crumb: graph.append({"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": BASE + (u if u is not None else path)} for i, (u, n) in enumerate([('', 'Home')] + list(crumb))]})
    if faqs: graph.append({"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": html.unescape(q), "acceptedAnswer": {"@type": "Answer", "text": html.unescape(re.sub('<[^>]+>', '', a))}} for q, a in faqs]})
    og = f'{BASE}assets/og/{key}.jpg'
    seo = f'''<link rel="canonical" href="{url}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Goldman Resources &amp; Management">
<meta property="og:locale" content="en_MY">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
''' if index else '<meta name="robots" content="noindex">\n'
    jl = f'<script type="application/ld+json">{json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False)}</script>\n' if graph else ''
    spec = '<script type="speculationrules">{"prefetch":[{"where":{"href_matches":"/goldmanrm/*"},"eagerness":"moderate"}]}</script>\n'
    out = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
{seo}<meta name="theme-color" content="#0A2C1D">
<link rel="icon" type="image/png" sizes="32x32" href="{{root}}brand/toolkit/web/favicon-32.png">
<link rel="apple-touch-icon" href="{{root}}brand/toolkit/web/apple-touch-icon-180.png">
<link rel="preload" href="{{root}}assets/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{{root}}assets/site.css?v=VER">
{css}<script>document.documentElement.classList.add("js")</script>
<script src="{{root}}assets/site.js?v=VER" defer></script>
{jl}{spec}</head>
<body>
{nav(path)}
<main id="main">
{body}</main>
{foot()}
<div class="dock"><a class="btn line" href="{wa("Hi Goldman, I have a question.")}">WhatsApp</a><a class="btn" href="{{root}}contact/">Get a quote</a></div>
{script}</body>
</html>
'''
    import hashlib
    ver = hashlib.md5(b''.join(open(f, 'rb').read() for f in ('assets/site.css', 'assets/site.js', 'assets/range.js', 'assets/quote.js', 'assets/intro.css', 'intro/intro.min.js'))).hexdigest()[:8]
    out = out.replace('{root}', root or './').replace('href="./#', 'href="#').replace('VER', ver)
    f = path + 'index.html' if path.endswith('/') or not path else path
    if os.path.dirname(f): os.makedirs(os.path.dirname(f), exist_ok=True)
    open(f, 'w').write(out)
    if index: DONE.append((path, title, desc))
DONE = []

if __name__ == '__main__':
    import build, content
    open('assets/quote.js', 'w').write(open('_build/quote/core.js').read() + open('_build/quote/ui.js').read())
    content.make()
    open('sitemap.xml', 'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'<url><loc>{BASE}{p}</loc><lastmod>{DATE}</lastmod></url>\n' for p in [d[0] for d in build.DONE] + ['links/']) + '</urlset>\n')
    json.dump(build.DONE, open('/tmp/pages.json', 'w'))
    print(len(build.DONE), 'pages built')
