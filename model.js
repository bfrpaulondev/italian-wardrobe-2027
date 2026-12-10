// -.-.-.- Three-dimensional stylized mannequin
try{
const T=await import('https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js');
const canvas=document.getElementById('model'),viewport=document.getElementById('viewport');
const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true});renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));renderer.setClearColor(0x000000,0);renderer.shadowMap.enabled=true;
const scene=new T.Scene(),camera=new T.PerspectiveCamera(36,1,.1,60);camera.position.set(0,2.1,7.8);camera.lookAt(0,1.74,0);
scene.add(new T.HemisphereLight(0xfff4e3,0x71675a,2.6));const key=new T.DirectionalLight(0xffffff,3.0);key.position.set(3,5,4);scene.add(key);const fill=new T.DirectionalLight(0xc9d7e5,1.2);fill.position.set(-4,3,-2);scene.add(fill);
const group=new T.Group();scene.add(group);
const mat=(c,metal=0)=>new T.MeshStandardMaterial({color:c,roughness:.79,metalness:metal,side:T.DoubleSide});
const make=(g,c,x,y,z,sx=1,sy=1,sz=1,metal=0)=>{const m=new T.Mesh(g,mat(c,metal));m.position.set(x,y,z);m.scale.set(sx,sy,sz);group.add(m);return m};
const ball=(c,x,y,z,sx,sy,sz)=>make(new T.SphereGeometry(1,24,16),c,x,y,z,sx,sy,sz);
const tube=(c,x,y,z,r1,r2,h,sx=1,sz=1,start=0,len=Math.PI*2)=>make(new T.CylinderGeometry(r1,r2,h,32,1,true,start,len),c,x,y,z,sx,1,sz);
const box=(c,x,y,z,w,h,d)=>make(new T.BoxGeometry(w,h,d),c,x,y,z);
function limb(c,a,b,r1,r2,depth=1){const va=new T.Vector3(...a),vb=new T.Vector3(...b),mid=va.clone().add(vb).multiplyScalar(.5);const mesh=make(new T.CylinderGeometry(r1,r2,va.distanceTo(vb),20),c,mid.x,mid.y,mid.z,1,1,depth);mesh.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),va.sub(vb).normalize());return mesh}
function shape(c,pts,z){const s=new T.Shape();pts.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();return make(new T.ShapeGeometry(s),c,0,0,z)}
function rebuild({look:l,acc:a}){
while(group.children.length){const m=group.children[0];group.remove(m);m.geometry?.dispose();m.material?.dispose()}
const coat=l.c.hex,top=l.t.hex,pants=l.p.hex,skin='#bd906e',black='#1b1a1b',short=l.c.id===3;
for(const sign of [-1,1]){const x=sign*.23;limb(pants,[x,1.7,0],[x,.94,0],.245,.194,.83);limb(pants,[x,.97,0],[x,.32,0],.196,.153,.8);ball(black,x,.18,.12,.19,.15,.32);box(black,x,.07,.12,.35,.08,.54);tube(black,x,.32,0,.151,.16,.29,1,.85)}
ball(pants,0,1.68,0,.48,.29,.28);
tube(top,0,2.18,0,.48,.39,1.03,1,.63);ball(top,0,2.59,0,.49,.18,.29);
const high=[4,5,14].includes(l.t.id);tube(high?top:skin,0,2.77,0,.16,.19,.24,1,.9);
if([6,7,12].includes(l.t.id)){shape(top,[[-.2,2.75],[-.03,2.60],[-.16,2.51],[-.25,2.69]],.29);shape(top,[[.2,2.75],[.03,2.60],[.16,2.51],[.25,2.69]],.29);for(let y=2.53;y>2.36;y-=.07)ball('#34332e',0,y,.31,.019,.019,.012)}
if(l.t.id===8){box('#8e8779',0,2.59,.31,.018,.29,.018)}
// Open-front coat shells and sleeves, backed in three dimensions.
tube(coat,0,2.30,0,.51,.44,.86,1,.69,.32,Math.PI*2-.64);
tube(coat,0,short?1.83:1.51,0,.44,short?.48:.54,short?.28:.91,1,.71,.37,Math.PI*2-.74);
for(const s of [-1,1]){
limb(coat,[s*.46,2.58,0],[s*.65,2.10,.01],.175,.145,.92);limb(coat,[s*.65,2.11,.01],[s*.62,1.70,.04],.145,.122,.94);ball(a.gloves?black:skin,s*.62,1.60,.05,.115,.16,.09);
shape(coat,[[s*.23,2.72],[s*.46,2.55],[s*.34,2.37],[s*.12,2.50]],.35);
if(!short){for(let y=2.18;y>1.55;y-=.19)if(s<0||l.c.id===2)ball('#272522',s*.18,y,.34,.031,.031,.018)}
}
if(short){box('#a79a83',-.16,2.04,.34,.018,.61,.018);box('#a79a83',.16,2.04,.34,.018,.61,.018)}
ball(skin,0,3.06,0,.26,.36,.25);ball('#242221',0,3.27,-.015,.267,.20,.25);ball('#302a26',0,2.91,.132,.229,.16,.14);ball(skin,0,3.04,.245,.051,.08,.066);for(const s of [-1,1])ball(skin,s*.255,3.06,0,.055,.092,.057);
for(const s of [-1,1]){box('#242424',s*.115,3.11,.232,.207,.10,.018);box(a.glasses?'#242424':'#a48470',s*.115,3.11,.244,.173,.068,.015);if(!a.glasses)ball('#292524',s*.115,3.11,.256,.024,.021,.012)}box('#282828',0,3.12,.25,.056,.021,.018);
if(a.belt){tube(black,0,1.76,0,.40,.40,.075,1,.69);box('#b7a481',0,1.76,.29,.105,.07,.027)}
if(a.scarf){tube('#383632',0,2.72,0,.215,.23,.15,1,.93);box('#383632',-.13,2.27,.36,.14,.86,.036)}
if(a.watch){tube('#6e6862',.62,1.74,.04,.127,.127,.055,1,.9);ball('#d7d0bc',.62,1.74,.166,.054,.054,.025)}
}
function resize(){const w=viewport.clientWidth,h=viewport.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
new ResizeObserver(resize).observe(viewport);resize();
const slider=document.getElementById('rotation'),zoom=document.getElementById('zoom');
function view(){group.rotation.y=+slider.value*Math.PI/180;camera.zoom=+zoom.value/100;camera.updateProjectionMatrix()}
window.addEventListener('wardrobe-view',view);window.addEventListener('wardrobe-change',e=>rebuild(e.detail));
let last=null;canvas.addEventListener('pointerdown',e=>{last=e.clientX;canvas.setPointerCapture(e.pointerId)});canvas.addEventListener('pointermove',e=>{if(last===null)return;slider.value=(+slider.value+(e.clientX-last)*.8+360)%360;last=e.clientX;view()});for(const ev of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(ev,()=>last=null);
canvas.addEventListener('wheel',e=>{e.preventDefault();zoom.value=Math.max(80,Math.min(145,+zoom.value-e.deltaY*.06));view()},{passive:false});
rebuild(window.wardrobe.getState());view();window.wardrobe.setReady();
renderer.setAnimationLoop(()=>{if(!canvas.hidden)renderer.render(scene,camera)});
}catch(e){console.warn('3D unavailable',e);window.wardrobe?.setError()}
