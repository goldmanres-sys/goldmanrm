const { chromium } = require('playwright');
const fs=require('fs');
const R='/home/user/goldmanrm/brand/';
const b64=f=>'data:image/png;base64,'+fs.readFileSync(f).toString('base64');
const monoL=b64(R+'goldman-monogram-light.png'), mono=b64(R+'goldman-monogram.png');
const v=[
['05','Your tapau box','has two lives'],['06','Where does your','foam box go?'],['07','Malaysia\'s plastic rules,','2018 to 2030'],
['08','Can you afford','to switch?'],['09','This tray used','to be a newspaper'],['10','Switch one item','a month'],
['11','Why fried chicken','dies in delivery'],['12','Kraft, white','or pulp?'],['13','Exporting food?','Check foam bans'],
['14','Your box is the','first impression'],['15','3 tests before','you switch'],['16','Switch before','CNY 2027'],
];
(async()=>{
 const br=await chromium.launch(); const p=await br.newPage({viewport:{width:1080,height:1920}});
 for(const [n,a,g] of v){
  const light=Number(n)%2===0;
  const bg=light?'#F7F3EA':'#2B2D30', ink=light?'#2B2D30':'#F7F3EA', gold=light?'#C19434':'#D8AE4F';
  await p.setContent(`<html><head><link href="https://fonts.googleapis.com/css2?family=Inter:wght@600;800&display=swap" rel="stylesheet"></head>
  <body style="margin:0;width:1080px;height:1920px;background:${bg};font-family:Inter,Helvetica,Arial,sans-serif;position:relative;overflow:hidden">
  <div style="position:absolute;top:240px;left:0;right:0;height:1440px;display:flex;flex-direction:column;justify-content:center;padding:0 90px;box-sizing:border-box">
   <img src="${light?mono:monoL}" style="width:120px;position:absolute;top:90px;left:90px">
   <div style="display:inline-block;align-self:flex-start;background:${gold};color:${light?'#F7F3EA':'#2B2D30'};font-weight:800;font-size:40px;padding:12px 30px;border-radius:40px;letter-spacing:.06em">SWITCH ${n}</div>
   <div style="color:${ink};font-weight:800;font-size:100px;line-height:1.02;margin-top:50px;letter-spacing:-.02em">${a}<br><span style="color:${gold}">${g}</span></div>
   <div style="width:180px;height:12px;background:${gold};margin-top:60px"></div>
   <div style="color:${ink};opacity:.75;font-weight:600;font-size:40px;margin-top:40px">Comment SWITCH for a free sample</div>
  </div></body></html>`,{waitUntil:'networkidle'});
  await p.screenshot({path:R+`instagram/grid-covers/switch-${n}.png`});
 }
 // profile picture
 await p.setViewportSize({width:1080,height:1080});
 await p.setContent(`<body style="margin:0;width:1080px;height:1080px;background:#2B2D30;display:flex;align-items:center;justify-content:center"><img src="${monoL}" style="height:700px"></body>`);
 await p.screenshot({path:R+'instagram/profile-picture.png'});
 // grid preview: 3 cols, 3:4 crops
 const imgs=v.map(x=>b64(R+`instagram/grid-covers/switch-${x[0]}.png`)).reverse();
 await p.setViewportSize({width:1080,height:1440*4/3+20});
 await p.setContent(`<body style="margin:0;background:#fff;display:grid;grid-template-columns:repeat(3,358px);gap:3px">${imgs.map(s=>`<div style="width:358px;height:477px;overflow:hidden"><img src="${s}" style="width:358px;margin-top:-80px"></div>`).join('')}</body>`);
 await p.screenshot({path:'/tmp/ig/grid.png',fullPage:true});
 await br.close();
})();
