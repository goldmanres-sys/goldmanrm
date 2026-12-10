const {chromium}=require('playwright');const fs=require('fs');
const mk='data:image/png;base64,'+fs.readFileSync('/tmp/logo/mark3d.png').toString('base64');
const font='<link href="https://fonts.googleapis.com/css2?family=Inter:wght@600;800;900&display=swap" rel="stylesheet">';
const word=(dark)=>`<div style="font-family:Inter,sans-serif">
 <div style="font-weight:900;font-size:150px;letter-spacing:.06em;line-height:1;background:linear-gradient(180deg,#FFE28C 0%,#F6C445 40%,#D6961E 70%,#FFD66E 100%);-webkit-background-clip:text;color:transparent;filter:drop-shadow(0 3px 0 #9A6A10) drop-shadow(0 6px 0 #7A520A) drop-shadow(0 14px 18px ${dark?'#000a':'#0004'})">GOLDMAN</div>
 <div style="font-weight:800;font-size:44px;letter-spacing:.2em;margin-top:18px;color:${dark?'#FFFFFF':'#17181A'}">RESOURCES <span style="color:#2BB673">&amp;</span> MANAGEMENT</div>
 <div style="display:inline-block;margin-top:22px;font-weight:800;font-size:30px;letter-spacing:.24em;color:#fff;background:linear-gradient(90deg,#2BB673,#0F7A48);padding:10px 24px;border-radius:40px">SME BUSINESS SOLUTIONS</div></div>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage();
 const shot=async(w,h,html,f,transparent)=>{await p.setViewportSize({width:w,height:h});await p.setContent(`<html><head>${font}</head><body style="margin:0;width:${w}px;height:${h}px;${transparent?'':'background:'+transparent}">${html}</body></html>`,{waitUntil:'networkidle'});await p.screenshot({path:f,omitBackground:true});};
 for(const dark of [true,false]){
  const sfx=dark?'dark':'light';
  // horizontal
  await shot(1800,620,`<div style="display:flex;align-items:center;gap:70px;height:620px;padding:0 70px">${'<img src="'+mk+'" style="height:520px">'}${word(dark)}</div>`,`/tmp/logo/goldman-logo-3d-horizontal-${sfx}.png`,false);
  // stacked
  await shot(1200,1500,`<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:1500px;text-align:center"><img src="${mk}" style="height:780px;margin-bottom:50px">${word(dark)}</div>`,`/tmp/logo/goldman-logo-3d-stacked-${sfx}.png`,false);
 }
 // app icon / profile picture
 await shot(1080,1080,`<div style="width:1080px;height:1080px;background:radial-gradient(700px 600px at 80% 0%,#F6C44566,transparent 60%),linear-gradient(150deg,#0F5C3A,#17181A);display:flex;align-items:center;justify-content:center"><img src="${mk}" style="height:740px"></div>`,'/tmp/logo/goldman-logo-3d-icon.png','#000');
 await shot(1080,1080,`<div style="width:1080px;height:1080px;display:flex;align-items:center;justify-content:center"><img src="${mk}" style="height:900px"></div>`,'/tmp/logo/goldman-logo-3d-mark.png',false);
 // board preview
 const im=f=>'data:image/png;base64,'+fs.readFileSync('/tmp/logo/'+f).toString('base64');
 await p.setViewportSize({width:1600,height:1300});
 await p.setContent(`<html><head>${font}</head><body style="margin:0;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:520px 760px;gap:0;font-family:Inter">
 <div style="background:#17181A;display:flex;align-items:center;justify-content:center"><img src="${im('goldman-logo-3d-horizontal-dark.png')}" style="width:760px"></div>
 <div style="background:#FFF8EC;display:flex;align-items:center;justify-content:center"><img src="${im('goldman-logo-3d-horizontal-light.png')}" style="width:760px"></div>
 <div style="background:#0F5C3A;display:flex;align-items:center;justify-content:center"><img src="${im('goldman-logo-3d-stacked-dark.png')}" style="height:700px"></div>
 <div style="background:#fff;display:flex;align-items:center;justify-content:center;gap:40px"><img src="${im('goldman-logo-3d-icon.png')}" style="width:300px;border-radius:50%"><img src="${im('goldman-logo-3d-icon.png')}" style="width:300px;border-radius:60px"></div></body></html>`,{waitUntil:'networkidle'});
 await p.screenshot({path:'/tmp/logo/board.png'});await b.close();})();
