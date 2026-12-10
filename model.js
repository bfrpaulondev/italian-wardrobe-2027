// -.-.-.- Three-dimensional stylized mannequin
try{
const T=await import('https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js');
const canvas=document.getElementById('model'),viewport=document.getElementById('viewport');
const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true});renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));renderer.setClearColor(0x000000,0);renderer.shadowMap.enabled=true;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.outputColorSpace=T.SRGBColorSpace;
const scene=new T.Scene(),camera=new T.PerspectiveCamera(36,1,.1,60);camera.position.set(0,2.1,7.8);camera.lookAt(0,1.74,0);
scene.add(new T.HemisphereLight(0xfff4e3,0x71675a,2.6));const key=new T.DirectionalLight(0xffffff,3.0);key.position.set(3,5,4);scene.add(key);const fill=new T.DirectionalLight(0xc9d7e5,1.2);fill.position.set(-4,3,-2);scene.add(fill);
const group=new T.Group();scene.add(group);let target=group,body=null,focus=1.74,local=null;const original=new T.TextureLoader().load("assets/avatar-face.webp",()=>rebuild(window.wardrobe.getState()));original.colorSpace=T.SRGBColorSpace;
const fabric=document.createElement('canvas');fabric.width=fabric.height=64;const fc=fabric.getContext('2d');fc.fillStyle='#888';fc.fillRect(0,0,64,64);for(let i=0;i<64;i+=2){fc.strokeStyle='#999';fc.beginPath();fc.moveTo(i,0);fc.lineTo(i,64);fc.stroke();fc.strokeStyle='#777';fc.beginPath();fc.moveTo(0,i);fc.lineTo(64,i);fc.stroke()}const weave=new T.CanvasTexture(fabric);weave.wrapS=weave.wrapT=T.RepeatWrapping;weave.repeat.set(10,10);let fabrics=new Set();const mat=(c,metal=0)=>new T.MeshStandardMaterial({color:c,roughness:fabrics.has(c)?.91:.72,metalness:metal,side:T.DoubleSide,...(fabrics.has(c)?{bumpMap:weave,bumpScale:.006}:{})});
const make=(g,c,x,y,z,sx=1,sy=1,sz=1,metal=0)=>{const m=new T.Mesh(g,mat(c,metal));m.position.set(x,y,z);m.scale.set(sx,sy,sz);target.add(m);return m};
const ball=(c,x,y,z,sx,sy,sz)=>make(new T.SphereGeometry(1,24,16),c,x,y,z,sx,sy,sz);
const tube=(c,x,y,z,r1,r2,h,sx=1,sz=1,start=0,len=Math.PI*2)=>make(new T.CylinderGeometry(r1,r2,h,32,1,true,start,len),c,x,y,z,sx,1,sz);
const box=(c,x,y,z,w,h,d)=>make(new T.BoxGeometry(w,h,d),c,x,y,z);
function limb(c,a,b,r1,r2,depth=1){const va=new T.Vector3(...a),vb=new T.Vector3(...b),mid=va.clone().add(vb).multiplyScalar(.5);const mesh=make(new T.CylinderGeometry(r1,r2,va.distanceTo(vb),20),c,mid.x,mid.y,mid.z,1,1,depth);mesh.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),va.sub(vb).normalize());return mesh}
function shape(c,pts,z){const s=new T.Shape();pts.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();return make(new T.ShapeGeometry(s),c,0,0,z)}
function shell(c,rings,x0=0){const v=[],uv=[],ix=[],n=48;for(let k=0;k<rings.length;k++){let [y,rx,rz,g=0]=rings[k];for(let i=0;i<=n;i++){let u=i/n,a=g+(Math.PI*2-2*g)*u,fold=1+.009*Math.sin(a*7+k*.6);v.push(x0+rx*Math.sin(a)*fold,y,rz*Math.cos(a)*fold);uv.push(u,k/(rings.length-1))}}for(let k=0;k<rings.length-1;k++)for(let i=0;i<n;i++){let a=k*(n+1)+i,b=a+n+1;ix.push(a,b,a+1,b,b+1,a+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return make(g,c,0,0,0)}
function seam(c,pts,r=.005){const curve=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)));return make(new T.TubeGeometry(curve,Math.max(8,pts.length*5),r,5,false),new T.Color(c).multiplyScalar(.69),0,0,0)}
function photoFace(texture){const g=new T.PlaneGeometry(.53,.815,32,40),p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i);p.setXYZ(i,x,y,.26*Math.sqrt(Math.max(.02,1-(x/.28)**2-(y/.42)**2))+.075)}g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshBasicMaterial({map:texture,transparent:true,alphaTest:.02,depthWrite:false,toneMapped:false}));m.position.y=3.085;m.renderOrder=10;target.add(m)}
function bodySettings(){if(body)body.scale.set(+document.getElementById('bodyWidth').value/100,1,+document.getElementById('bodyDepth').value/100);const l=document.getElementById('lightMode').value;key.color.set(l==='warm'?0xffd5aa:l==='cool'?0xd5e7ff:0xffffff);fill.color.set(l==='warm'?0xfff0d7:l==='cool'?0xc2dcff:0xffffff)}
function rebuild({look:l,acc:a}){
while(group.children.length){const m=group.children[0];group.remove(m);m.traverse(o=>{o.geometry?.dispose();o.material?.dispose()})}body=new T.Group();group.add(body);target=body;
const coat=l.c.hex,top=l.t.hex,pants=l.p.hex,skin='#bd906e',black='#1b1a1b',short=l.c.id===3;
fabrics=new Set([coat,top,pants]);for(const sign of [-1,1]){let x=sign*.23;shell(pants,[[.28,.153,.139],[.4,.155,.145],[.75,.174,.15],[1.04,.189,.17],[1.35,.217,.20],[1.66,.23,.22]],x);seam(pants,[[x,.31,.141],[x,.75,.154],[x,1.05,.174],[x,1.56,.223]],.004);ball(black,x,.17,.13,.175,.13,.31);box(black,x,.065,.13,.34,.06,.52);tube(black,x,.32,-.01,.15,.158,.29,1,.86);box('#343234',x+sign*.145,.31,0,.016,.185,.16)}shell(pants,[[1.54,.44,.255],[1.66,.465,.277],[1.8,.415,.26]]);shell(top,[[1.76,.403,.282],[1.94,.436,.30],[2.2,.475,.305],[2.48,.492,.295],[2.62,.39,.25],[2.73,.18,.17]]);
const high=[4,5,14].includes(l.t.id);tube(high?top:skin,0,2.77,0,.16,.19,.24,1,.9);
if([6,7,12].includes(l.t.id)){shape(top,[[-.2,2.75],[-.03,2.60],[-.16,2.51],[-.25,2.69]],.29);shape(top,[[.2,2.75],[.03,2.60],[.16,2.51],[.25,2.69]],.29);for(let y=2.53;y>2.36;y-=.07)ball('#34332e',0,y,.31,.019,.019,.012)}
if(l.t.id===8){box('#8e8779',0,2.59,.31,.018,.29,.018)}
// Open-front coat shells and sleeves, backed in three dimensions.
const hem=short?1.67:1.08;shell(coat,[[hem,short?.485:.554,short?.32:.359,.29],[hem+.05,short?.485:.55,.35,.29],[1.79,.477,.34,.30],[2.03,.473,.344,.32],[2.27,.512,.347,.35],[2.49,.536,.332,.46],[2.61,.505,.297,.59],[2.7,.35,.238,.78],[2.76,.20,.18,1.1]]);for(const s of [-1,1]){seam(coat,[[s*.155,hem+.035,.345],[s*.14,1.78,.34],[s*.165,2.12,.33],[s*.22,2.42,.303],[s*.26,2.60,.246]],.007);seam(coat,[[s*.26,1.96,.30],[s*.37,1.92,.25],[s*.43,1.90,.195]],.012)}seam(coat,[[0,2.68,-.22],[0,2.22,-.347],[0,1.82,-.34],[0,hem+.04,-.35]],.006);
for(const s of [-1,1]){
limb(coat,[s*.46,2.58,0],[s*.65,2.10,.01],.175,.145,.92);limb(coat,[s*.65,2.11,.01],[s*.62,1.70,.04],.145,.122,.94);ball(a.gloves?black:skin,s*.62,1.60,.05,.115,.16,.09);
shape(coat,[[s*.20,2.73],[s*.42,2.55],[s*.30,2.47],[s*.40,2.40],[s*.15,2.15],[s*.12,2.49]],.348);
if(!short){for(let y=2.18;y>1.55;y-=.19)if(s<0||l.c.id===2)ball('#272522',s*.18,y,.34,.031,.031,.018)}
}
if(short){box('#a79a83',-.16,2.04,.34,.018,.61,.018);box('#a79a83',.16,2.04,.34,.018,.61,.018)}
target=group;ball(skin,0,3.06,0,.26,.36,.25);ball('#242221',0,3.27,-.015,.267,.20,.25);ball('#302a26',0,2.91,.132,.229,.16,.14);ball(skin,0,3.04,.245,.051,.08,.066);for(const s of [-1,1])ball(skin,s*.255,3.06,0,.055,.092,.057);
for(const s of [-1,1]){box('#242424',s*.115,3.11,.232,.207,.10,.018);box(a.glasses?'#242424':'#a48470',s*.115,3.11,.244,.173,.068,.015);if(!a.glasses)ball('#292524',s*.115,3.11,.256,.024,.021,.012)}box('#282828',0,3.12,.25,.056,.021,.018);if(window.avatarTools?.enabled()){photoFace(local||original);if(a.glasses){for(const s of [-1,1])box('#171719',s*.115,3.13,.37,.19,.085,.025);box('#222',0,3.14,.38,.06,.02,.02)}}target=body;
if(a.belt){tube(black,0,1.76,0,.40,.40,.075,1,.69);box('#b7a481',0,1.76,.29,.105,.07,.027)}
if(a.scarf){tube('#383632',0,2.72,0,.215,.23,.15,1,.93);box('#383632',-.13,2.27,.36,.14,.86,.036)}
if(a.watch){tube('#6e6862',.62,1.74,.04,.127,.127,.055,1,.9);ball('#d7d0bc',.62,1.74,.166,.054,.054,.025)}bodySettings();target=group;
}
function resize(){const w=viewport.clientWidth,h=viewport.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
new ResizeObserver(resize).observe(viewport);resize();
const slider=document.getElementById('rotation'),zoom=document.getElementById('zoom');
function view(){group.rotation.y=+slider.value*Math.PI/180;camera.zoom=+zoom.value/100;camera.position.y=focus+.36;camera.lookAt(0,focus,0);camera.updateProjectionMatrix()}
window.addEventListener('wardrobe-view',view);window.addEventListener('wardrobe-change',e=>rebuild(e.detail));window.addEventListener('avatar-body',bodySettings);window.addEventListener('avatar-face',()=>{if(local)local.dispose();const cv=window.avatarTools.canvas();local=cv?new T.CanvasTexture(cv):null;if(local)local.colorSpace=T.SRGBColorSpace;rebuild(window.wardrobe.getState())});document.querySelectorAll('[data-pose]').forEach(b=>b.onclick=()=>{const v={front:[0,100,1.74],side:[90,100,1.74],back:[180,100,1.74],chest:[0,240,2.53],waist:[0,230,1.68],boots:[20,255,.39]}[b.dataset.pose];slider.value=v[0];zoom.value=v[1];focus=v[2];document.getElementById('mode3d').click();view()});document.getElementById('resetView').addEventListener('click',()=>{focus=1.74;view()});
let last=null;canvas.addEventListener('pointerdown',e=>{last=e.clientX;canvas.setPointerCapture(e.pointerId)});canvas.addEventListener('pointermove',e=>{if(last===null)return;slider.value=(+slider.value+(e.clientX-last)*.8+360)%360;last=e.clientX;view()});for(const ev of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(ev,()=>last=null);
canvas.addEventListener('wheel',e=>{e.preventDefault();zoom.value=Math.max(80,Math.min(270,+zoom.value-e.deltaY*.06));view()},{passive:false});
rebuild(window.wardrobe.getState());view();window.wardrobe.setReady();document.getElementById("modelStatus").textContent="Avatar com textura facial e roupa aproximada. Arrasta para rodar; usa as vistas de detalhe.";
renderer.setAnimationLoop(()=>{if(!canvas.hidden)renderer.render(scene,camera)});
}catch(e){console.warn('3D unavailable',e);window.wardrobe?.setError()}
