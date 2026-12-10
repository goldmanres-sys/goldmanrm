const { chromium } = require('playwright');
const fs=require('fs');
const mono='data:image/png;base64,'+fs.readFileSync('/tmp/ig/mono.png').toString('base64');
const items=[
 ['switch','Switch','M20 34h56l-12-12M76 62H20l12 12'],
 ['products','Products','M22 38l26-14 26 14v30L48 82 22 68zM22 38l26 14 26-14M48 52v30'],
 ['samples','Free sample','M20 42h56v12H20zM24 54h48v26H24zM48 42v38M48 42c-6-14-22-14-18-2M48 42c6-14 22-14 18-2'],
 ['prices','Prices','M50 18h26v26L44 76 18 50zM64 30a3 3 0 1 0 .1 0'],
 ['export','Export','M48 16a32 32 0 1 0 .1 0M16 48h64M48 16c-14 16-14 48 0 64M48 16c14 16 14 48 0 64'],
 ['contact','Contact','M30 20l10 16-6 6c4 10 10 16 20 20l6-6 16 10-4 12c-28 0-50-22-50-50z'],
];
(async()=>{
 const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1080,height:1920}});
 for(const [f,label,d] of items){
  await p.setContent(`<html><body style="margin:0;width:1080px;height:1920px;background:#2B2D30;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:Inter,Helvetica,Arial,sans-serif">
  <div style="width:620px;height:620px;border-radius:50%;background:#F7F3EA;border:22px solid #C19434;display:flex;align-items:center;justify-content:center">
   <svg width="340" height="340" viewBox="0 0 96 96" fill="none" stroke="#2B2D30" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg></div>
  <div style="margin-top:70px;color:#D8AE4F;font-weight:800;font-size:96px">${label}</div>
  <img src="${mono}" style="position:absolute;bottom:120px;width:150px;opacity:.9"></body></html>`);
  await p.screenshot({path:`/mnt/project-files/goldman-sales/instagram-refresh/highlight-covers/${f}.png`});
 }
 // contact sheet
 const imgs=items.map(i=>'data:image/png;base64,'+fs.readFileSync(`/mnt/project-files/goldman-sales/instagram-refresh/highlight-covers/${i[0]}.png`).toString('base64'));
 await p.setViewportSize({width:1200,height:420});
 await p.setContent(`<body style="margin:0;background:#fff;display:flex;gap:20px;padding:30px">${imgs.map(s=>`<div style="width:170px;height:170px;border-radius:50%;overflow:hidden;border:3px solid #ddd"><img src="${s}" style="width:170px;margin-top:-60px"></div>`).join('')}</body>`);
 await p.screenshot({path:'/tmp/ig/sheet.png'});
 await b.close();
})();
