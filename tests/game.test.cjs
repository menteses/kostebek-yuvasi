const test=require('node:test'), assert=require('node:assert/strict'), fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8').split('<script>')[1].split('</script>')[0];
function game(reduced=false){
 const handlers={},docHandlers={},nodes=new Map(),images=[],perf={draws:0,sprites:[]};
 const gradient={addColorStop(){}};
 const canvas=new Proxy({createLinearGradient:()=>gradient,createRadialGradient:()=>gradient,clearRect:()=>perf.draws++,drawImage:(im,x)=>{if(im.src)perf.sprites.push([im.src,x])}},{get:(o,k)=>k in o?o[k]:()=>{},set:(o,k,v)=>(o[k]=v,true)});
 function node(id){if(!nodes.has(id))nodes.set(id,{id,clientWidth:360,width:360,height:425,hidden:['map','dlg','card','joy'].includes(id),dataset:{},style:{setProperty(){}},classList:{toggle(){}},firstChild:{style:{}},events:{},getContext:()=>canvas,getBoundingClientRect:()=>({top:0,left:0,width:360,height:425}),setAttribute(){},focus(){},addEventListener(k,f){this.events[k]=f},setPointerCapture(id){this.capture=id},hasPointerCapture(id){return this.capture===id},releasePointerCapture(){this.capture=null}});return nodes.get(id)}
 const document={getElementById:node,createElement:()=>node(Symbol()),querySelectorAll:()=>[],hidden:false,addEventListener:(k,f)=>docHandlers[k]=f},storage={};
 const context={window:{},document,navigator:{},localStorage:{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v},Image:class{constructor(){this.naturalWidth=2048;this.naturalHeight=256;images.push(this)}},Path2D:class{moveTo(){} lineTo(){} closePath(){} ellipse(){} quadraticCurveTo(){}},matchMedia:()=>({matches:reduced}),requestAnimationFrame(){},setInterval(){},devicePixelRatio:1,innerHeight:844,ResizeObserver:class{observe(){}},addEventListener:(k,f)=>handlers[k]=f};
 vm.createContext(context);
 vm.runInContext(source.replace('/*T*/',"window.api={LV,load,show,moveMole,step,flow,update,draw,frame,steer,molePose,openDlg,closeDlg,state:()=>({lv,state,dir,pointerId,mole,kids,rocks,foes,wet,G,digs,worms,stars,lives,pick,pow,paused})};"),context);
 images.forEach(im=>{if(im.src?.includes("mole-vertical"))im.naturalWidth=512;im.onload?.()});
 const api=context.window.api,state=()=>JSON.parse(JSON.stringify(api.state()));
 function pointer(type,id,x,y){node('play').events[type]({pointerId:id,pointerType:'touch',button:0,clientX:x,clientY:y,target:{closest:()=>null},preventDefault(){}})}
 function key(type,code){handlers[type]({code,preventDefault(){}})}
 return{api,state,pointer,key,handlers,docHandlers,document,node,perf,storage};
}
test('all 12 levels load and render, contain a complete grid, mole, babies and home',()=>{
 const g=game();assert.equal(g.api.LV.length,12);
 for(let i=0;i<12;i++){const l=g.api.LV[i],rows=l.m.split('\n');assert.equal(rows.length,13);assert(rows.every(r=>r.length===11));assert.equal(l.m.split('M').length-1,1);assert.equal(l.m.split('H').length-1,1);g.api.show('play',i);g.api.draw();assert.equal(g.state().G.length,143);assert(g.state().kids.length>0)}
});
test('pointer ownership and neutral dead zone',()=>{
 const g=game();g.api.show('play',0);
 g.pointer('pointerdown',1,100,100);g.pointer('pointerdown',2,200,200);g.pointer('pointermove',2,250,200);assert.equal(g.state().pointerId,1);assert.equal(g.state().dir,null);
 g.pointer('pointermove',1,122,100);assert.deepEqual(g.state().dir,[1,0]);g.pointer('pointerup',2,250,200);assert.deepEqual(g.state().dir,[1,0]);g.pointer('pointermove',1,104,100);assert.equal(g.state().dir,null);
 g.pointer('lostpointercapture',1,104,100);assert.equal(g.state().pointerId,null);assert(g.node('joy').hidden);
});
test('cancel, blur, menu and reset clear motion and ignore stale events',()=>{
 const g=game();g.api.show('play',0);
 for(const cancel of [()=>g.pointer('pointercancel',1,140,100),()=>g.handlers.blur(),()=>g.api.openDlg(true),()=>g.api.load(0)]){
  g.api.closeDlg();g.pointer('pointerdown',1,100,100);g.pointer('pointermove',1,140,100);assert(g.state().dir);cancel();assert.equal(g.state().dir,null);assert.equal(g.state().pointerId,null);g.pointer('pointermove',1,180,100);assert.equal(g.state().dir,null)}
});
test('keyboard, digging, worm collection, baby rescue and first-level completion',()=>{
 const g=game();g.api.show('play',0);
 const move=(code,n)=>{g.key('keydown',code);for(let k=0;k<n;k++)g.api.moveMole(1);g.key('keyup',code);g.api.moveMole(1)};
 move('ArrowRight',3);move('ArrowDown',2);assert.equal(g.state().worms,1);assert(g.state().digs>0);
 function go(x,y){let guard=20;while(g.state().mole.x!==x&&guard--){const d=g.state().mole.x<x?'ArrowRight':'ArrowLeft';g.key('keydown',d);g.api.moveMole(1);g.key('keyup',d);g.api.moveMole(1)}assert.equal(g.state().mole.x,x);guard=20;while(g.state().mole.y!==y&&guard--){const d=g.state().mole.y<y?'ArrowDown':'ArrowUp';g.key('keydown',d);g.api.moveMole(1);g.key('keyup',d);g.api.moveMole(1)}assert.equal(g.state().mole.y,y)}
 go(7,3);go(7,8);go(3,8);go(3,5);go(4,5);go(4,1);go(5,1);g.key('keydown','ArrowUp');g.api.moveMole(1);g.key('keyup','ArrowUp');assert.equal(g.state().state,'home');g.api.update(2);assert.equal(g.state().state,'done');assert(g.state().stars[0]&1)
});
test('water remains conserved on all boards',()=>{const g=game();for(let i=0;i<12;i++){g.api.show('play',i);const count=()=>Object.values(g.state().wet).reduce((a,b)=>a+b,0);const n=count();for(let j=0;j<12;j++)g.api.flow();assert.equal(count(),n)}});
test('gameplay begins facing down, never shows a front-facing pose, and preserves heading after stop',()=>{
 const g=game();g.api.show('play',0);assert.equal(g.state().mole.heading,2);assert.equal(g.api.molePose(null,false,false),8);assert.equal(g.api.molePose('baby',false,false),3);
 g.perf.sprites.length=0;g.api.draw();assert(g.perf.sprites.some(([src,x])=>src.includes('mole-vertical')&&x===0));assert(!g.perf.sprites.some(([src,x])=>src.includes('mole-sprites')&&x===0));
 g.key('keydown','ArrowRight');assert.equal(g.api.molePose(null,false,false),1);g.api.moveMole(1);assert.equal(g.api.molePose(null,true,false),2);g.key('keyup','ArrowRight');g.api.moveMole(1);assert.equal(g.api.molePose(null,false,false),1);
 g.perf.sprites.length=0;g.api.draw();assert(!g.perf.sprites.some(([src,x])=>src.includes('mole-sprites')&&x===0));
 const b=fs.readFileSync(path.join(__dirname,'../assets/mole-sprites.webp'));assert.equal(b.toString('ascii',8,16),'WEBPVP8X');assert(b[20]&0x10);assert.equal(b.readUIntLE(24,3)+1,2048);assert.equal(b.readUIntLE(27,3)+1,256)
});
test('all four headings persist across movement, release, neutral touch and cancellation',()=>{
 for(const reduced of [false,true]){
  const g=game(reduced);g.api.show('play',0);
  for(const [key,heading,pose] of [['ArrowRight',0,1],['ArrowDown',2,8],['ArrowUp',3,9],['ArrowLeft',1,1]]){
   g.key('keydown',key);assert.equal(g.state().mole.heading,heading);g.api.moveMole(1);g.key('keyup',key);g.api.moveMole(1);
   assert.equal(g.state().mole.heading,heading);assert.equal(g.api.molePose(null,false,false),pose);
   g.pointer('pointerdown',1,100,100);g.pointer('pointercancel',1,100,100);assert.equal(g.api.molePose(null,false,false),pose);
   if(pose>=8){g.perf.sprites.length=0;g.api.draw();assert(g.perf.sprites.some(([src,x])=>src.includes('mole-vertical')&&x===(pose-8)*256))}
  }
 }
 const b=fs.readFileSync(path.join(__dirname,'../assets/mole-vertical.webp'));assert.equal(b.toString('ascii',8,16),'WEBPVP8X');assert(b[20]&0x10);assert.equal(b.readUIntLE(24,3)+1,512);assert.equal(b.readUIntLE(27,3)+1,256)
});
test('a queued direction cannot turn the mole before its current tile movement finishes',()=>{
 const g=game();g.api.show('play',0);g.key('keydown','ArrowDown');g.api.moveMole(0);assert.equal(g.state().mole.heading,2);
 g.key('keydown','ArrowRight');assert.equal(g.state().mole.heading,2);g.api.moveMole(.05);assert.equal(g.state().mole.heading,2);
 g.api.moveMole(1);assert.equal(g.state().mole.heading,0);g.key('keyup','ArrowDown');g.key('keyup','ArrowRight');
 assert.equal(g.state().mole.heading,0)
});
test('paused frame does not advance simulation or continually redraw',()=>{const g=game();g.api.show('play',0);g.api.frame(100);g.api.openDlg(true);const p=g.perf.draws,b=g.state();g.api.frame(120);g.api.frame(140);assert.deepEqual(g.state(),b);assert.equal(g.perf.draws,p)});
