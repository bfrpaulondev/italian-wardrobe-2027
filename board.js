// -.-.-.- Photographic mannequin board. Source poses are not reconstructed geometry.
(()=>{const $=id=>document.getElementById(id);if(!$('mannequinBoard')||!window.wardrobe)return;
const names=['Frente','3/4 frente','Lateral','3/4 costas','Costas'],degrees=[0,45,90,135,180];
let mode='look',angle=-1,pinned=null,atlas=null,base=null,generation=0;const cache=new Map();
const sourceUrls={base:'assets/mannequin-base.webp',atlas:'assets/studio-atlas.webp'};
const borders=[0,318,623,912,1214,1536];
const topMasks=[
[[[150,75],[194,79],[193,214],[154,214]],[[468,75],[502,76],[520,213],[492,213]],[[752,66],[792,76],[790,91],[754,87]],[[1039,65],[1092,73],[1095,85],[1040,80]],[[1329,65],[1392,67],[1395,81],[1326,82]]],
[[[153,584],[195,585],[191,725],[152,725]],[[470,585],[504,584],[521,720],[495,723]],[[752,577],[789,584],[790,600],[754,594]],[[1038,575],[1090,582],[1097,596],[1037,591]],[[1326,574],[1391,578],[1393,592],[1327,592]]]
];
const pantMasks=[
[[[144,221],[202,222],[198,348],[229,349],[229,460],[199,469],[178,360],[160,469],[122,465],[120,350],[144,348]],[[489,220],[521,218],[527,344],[529,464],[505,468],[479,357],[466,468],[427,461],[425,346],[487,344]],[[734,340],[817,340],[812,468],[743,468]],[[1014,340],[1106,342],[1114,467],[1013,469]],[[1307,340],[1426,342],[1423,472],[1308,472]]],
[[[125,738],[227,738],[231,971],[200,974],[177,832],[155,974],[121,970]],[[431,737],[537,732],[529,970],[505,974],[477,844],[465,974],[427,970]],[[733,746],[813,742],[809,971],[740,973]],[[1012,741],[1115,740],[1113,974],[1013,974]],[[1302,744],[1432,744],[1427,974],[1307,974]]]
];
const coatMasks=[
[[[114,105],[151,87],[193,87],[242,102],[258,193],[253,254],[232,256],[230,348],[113,350],[120,262],[97,256],[96,191]],[[429,103],[465,85],[505,85],[536,111],[559,244],[541,255],[538,346],[419,346],[421,258],[410,240]],[[741,89],[780,74],[812,92],[820,344],[722,345],[723,246],[728,150]],[[1034,91],[1070,77],[1106,91],[1138,251],[1122,265],[1122,345],[1008,345],[1006,182]],[[1300,106],[1332,80],[1390,80],[1432,107],[1448,261],[1433,266],[1433,349],[1305,350],[1301,265],[1288,260]]],
[]
];
function inside(x,y,poly){let inP=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])inP=!inP}return inP}
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)), clamp=n=>Math.max(0,Math.min(255,n));
function renderLook(l,i){const key=l.id+'-'+i;if(cache.has(key))return cache.get(key);if(!atlas)return null;
const row=l.c.id===3?1:0,sx=atlas.naturalWidth/1536,sy=atlas.naturalHeight/1024;
const left=borders[i],right=borders[i+1],w=Math.round((right-left)*sx),h=Math.round(512*sy),cv=document.createElement('canvas');cv.width=w;cv.height=h;const ctx=cv.getContext('2d',{willReadFrequently:true});ctx.drawImage(atlas,left*sx,row*512*sy,(right-left)*sx,512*sy,0,0,w,h);
const im=ctx.getImageData(0,0,w,h),d=im.data,tcol=rgb(l.t.hex),pcol=rgb(l.p.hex),ccol=rgb(l.c.hex);
for(let y=0;y<h;y++)for(let x=0;x<w;x++){let k=(y*w+x)*4,r=d[k],g=d[k+1],b=d[k+2],lum=.2126*r+.7152*g+.0722*b,xx=left+(x+.5)/w*(right-left),yy=row*512+(y+.5)/h*512,change=null;
if(l.t.id!==5&&inside(xx,yy,topMasks[row][i])&&lum>92&&Math.max(r,g,b)-Math.min(r,g,b)<65)change=[tcol,180,.46];
else if(l.p.id!==10&&inside(xx,yy,pantMasks[row][i])&&lum<155&&Math.max(r,g,b)-Math.min(r,g,b)<48)change=[pcol,82,.70];
else if(l.c.id===2&&inside(xx,yy,coatMasks[0][i])&&r-b>12&&r-g>3&&lum>35&&lum<205)change=[ccol,120,.50];
if(change){const [t,ref,scale]=change;for(let q=0;q<3;q++)d[k+q]=clamp(t[q]+(lum-ref)*scale)}}
ctx.putImageData(im,0,0);cache.set(key,cv);return cv;}
function renderBase(i){if(!base)return null;const full=base.naturalWidth/base.naturalHeight<2,sy=full?base.naturalHeight*160/1152:0,sh=full?base.naturalHeight*900/1152:base.naturalHeight;const bounds=[0,.197,.395,.59,.79,1],w=base.naturalWidth*(bounds[i+1]-bounds[i]);const cv=document.createElement('canvas');cv.width=Math.round(w);cv.height=Math.round(sh);cv.getContext('2d').drawImage(base,base.naturalWidth*bounds[i],sy,w,sh,0,0,cv.width,cv.height);return cv}
function cloneCanvas(src){const cv=document.createElement('canvas');cv.width=src.width;cv.height=src.height;cv.getContext('2d').drawImage(src,0,0);return cv}
function display(host,l,useBase=false){host.replaceChildren();host.classList.toggle('single',angle!==-1);for(const i of angle===-1?[0,1,2,3,4]:[angle]){const src=useBase?renderBase(i):renderLook(l,i);if(!src)continue;const b=document.createElement('button');b.type='button';b.className='boardview';b.setAttribute('aria-label','Ampliar '+names[i]);const cv=cloneCanvas(src);b.append(cv);const span=document.createElement('span'),num=document.createElement('span');num.className='viewnum';num.textContent=degrees[i]+'°';span.append(num,document.createTextNode(names[i]));b.append(span);b.onclick=()=>{$('boardDialogTitle').textContent=(useBase?'Modelo-base':'Look '+String(l.id).padStart(2,'0'))+' · '+names[i];$('boardDialogImage').replaceChildren(cloneCanvas(src));const dlg=$('boardDialog');if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','')};host.append(b)}if(!host.childElementCount)host.textContent='Referência indisponível. Importa uma prancha para esta vista.'}
function current(){return window.wardrobe.getState().look}
function refresh(){const l=current();$('boardTitle').textContent='Look '+String(l.id).padStart(2,'0')+' · '+l.c.color+' / '+l.t.color+' / '+l.p.color;$('boardSwatches').innerHTML=[l.c,l.t,l.p,l.shoe].map(p=>'<span class="swatch" style="background:'+p.hex+'" title="'+p.name+'"></span>').join('');for(const [id,p] of [['boardCoat',l.c],['boardTop',l.t],['boardPants',l.p]])$(id).value=p.id;
if(mode==='mesh')return;display($('boardViews'),l,mode==='base');$('boardComparison').hidden=!pinned||mode!=='look';$('boardPin').disabled=mode!=='look'||!atlas;$('boardClear').hidden=!pinned||mode!=='look';
if(pinned&&mode==='look'){$('boardCompareTitle').textContent='Comparação · Look '+String(pinned.id).padStart(2,'0')+' · '+pinned.c.color+' / '+pinned.t.color+' / '+pinned.p.color;display($('boardCompareViews'),pinned)}
$('boardNote').textContent=mode==='base'?'Prancha de referência enviada por ti, recortada em cinco vistas e sem alteração das cores.':'Pré-visualização fotográfica gerada: as cores das 63 combinações são simuladas sobre duas silhuetas (sobretudo e casaco curto). Golas, botões, tecidos, acessórios e caimento podem não corresponder ao artigo real. Usa o modo 3D para explorar a forma aproximada.'}
function setMode(m){mode=m;document.querySelectorAll('[data-board-mode]').forEach(b=>{b.classList.toggle('active',b.dataset.boardMode===m);b.setAttribute('aria-pressed',String(b.dataset.boardMode===m))});$('boardPhotos').hidden=m==='mesh';$('boardMeshHint').hidden=m!=='mesh';document.querySelector('.studio').classList.toggle('board-photo-mode',m!=='mesh');if(m==='mesh'){$('mode3d').click();window.dispatchEvent(new Event('resize'))}refresh()}
for(const [a,b] of [['boardCoat','coat'],['boardTop','topChoice'],['boardPants','pants']]){$(a).innerHTML=$(b).innerHTML;$(a).onchange=()=>{$(b).value=$(a).value;$(b).dispatchEvent(new Event('change'))}}
$('boardPrev').onclick=()=>$('prev').click();$('boardNext').onclick=()=>$('next').click();
document.querySelectorAll('[data-board-mode]').forEach(b=>b.onclick=()=>setMode(b.dataset.boardMode));document.querySelectorAll('[data-board-angle]').forEach(b=>b.onclick=()=>{angle=+b.dataset.boardAngle;document.querySelectorAll('[data-board-angle]').forEach(e=>{e.classList.toggle('active',e===b);e.setAttribute('aria-pressed',String(e===b))});refresh()});
$('boardPin').onclick=()=>{pinned=current();refresh()};$('boardClear').onclick=()=>{pinned=null;refresh()};$('boardDialogClose').onclick=()=>{const d=$('boardDialog');if(d.close)d.close();else d.removeAttribute('open')};
function gallery(){if(!atlas||typeof looks==='undefined')return;for(const btn of $('cards').querySelectorAll('button.thumb[data-open]')){const l=looks.find(l=>l.id===+btn.dataset.open);if(!l)continue;const cv=renderLook(l,0);if(!cv)continue;const img=new Image();img.src=cv.toDataURL('image/webp',.8);img.alt='Simulação fotográfica das cores do look '+l.id;btn.replaceChildren(img)}}
new MutationObserver(gallery).observe($('cards'),{childList:true});
function setSource(kind,url,g){const im=new Image();im.onload=()=>{if(g!==generation)return;if(kind==='base'){base=im;const hero=$('heroArt');if(hero){hero.replaceChildren();const x=new Image();x.src=url;x.alt='Modelo-base pessoal em cinco vistas';hero.append(x)}}else{atlas=im;cache.clear();gallery()}refresh()};im.onerror=()=>{if(g!==generation)return;$('boardNote').textContent='Não foi possível abrir uma das referências. Importa uma imagem local.'};im.src=url}
function restore(){generation++;cache.clear();setSource('base',sourceUrls.base,generation);setSource('atlas',sourceUrls.atlas,generation)}
function upload(id,kind){$(id).onchange=e=>{const file=e.target.files[0];if(!file||!file.type.startsWith('image/'))return;const reader=new FileReader();reader.onload=()=>setSource(kind,reader.result,generation);reader.readAsDataURL(file);e.target.value=''}}
upload('boardBaseUpload','base');upload('boardAtlasUpload','atlas');$('boardRestore').onclick=restore;
window.addEventListener('wardrobe-change',refresh);restore();setMode('look');
})();