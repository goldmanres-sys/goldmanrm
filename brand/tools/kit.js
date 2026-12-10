const {chromium}=require('playwright');const fs=require('fs');
const O='/tmp/kit/out/';fs.mkdirSync(O,{recursive:true});
const mk='data:image/png;base64,'+fs.readFileSync('/tmp/kit/mark-web.png').toString('base64');
const flat=fs.readFileSync('/tmp/gold/mark-flat-gold.svg','utf8');
const font='<link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700;800;900&display=swap" rel="stylesheet">';
const GOLD='linear-gradient(180deg,#FFEBB0 0%,#F4C95D 38%,#C8901F 66%,#F5D27A 84%,#B07A14 100%)';
const word=(sz,dark,align='left')=>`<div style="font-family:Inter,sans-serif;text-align:${align}">
 <div style="font-weight:900;font-size:${sz}px;letter-spacing:.07em;line-height:1;background:${GOLD};-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 ${sz*.02}px 0 #9A6A10) drop-shadow(0 ${sz*.04}px 0 #6E4A0A) drop-shadow(0 ${sz*.09}px ${sz*.12}px ${dark?'#000b':'#0005'})">GOLDMAN</div>
 <div style="font-weight:800;font-size:${sz*.29}px;letter-spacing:.21em;margin-top:${sz*.13}px;color:${dark?'#E9C46A':'#A0721A'}">RESOURCES &amp; MANAGEMENT</div>
 <div style="font-weight:700;font-size:${sz*.19}px;letter-spacing:.34em;margin-top:${sz*.12}px;color:${dark?'#F7F3EA':'#2B2D30'};opacity:.85">SME BUSINESS SOLUTIONS</div></div>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage();
 const shot=async(f,w,h,body,bg='transparent',scale=1)=>{await p.setViewportSize({width:w,height:h});
  await p.setContent(`<html><head>${font}</head><body style="margin:0;width:${w}px;height:${h}px;background:${bg};overflow:hidden">${body}</body></html>`,{waitUntil:'networkidle'});
  await p.screenshot({path:O+f,omitBackground:bg==='transparent'});};
 const center=(inner,extra='')=>`<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;${extra}">${inner}</div>`;
 // logos
 for(const dark of [true,false]){const s=dark?'on-dark':'on-light';
  await shot(`logo/goldman-logo-horizontal-${s}.png`,3000,1000,center(`<img src="${mk}" style="height:820px;margin-right:110px">${word(250,dark)}`));
  await shot(`logo/goldman-logo-stacked-${s}.png`,2200,2800,center(`<div style="text-align:center"><img src="${mk}" style="height:1500px;display:block;margin:0 auto 110px">${word(250,dark,'center')}</div>`));
  await shot(`logo/goldman-wordmark-${s}.png`,2400,700,center(word(250,dark)));
 }
 await shot('logo/goldman-mark-3d-gold.png',1,1,'');fs.copyFileSync('/tmp/gold/mark3d-gold.png',O+'logo/goldman-mark-3d-gold.png');
 // icons
 const iconBg='radial-gradient(70% 60% at 30% 15%,#3A3D42,#17181A 70%)';
 for(const [f,s,r] of [['social/goldman-avatar-1080.png',1080,0],['web/favicon-512.png',512,0],['web/apple-touch-icon-180.png',180,0]]){
  await shot(f,s,s,center(`<img src="${mk}" style="height:${s*.74}px">`,`background:${iconBg}`));}
 await shot('web/favicon-32.png',32,32,center(`<img src="${mk}" style="height:30px">`));
 // social banners
 const banner=(w,h,mh,ws)=>center(`<img src="${mk}" style="height:${mh}px;margin-right:${mh*.15}px">${word(ws,true)}`,`background:radial-gradient(60% 90% at 85% 10%,#F4C95D33,transparent 60%),radial-gradient(50% 80% at 0% 100%,#1E8A5533,transparent 60%),linear-gradient(150deg,#232528,#141517)`);
 await shot('social/linkedin-banner-1584x396.png',1584,396,banner(1584,396,300,80));
 await shot('social/facebook-cover-1640x624.png',1640,624,banner(1640,624,440,110));
 await shot('social/youtube-banner-2560x1440.png',2560,1440,banner(2560,1440,560,150));
 await shot('email/email-signature-600x160.png',600,160,`<div style="display:flex;align-items:center;height:160px;padding:0 24px;background:linear-gradient(150deg,#232528,#141517);font-family:Inter"><img src="${mk}" style="height:120px;margin-right:20px">${word(40,true)}</div>`);
 // business card 3.5x2in @ 600dpi
 await shot('print/business-card-front-2100x1200.png',2100,1200,center(`<img src="${mk}" style="height:820px;margin-right:110px">${word(190,true)}`,`background:radial-gradient(60% 90% at 90% 0%,#F4C95D2a,transparent 60%),linear-gradient(150deg,#232528,#141517)`));
 await shot('print/business-card-back-2100x1200.png',2100,1200,`<div style="height:100%;box-sizing:border-box;padding:140px 150px;display:flex;flex-direction:column;justify-content:space-between;background:#FFF8EC;font-family:Inter;color:#2B2D30">
  <div><div style="font-weight:900;font-size:96px;background:${GOLD};-webkit-background-clip:text;color:transparent">Goldman Resources &amp; Management</div>
  <div style="font-weight:700;font-size:44px;letter-spacing:.2em;color:#A0721A;margin-top:18px">SME BUSINESS SOLUTIONS</div></div>
  <div style="font-size:50px;line-height:1.6;font-weight:600">WhatsApp / Tel: +60 16-474 1930<br>goldmanres-sys.github.io/goldmanrm<br>Instagram: @goldmanresources<br><span style="font-size:38px;font-weight:500;opacity:.75">SSM 202503306841 (003793119-T) · Sungai Petani, Kedah</span></div>
  <div style="height:16px;background:${GOLD.replace('180deg','90deg')};border-radius:8px"></div></div>`);
 // palette + preview board
 await b.close();
})();
