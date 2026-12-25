function editor(){const vp=$('#vp'),R=new THREE.WebGLRenderer({antialias:true});vp.prepend(R.domElement);const cv=R.domElement;cv.tabIndex=0;cv.ariaLabel='3D viewport';
const S=new THREE.Scene();S.background=new THREE.Color(0x282f46);const C=new THREE.PerspectiveCamera(40,1,.1,200);C.up.set(0,0,1);
const sun=new THREE.DirectionalLight(0xffffff,.8);sun.position.set(4,-3,6);S.add(sun,new THREE.HemisphereLight(0xffffff,0x333333,.6));
const grid=new THREE.GridHelper(20,20,0x555555,0x4a4a4a);grid.rotation.x=Math.PI/2;S.add(grid);
const axis=(v,c)=>S.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([v.clone().multiplyScalar(-10),v.clone().multiplyScalar(10)]),new THREE.LineBasicMaterial({color:c})));
axis(new THREE.Vector3(1,0,0),0xff3352);axis(new THREE.Vector3(0,1,0),0x8bdc00);
const G={Cube:()=>new THREE.BoxGeometry(2,2,2),'UV Sphere':()=>new THREE.SphereGeometry(1,32,16),Cylinder:()=>new THREE.CylinderGeometry(1,1,2,32).rotateX(Math.PI/2),Torus:()=>new THREE.TorusGeometry(1,.25,12,48),Plane:()=>new THREE.PlaneGeometry(2,2)};
let objs=[],sel=null,op=null,yaw=-.9,pitch=.5,dist=11,shade='Solid',playing=false;
const mats={Wireframe:c=>new THREE.MeshBasicMaterial({color:0x111111,wireframe:true}),Solid:()=>new THREE.MeshLambertMaterial({color:0xb4b4b4}),'Material':c=>new THREE.MeshStandardMaterial({color:c,roughness:.6}),Rendered:c=>new THREE.MeshStandardMaterial({color:c,roughness:.25,metalness:.4})};
const paint=()=>{for(const o of objs){o.material=mats[shade](o.userData.c);o.material.side=2;o.children[0].visible=o==sel;const e=$('#omode').value=='Edit Mode'&&o==sel;o.children[1].visible=e;o.children[0].material.color.set(e?0xffffff:0x52ecff)}grid.visible=shade!='Rendered'};
function add(n,from){const g=G[n](),m=new THREE.Mesh(g);let i=1,name=n;while(objs.some(o=>o.name==name))name=n+'.'+String(i++).padStart(3,'0');m.name=name;m.userData={type:n,c:from?from.userData.c:0x8b5cf6,keys:{}};
m.add(new THREE.LineSegments(new THREE.EdgesGeometry(g),new THREE.LineBasicMaterial()),new THREE.Points(g,new THREE.PointsMaterial({color:0x52ecff,size:.12})));
if(from){m.position.copy(from.position);m.position.x+=1;m.rotation.copy(from.rotation);m.scale.copy(from.scale)}S.add(m);objs.push(m);pick(m)}
function pick(o){sel=o;paint();$('#out').innerHTML='';for(const x of objs){const b=document.createElement('button');b.textContent=x.name;b.ariaPressed=x==sel;b.onclick=()=>pick(x);$('#out').append(b)}props()}
function props(){const p=$('#props');p.innerHTML=sel?['position','rotation','scale'].map(k=>['x','y','z'].map(a=>`<label class="f"><span>${k=='position'?'Location':k[0].toUpperCase()+k.slice(1)} ${a.toUpperCase()}</span><input type="number" step="${k=='rotation'?5:.1}" data-k="${k}" data-a="${a}" value="${+(sel[k][a]*(k=='rotation'?180/Math.PI:1)).toFixed(2)}"></label>`).join('')).join(''):'Nothing selected'}
$('#props').onchange=e=>{const {k,a}=e.target.dataset;sel[k][a]=+e.target.value*(k=='rotation'?Math.PI/180:1)};
const start=t=>{if(!sel)return;op={t,axis:'',x:null,o:sel.clone(false)};cv.focus();note()};
const note=()=>$('#stat').textContent=op?`${op.t} ${op.axis.toUpperCase()}: drag to adjust, click or Enter to confirm, Esc to cancel`:'';
const end=ok=>{if(!ok){sel.position.copy(op.o.position);sel.rotation.copy(op.o.rotation);sel.scale.copy(op.o.scale)}op=null;note();props()};
function transform(dx,dy){const axes=op.axis?[op.axis]:null,d=(dx-dy)/100;
if(op.t=='Move'){if(axes)sel.position[op.axis]=op.o.position[op.axis]+d*2;else{const r=new THREE.Vector3().setFromMatrixColumn(C.matrix,0),u=new THREE.Vector3().setFromMatrixColumn(C.matrix,1);sel.position.copy(op.o.position).addScaledVector(r,dx*dist/600).addScaledVector(u,-dy*dist/600)}}
else if(op.t=='Rotate'){const a=op.axis||'z';sel.rotation[a]=op.o.rotation[a]+d}
else for(const a of axes||['x','y','z'])sel.scale[a]=op.o.scale[a]*Math.max(.05,1+d)}
const pts=new Map();let moved=0,pinch=0;
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,e);moved=0;if(op)op.x=e.clientX,op.y=e.clientY};
cv.onpointermove=e=>{const p=pts.get(e.pointerId);if(op){if(!pts.size&&e.pointerType!='mouse')return;if(op.x==null)op.x=e.clientX,op.y=e.clientY;moved+=1;transform(e.clientX-op.x,e.clientY-op.y);return}if(!p)return;pts.set(e.pointerId,e);if(pts.size==2){const [a,b]=[...pts.values()],d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(pinch)dist=Math.min(40,Math.max(3,dist*pinch/d));pinch=d;moved=9;return}const dx=e.clientX-p.clientX,dy=e.clientY-p.clientY;moved+=Math.abs(dx)+Math.abs(dy);yaw-=dx/150;pitch=Math.min(1.5,Math.max(-1.5,pitch+dy/150))};
cv.onpointerup=cv.onpointercancel=e=>{pts.delete(e.pointerId);pinch=0;if(op){end(true);return}if(moved<6){const r=cv.getBoundingClientRect(),ray=new THREE.Raycaster();ray.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:1-(e.clientY-r.top)/r.height*2},C);const h=ray.intersectObjects(objs)[0];pick(h?h.object:null)}};
cv.onwheel=e=>{e.preventDefault();dist=Math.min(40,Math.max(3,dist*(1+e.deltaY/1000)))};
const del=()=>{if(sel){S.remove(sel);objs=objs.filter(o=>o!=sel);pick(null)}};
const dup=()=>{if(sel){add(sel.userData.type,sel);start('Move')}};
const key=()=>{if(sel){const f=+$('#frame').value;sel.userData.keys[f]={p:sel.position.clone(),r:sel.rotation.toArray(),s:sel.scale.clone()};$('#stat').textContent='Keyframe inserted at frame '+f}};
const seek=f=>{$('#frame').value=$('#fn').textContent=Math.round(f);for(const o of objs){const K=o.userData.keys,n=Object.keys(K).map(Number);if(!n.length)continue;const a=Math.max(...n.filter(x=>x<=f),Math.min(...n)),b=Math.min(...n.filter(x=>x>=f),Math.max(...n)),t=b>a?(f-a)/(b-a):0,A=K[a],B=K[b];o.position.lerpVectors(A.p,B.p,t);o.scale.lerpVectors(A.s,B.s,t);o.rotation.set(...[0,1,2].map(i=>A.r[i]+(B.r[i]-A.r[i])*t))}};
const act={del,dup,key,play:()=>{playing=!playing;$('[data-do=play]').textContent=playing?'Pause':'Play'}};
$('#ed').addEventListener('click',e=>act[e.target.dataset.do]?.());
$('#frame').oninput=e=>{seek(+e.target.value);props()};
$('#add').onchange=e=>{add(e.target.value);e.target.value=''};$('#omode').onchange=paint;
const btn=(to,t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;$(to).append(b);return b};
for(const t of ['Move','Rotate','Scale'])btn('#tools',t,()=>start(t));
const shading=n=>{shade=n;[...$('#shade').children].forEach(b=>b.ariaPressed=b.textContent==n);paint()};
for(const n in mats)btn('#shade',n,()=>shading(n));
const WS={Layout:['Object Mode','Solid'],Modeling:['Edit Mode','Solid'],Shading:['Object Mode','Material'],Rendering:['Object Mode','Rendered']};
for(const n in WS)btn('#ws',n,()=>{$('#omode').value=WS[n][0];shading(WS[n][1])});
cv.onkeydown=e=>{const k=e.key.toLowerCase();if(e.ctrlKey||e.metaKey)return;let used=true;
if(op){if('xyz'.includes(k)){op.axis=k;note()}else if(k=='escape')end(false);else if(k=='enter')end(true);else used=false}
else if(k=='g')start('Move');else if(k=='r')start('Rotate');else if(k=='s')start('Scale');else if(k=='a'&&e.shiftKey)$('#add').focus();else if(k=='d'&&e.shiftKey)dup();else if(k=='x'||k=='delete')del();else if(k=='i')key();else if(k==' ')act.play();else if(k=='tab'){$('#omode').selectedIndex^=1;paint()}else used=false;if(used)e.preventDefault()};
add('Cube');shading('Solid');
R.setAnimationLoop(()=>{const w=vp.clientWidth,h=vp.clientHeight;if(!w)return;R.setPixelRatio(Math.min(devicePixelRatio,2));if(cv.clientWidth!=w||cv.clientHeight!=h){R.setSize(w,h);C.aspect=w/h;C.updateProjectionMatrix()}
C.position.set(dist*Math.cos(pitch)*Math.cos(yaw),dist*Math.cos(pitch)*Math.sin(yaw),dist*Math.sin(pitch));C.lookAt(0,0,0);if(playing){seek(+$('#frame').value%250+1)}R.render(S,C)})}

editor();
