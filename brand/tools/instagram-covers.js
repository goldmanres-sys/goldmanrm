const { chromium } = require('playwright');
const fs=require('fs');
const R='/home/user/goldmanrm/brand/instagram/';
const b64=f=>'data:image/png;base64,'+fs.readFileSync(f).toString('base64');
const monoL=b64('/home/user/goldmanrm/brand/goldman-monogram-light.png'), mono=b64('/home/user/goldmanrm/brand/goldman-monogram.png');
// palettes: bg, headline, accent, pillbg, pilltext, blob, monogram
const P=[
 {bg:'linear-gradient(150deg,#1E8A55,#0F5C3A)',ink:'#FFFFFF',acc:'#FFD166',pill:'#FFD166',pt:'#0F5C3A',blob:'#2BB673',m:monoL},
 {bg:'linear-gradient(150deg,#F6C445,#E39B1B)',ink:'#1E1F22',acc:'#FFFFFF',pill:'#1E1F22',pt:'#F6C445',blob:'#FFDF7E',m:mono},
 {bg:'linear-gradient(150deg,#2B2D30,#17181A)',ink:'#FFFFFF',acc:'#5BE39A',pill:'#5BE39A',pt:'#17181A',blob:'#3A3D42',m:monoL},
 {bg:'linear-gradient(150deg,#FFF8EC,#F3E6CC)',ink:'#1E1F22',acc:'#1E8A55',pill:'#1E8A55',pt:'#FFFFFF',blob:'#FFE3A3',m:mono},
];
const v=[
['05','Your tapau box','has two lives'],['06','Where does your','foam box go?'],['07','Malaysia\'s plastic','rules, 2018 to 2030'],
['08','Can you afford','to switch?'],['09','This tray used','to be a newspaper'],['10','Switch one item','a month'],
['11','Why fried chicken','dies in delivery'],['12','Kraft, white','or pulp?'],['13','Exporting food?','Check foam bans'],
['14','Your box is the','first impression'],['15','3 tests before','you switch'],['16','Switch before','CNY 2027'],
];
const font='<link href="https://fonts.googleapis.com/css2?family=Inter:wght@600;800;900&display=swap" rel="stylesheet">';
(async()=>{
 const br=await chromium.launch(); const p=await br.newPage({viewport:{width:1080,height:1920}});
 v.forEach((x,i)=>x.push(P[i%4]));
 for(const [n,a,g,c] of v){
  await p.setContent(`<html><head>${font}</head><body style="margin:0;width:1080px;height:1920px;background:${c.bg};font-family:Inter,Helvetica,Arial,sans-serif;position:relative;overflow:hidden">
  <div style="position:absolute;width:900px;height:900px;border-radius:50%;background:${c.blob};right:-380px;top:120px;opacity:.55"></div>
  <div style="position:absolute;width:520px;height:520px;border-radius:50%;border:40px solid ${c.acc};left:-260px;bottom:120px;opacity:.35"></div>
  <div style="position:absolute;top:240px;left:0;right:0;height:1440px;display:flex;flex-direction:column;justify-content:center;padding:0 90px;box-sizing:border-box">
   <img src="${c.m}" style="height:150px;position:absolute;top:80px;left:90px">
   <div style="align-self:flex-start;background:${c.pill};color:${c.pt};font-weight:900;font-size:40px;padding:14px 34px;border-radius:60px;letter-spacing:.08em">SWITCH ${n}</div>
   <div style="color:${c.ink};font-weight:900;font-size:104px;line-height:1.0;margin-top:50px;letter-spacing:-.03em">${a}<br><span style="color:${c.acc}">${g}</span></div>
   <div style="margin-top:60px;display:flex;align-items:center;gap:20px;color:${c.ink};font-weight:700;font-size:40px"><span style="width:70px;height:70px;border-radius:50%;background:${c.acc};color:${c.pt === '#FFFFFF'? '#FFFFFF':c.pt};display:flex;align-items:center;justify-content:center;font-size:40px">▶</span>Comment SWITCH for a free sample</div>
  </div></body></html>`,{waitUntil:'networkidle'});
  await p.screenshot({path:R+`grid-covers/switch-${n}.png`});
 }
 // highlights
 const H=[['switch','Switch','M20 34h56l-12-12M76 62H20l12 12'],['products','Products','M22 38l26-14 26 14v30L48 82 22 68zM22 38l26 14 26-14M48 52v30'],['samples','Free sample','M20 42h56v12H20zM24 54h48v26H24zM48 42v38M48 42c-6-14-22-14-18-2M48 42c6-14 22-14 18-2'],['prices','Prices','M50 18h26v26L44 76 18 50zM64 30a3 3 0 1 0 .1 0'],['translation','Translation','M18 24h34M35 18v6M24 24c2 12 10 20 22 24M46 24c-2 12-10 20-22 24M50 80l14-34 14 34M55 68h18'],['hr','HR & compliance','M34 40a10 10 0 1 0 .1 0M18 76c0-12 8-20 16-20s16 8 16 20M64 44a8 8 0 1 0 .1 0M56 76c0-10 4-16 12-16s12 6 12 16'],['medical','Medical supply','M40 18h16v22h22v16H56v22H40V56H18V40h22z'],['export','Export','M48 16a32 32 0 1 0 .1 0M16 48h64M48 16c-14 16-14 48 0 64M48 16c14 16 14 48 0 64'],['contact','Contact','M30 20l10 16-6 6c4 10 10 16 20 20l6-6 16 10-4 12c-28 0-50-22-50-50z']];
 const HC=['linear-gradient(150deg,#2BB673,#0F5C3A)','linear-gradient(150deg,#F6C445,#E39B1B)'];
 for(let i=0;i<H.length;i++){const [f,l,d]=H[i];
  await p.setContent(`<html><head>${font}</head><body style="margin:0;width:1080px;height:1920px;background:#1E1F22;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:Inter,sans-serif">
  <div style="width:640px;height:640px;border-radius:50%;background:${HC[i%2]};display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 18px #1E1F22,0 0 0 30px ${i%2?'#F6C445':'#2BB673'}">
  <svg width="340" height="340" viewBox="0 0 96 96" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg></div>
  <div style="margin-top:80px;color:#FFFFFF;font-weight:900;font-size:92px">${l.replace('&','&amp;')}</div>
  <img src="${monoL}" style="position:absolute;bottom:110px;height:170px"></body></html>`,{waitUntil:'networkidle'});
  await p.screenshot({path:R+`highlight-covers/${f}.png`});
 }
 const imgs=v.map(x=>b64(R+`grid-covers/switch-${x[0]}.png`)).reverse();
 await p.setViewportSize({width:1080,height:1940});
 await p.setContent(`<body style="margin:0;background:#fff;display:grid;grid-template-columns:repeat(3,358px);gap:3px">${imgs.map(s=>`<div style="width:358px;height:477px;overflow:hidden"><img src="${s}" style="width:358px;margin-top:-80px"></div>`).join('')}</body>`);
 await p.screenshot({path:R+'grid-preview.png',fullPage:true});
 const hs=H.map(h=>b64(R+`highlight-covers/${h[0]}.png`));
 await p.setViewportSize({width:1100,height:260});
 await p.setContent(`<body style="margin:0;background:#fff;display:flex;gap:16px;padding:24px">${hs.map((s,i)=>`<div style="text-align:center;font:600 14px Inter,sans-serif"><div style="width:110px;height:110px;border-radius:50%;overflow:hidden;border:2px solid #ddd"><img src="${s}" style="width:110px;margin-top:-40px"></div>${H[i][1].replace('&','&amp;')}</div>`).join('')}</body>`);
 await p.screenshot({path:R+'highlights-preview.png'});
 await br.close();
})();
