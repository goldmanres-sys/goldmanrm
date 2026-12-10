const {chromium}=require('playwright');const fs=require('fs');
const O='/tmp/kit/out/';const im=f=>'data:image/png;base64,'+fs.readFileSync(O+f).toString('base64');
const mk='data:image/png;base64,'+fs.readFileSync('/tmp/kit/mark-web.png').toString('base64');
const flatB=fs.readFileSync(O+'logo/goldman-mark-black.svg','utf8').replace('<svg ','<svg style="height:150px" ');
const flatW=fs.readFileSync(O+'logo/goldman-mark-white.svg','utf8').replace('<svg ','<svg style="height:150px" ');
const flatG=fs.readFileSync(O+'logo/goldman-mark-gold-solid.svg','utf8').replace('<svg ','<svg style="height:150px" ');
const GOLD='linear-gradient(180deg,#FFEBB0 0%,#F4C95D 38%,#C8901F 66%,#F5D27A 84%,#B07A14 100%)';
const sw=(n,h,u,dark)=>`<div class="sw"><div style="height:120px;border-radius:16px;background:${h};${dark?'':'border:1px solid #e5dccb'}"></div><b>${n}</b><span>${u}</span></div>`;
const page=(t,inner,bg='#FFFDF7',col='#17181A')=>`<section style="background:${bg};color:${col}"><div class="hd"><span>Goldman brand toolkit</span><span>${t}</span></div>${inner}</section>`;
const html=`<html><head><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet"><style>
@page{size:297mm 210mm;margin:0}*{box-sizing:border-box}body{margin:0;font-family:Inter,sans-serif}
section{width:297mm;height:210mm;padding:18mm 20mm;position:relative;page-break-after:always;overflow:hidden}
.hd{display:flex;justify-content:space-between;font-size:10pt;font-weight:700;letter-spacing:.14em;text-transform:uppercase;opacity:.55;margin-bottom:10mm}
h1{font-weight:900;font-size:30pt;margin:0 0 4mm;letter-spacing:-.02em}h2{font-size:13pt;margin:0 0 2mm}
p,li{font-size:11pt;line-height:1.55;margin:0 0 3mm}.g{background:${GOLD};-webkit-background-clip:text;color:transparent}
.row{display:flex;gap:8mm}.box{flex:1;border-radius:6mm;padding:8mm;display:flex;align-items:center;justify-content:center}
.sw{flex:1}.sw b{display:block;margin-top:3mm;font-size:11pt}.sw span{font-size:9.5pt;opacity:.7}
.dont{flex:1;text-align:center;font-size:9.5pt}.dont div{height:42mm;border-radius:4mm;background:#F3EDE0;display:flex;align-items:center;justify-content:center;margin-bottom:2mm;position:relative}
.dont div::after{content:"✕";position:absolute;top:2mm;right:3mm;color:#C0392B;font-weight:900;font-size:14pt}
</style></head><body>
<section style="background:radial-gradient(60% 80% at 85% 10%,#F4C95D33,transparent 60%),linear-gradient(150deg,#232528,#141517);color:#fff;display:flex;align-items:center;justify-content:center;flex-direction:column;text-align:center">
 <img src="${im('logo/goldman-logo-stacked-on-dark.png')}" style="height:135mm">
 <p style="margin-top:8mm;letter-spacing:.3em;font-weight:700;font-size:10pt;opacity:.7">BRAND TOOLKIT · DECEMBER 2026</p></section>
${page('01 Logo',`<h1>The <span class="g">gold</span> logo</h1><p style="max-width:170mm">Our logo is the GD shield monogram with the quill, finished in 3D metallic gold. The logo is always gold. Use the horizontal version by default and the stacked version where space is tall or square.</p>
<div class="row" style="margin-top:6mm;height:95mm"><div class="box" style="background:#17181A"><img src="${im('logo/goldman-logo-horizontal-on-dark.png')}" style="width:100%"></div><div class="box" style="background:#FFF8EC"><img src="${im('logo/goldman-logo-horizontal-on-light.png')}" style="width:100%"></div><div class="box" style="background:#17181A;flex:.45"><img src="${mk}" style="height:80mm"></div></div>`)}
${page('02 Versions and rules',`<h1>Versions, space and size</h1>
<div class="row"><div style="flex:1.1"><h2>Flat versions</h2><p>For embroidery, engraving, stamps, fax and one colour printing, use the flat vector marks (SVG).</p>
<div class="row" style="gap:4mm"><div class="box" style="background:#FFF8EC;padding:5mm">${flatG}</div><div class="box" style="background:#fff;border:1px solid #eee;padding:5mm">${flatB}</div><div class="box" style="background:#17181A;padding:5mm">${flatW}</div></div>
<h2 style="margin-top:6mm">Clear space and minimum size</h2><p>Keep empty space around the logo at least the width of the quill on every side. Minimum size: mark 12 mm (48 px) tall; horizontal logo 35 mm (140 px) wide.</p></div>
<div style="flex:1"><h2>Don't</h2><div class="row" style="gap:3mm;flex-wrap:wrap">
<div class="dont"><div><img src="${mk}" style="height:30mm;filter:hue-rotate(110deg)"></div>Change the colour</div>
<div class="dont"><div><img src="${mk}" style="height:30mm;transform:scaleX(1.6)"></div>Stretch or squash</div>
<div class="dont"><div><img src="${mk}" style="height:30mm;transform:rotate(-20deg)"></div>Rotate</div></div>
<div class="row" style="gap:3mm;margin-top:3mm">
<div class="dont"><div style="background:#D9A93A"><img src="${mk}" style="height:30mm"></div>Gold on gold</div>
<div class="dont"><div style="background:url(${im('print/business-card-back-2100x1200.png')}) center/cover"><img src="${mk}" style="height:30mm"></div>Busy backgrounds</div>
<div class="dont"><div><img src="${mk}" style="height:30mm;opacity:.35"></div>Fade or outline</div></div></div></div>`)}
${page('03 Colour',`<h1>Colour</h1><p>Gold is for the logo and key highlights. Charcoal and cream are the base. Eco green, sunshine gold and teal bring energy to social posts, service cards and buttons.</p>
<h2 style="margin-top:5mm">Core</h2><div class="row">${sw('Goldman Gold',GOLD,'Logo only (gradient)')}${sw('Gold','#C9972E','#C9972E · RGB 201 151 46')}${sw('Charcoal','#17181A','#17181A · RGB 23 24 26')}${sw('Cream','#FFF8EC','#FFF8EC · RGB 255 248 236',false)}</div>
<h2 style="margin-top:6mm">Accents</h2><div class="row">${sw('Eco green','linear-gradient(135deg,#2BB673,#0F7A48)','#1E8A55 / #2BB673')}${sw('Sunshine','linear-gradient(135deg,#F6C445,#E39B1B)','#F6C445 / #E39B1B')}${sw('Teal','linear-gradient(135deg,#25B5C9,#127A9C)','#25B5C9 / #127A9C')}${sw('Mint','#5BE39A','#5BE39A')}</div>`)}
${page('04 Type',`<h1>Typography</h1><div class="row"><div style="flex:1"><p style="font-weight:900;font-size:54pt;line-height:1;margin:0">Aa</p><h2>Inter Black / ExtraBold</h2><p>Headlines and hooks. Sentence case, tight letter spacing.</p>
<p style="font-weight:900;font-size:24pt;line-height:1.1">Switch from foam,<br><span class="g">keep your menu.</span></p></div>
<div style="flex:1"><p style="font-weight:500;font-size:54pt;line-height:1;margin:0">Aa</p><h2>Inter Regular / SemiBold</h2><p>Body text, captions, documents. Free from Google Fonts.</p><p>Labels and taglines use Inter Bold in capitals with wide spacing: <b style="letter-spacing:.25em">SME BUSINESS SOLUTIONS</b></p></div></div>
<h2 style="margin-top:4mm">Words</h2><ul><li>Brand everything as Goldman Resources &amp; Management. Never name suppliers or factories.</li><li>Core services in this order: 1. Translation, transcription &amp; interpretation 2. HR &amp; compliance support 3. Medical equipment supply 4. Sustainable solutions.</li><li>No halal, compostable or food safe claims until certificates are confirmed. Follow Malaysian trade description law.</li><li>Show SSM 202503306841 (003793119-T) on documents, quotes and invoices.</li></ul>`)}
${page('05 Applications',`<h1>Applications</h1><div class="row" style="align-items:flex-start"><div style="flex:1"><img src="${im('print/business-card-front-2100x1200.png')}" style="width:100%;border-radius:3mm;box-shadow:0 4mm 10mm #0003"><img src="${im('print/business-card-back-2100x1200.png')}" style="width:100%;border-radius:3mm;margin-top:4mm;box-shadow:0 4mm 10mm #0003"><p style="margin-top:2mm;font-size:9.5pt">Business card, 90 x 50 mm</p></div>
<div style="flex:1.2"><img src="${im('social/linkedin-banner-1584x396.png')}" style="width:100%;border-radius:3mm"><p style="font-size:9.5pt">LinkedIn banner</p><div class="row" style="gap:4mm"><img src="${im('social/goldman-avatar-1080.png')}" style="width:38mm;border-radius:50%"><img src="${im('email/email-signature-600x160.png')}" style="width:100mm;align-self:center;border-radius:2mm"></div><p style="font-size:9.5pt;margin-top:2mm">Instagram / WhatsApp avatar and email signature</p></div></div>`)}
</body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.setContent(html,{waitUntil:'networkidle'});await p.pdf({path:O+'Goldman-Brand-Toolkit.pdf',width:'297mm',height:'210mm',printBackground:true});
await p.setViewportSize({width:1123,height:794});
const n=await p.evaluate(()=>document.querySelectorAll('section').length);
for(let i=0;i<n;i++){await p.evaluate(i=>document.querySelectorAll('section')[i].scrollIntoView(),i);await p.screenshot({path:`/tmp/kit/pg${i}.png`});}
await b.close();console.log(n)})();
