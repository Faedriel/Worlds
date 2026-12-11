import * as T from 'three';
import {GLTFLoader} from './vendor/loaders/GLTFLoader.js';
import {OrbitControls} from './vendor/controls/OrbitControls.js';

const $=id=>document.getElementById(id), canvas=$('canvas'), stage=$('stage'), base=new URL('../',location.href);
const asset=p=>new URL(p,base).href, info=m=>{ $('notice').textContent=m; $('notice').hidden=!m; };
const scene=new T.Scene();scene.background=new T.Color(0x292b36);
const camera=new T.PerspectiveCamera(55,1,.01,1000), V=(...v)=>new T.Vector3(...v), clock=new T.Clock();
const gltf=new GLTFLoader(), hemi=new T.HemisphereLight(0xfffaf3,0xa49cb0,1.45),key=new T.DirectionalLight(0xffecdb,1.75),rim=new T.DirectionalLight(0xc9ddff,.8);
key.position.set(4,8,3);rim.position.set(-4,4,-3);scene.add(hemi,key,rim);
let renderer,control,worlds=[],model=null,body=null,avatarTemplate=null,mixer=null,mode='orbit',generation=0,opened=null;
let focus=V(),spawn=V(),target=V(),eye=1.55,step=1.55,extent=10,viewData={},theta=0,phi=0,pointer=null;
const keys=new Set(), held=new Set(), sphere=new T.Sphere(), forward=V(), right=V(), delta=V(), bodypos=V(),up=V(0,1,0);
function dispose(g){g.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){for(const m of [].concat(o.material)){for(const val of Object.values(m))if(val&&val.isTexture)val.dispose();m.dispose();}}});}
function initGL(){
 renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
 renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.outputColorSpace=T.SRGBColorSpace;
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1;
 control=new OrbitControls(camera,canvas);control.enableDamping=true;control.enablePan=true;
 new ResizeObserver(()=>{const w=stage.clientWidth,h=stage.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}).observe(stage);
 function draw(){const dt=Math.min(clock.getDelta(),.08);if(mode==='fly'&&model)move(dt);if(control.enabled)control.update();if(mixer)mixer.update(dt);renderer.render(scene,camera);}
 renderer.setAnimationLoop(draw);
}
function setMode(next){mode=next;document.body.classList.toggle('fly',mode==='fly');$('orbit').setAttribute('aria-pressed',String(mode==='orbit'));$('fly').setAttribute('aria-pressed',String(mode==='fly'));
 if(!control)return;
 control.enabled=mode==='orbit';keys.clear();held.clear();
 if(mode==='fly'){
  const d=camera.getWorldDirection(V());theta=Math.atan2(-d.x,-d.z);phi=Math.asin(T.MathUtils.clamp(d.y,-.995,.995));
  if(body){bodypos.copy(camera.position).addScaledVector(d,eye*2);bodypos.y=camera.position.y-eye;alignBody();}
 }else{if(body){control.target.copy(body.position);control.target.y+=eye*.8;}else{const len=Math.max(eye,camera.position.distanceTo(focus));control.target.copy(camera.position).addScaledVector(camera.getWorldDirection(V()),len);}control.update();}
 $('instructions').textContent=mode==='orbit'?'Drag to orbit. Scroll or pinch to zoom. Right-drag to pan.':'Drag to look. W A S D move. Q and E descend and rise. Hold Shift to move faster.';
}
function reset(){if(!model)return;setMode('orbit');camera.position.copy(spawn);control.target.copy(target);control.update();if(body)fitBody();}
function fitBody(){
 if(!avatarTemplate||!model)return;
 if(body){scene.remove(body);body=null;}const wrap=new T.Group();wrap.add(avatarTemplate.scene);const bb=new T.Box3().setFromObject(avatarTemplate.scene);const hh=bb.max.y-bb.min.y;if(hh<1e-6)return;
 const scale=eye*1.12/hh;wrap.scale.setScalar(scale);wrap.position.set(0,0,0);const ctr=bb.getCenter(V());avatarTemplate.scene.position.sub(V(ctr.x,bb.min.y,ctr.z));
 scene.add(wrap);body=wrap;
 const d=camera.getWorldDirection(V());bodypos.copy(camera.position).addScaledVector(d,eye*2.2);bodypos.y=camera.position.y-eye;alignBody();
 if(avatarTemplate.animations.length){mixer=new T.AnimationMixer(avatarTemplate.scene);const clip=avatarTemplate.animations.find(c=>/idle/i.test(c.name))||avatarTemplate.animations[0];mixer.clipAction(clip).play();}
}
function alignBody(){if(!body)return;body.position.copy(bodypos);body.rotation.y=theta+Math.PI;}
function move(dt){
 const k=code=>keys.has(code)||held.has(code);
 delta.set(0,0,0);forward.set(-Math.sin(theta),0,-Math.cos(theta));right.set(Math.cos(theta),0,-Math.sin(theta));
 delta.addScaledVector(forward,(k('KeyW')||k('ArrowUp')?1:0)-(k('KeyS')||k('ArrowDown')?1:0));delta.addScaledVector(right,(k('KeyD')||k('ArrowRight')?1:0)-(k('KeyA')||k('ArrowLeft')?1:0));delta.y+=(k('KeyE')?1:0)-(k('KeyQ')?1:0);
 if(delta.lengthSq()>0)delta.normalize().multiplyScalar(dt*step*(k('ShiftLeft')||k('ShiftRight')?3.5:1));
 camera.rotation.set(phi,theta,0,'YXZ');
 if(body){bodypos.add(delta);alignBody();camera.position.copy(bodypos).addScaledVector(forward,-eye*2.2);camera.position.y+=eye*1.25;}
 else camera.position.add(delta);
}
window.addEventListener('keydown',e=>{if(['SELECT','INPUT','TEXTAREA','BUTTON','SUMMARY'].includes(document.activeElement.tagName)||e.ctrlKey||e.metaKey||e.altKey)return;if(!/^((Key[WASDQE])|Arrow(Up|Down|Left|Right)|Shift(Left|Right))$/.test(e.code))return;if(mode!=='fly'){if(!/^Key[WASDQE]$/.test(e.code))return;setMode('fly');}keys.add(e.code);e.preventDefault();});
window.addEventListener('keyup',e=>keys.delete(e.code));window.addEventListener('blur',()=>{keys.clear();held.clear();pointer=null;});
canvas.addEventListener('pointerdown',e=>{canvas.focus();if(mode==='fly'){pointer=[e.pointerId,e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId);}});
canvas.addEventListener('pointermove',e=>{if(mode!=='fly'||!pointer||pointer[0]!==e.pointerId)return;theta-=(e.clientX-pointer[1])*.004;phi=T.MathUtils.clamp(phi-(e.clientY-pointer[2])*.004,-1.48,1.48);pointer=[e.pointerId,e.clientX,e.clientY];});for(const t of ['pointerup','pointercancel'])canvas.addEventListener(t,()=>pointer=null);
document.querySelectorAll('[data-key]').forEach(b=>{b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);held.add(b.dataset.key);};b.onpointerup=b.onpointercancel=()=>held.delete(b.dataset.key);});
$('orbit').onclick=()=>setMode('orbit');$('fly').onclick=()=>{setMode('fly');canvas.focus();};$('home').onclick=reset;
function chooseView(w,g){
 const box=new T.Box3().setFromObject(model);if(box.isEmpty())throw Error('The file has no visible geometry.');
 box.getBoundingSphere(sphere);extent=Math.max(.06,sphere.radius);focus.copy(sphere.center);const cfg=viewData[w.id]||w.camera;
 camera.fov=55;eye=Math.max(.08,Math.min(1.65,extent*.105));step=Math.max(eye*1.15,Math.min(12,extent*.13));
 if(cfg&&Array.isArray(cfg.position)&&Array.isArray(cfg.target)){spawn.fromArray(cfg.position);target.fromArray(cfg.target);if(cfg.fov)camera.fov=T.MathUtils.clamp(cfg.fov,30,75);}
 else if(g.cameras.length){const c=g.cameras[0];c.getWorldPosition(spawn);target.copy(spawn).addScaledVector(c.getWorldDirection(V()),Math.min(extent,Math.max(eye*1.5,focus.distanceTo(spawn))));if(c.isPerspectiveCamera)camera.fov=T.MathUtils.clamp(c.fov,30,75);}
 else{const d=extent/Math.sin(T.MathUtils.degToRad(camera.fov)*.5);spawn.copy(focus).addScaledVector(V(.72,.53,1.2).normalize(),d);target.copy(focus);}
 camera.near=Math.max(.0005,Math.min(.025,extent*.00035));camera.far=Math.max(150,extent*16,spawn.distanceTo(focus)*5);camera.updateProjectionMatrix();
 control.minDistance=Math.max(.015,extent*.0007);control.maxDistance=Math.max(extent*11,30);reset();
}
async function openWorld(id){
 const w=worlds.find(w=>w.id===id)||worlds[0];const seq=++generation;opened=w;$('world').value=w.id;key.intensity=1.75;hemi.intensity=1.45;rim.intensity=.8;
 history.replaceState(null,'',new URL('?world='+encodeURIComponent(w.id),location.href));document.title=w.title+' · Fae’s Blender Worlds';$('title').textContent=w.title;$('desc').textContent=w.description||w.desc||w.work||'';
 $('plate').src=asset(w.preview);$('plate').alt=w.title+' in the original artwork lighting';$('original').href=asset(w.preview);
 $('download').href=asset(w.file);$('download').setAttribute('download','');$('count').textContent='';info('Opening '+w.title+'…');
 if(model){scene.remove(model);dispose(model);model=null;}if(body){scene.remove(body);body=null;}
 if(!renderer){info('3D needs WebGL 2 in this browser. The preview and GLB download are still available.');return;}
 try{
 const g=await gltf.loadAsync(asset(w.file),e=>{if(seq===generation&&e.lengthComputable)info('Loading '+Math.round(e.loaded/e.total*100)+'%');});if(seq!==generation){dispose(g.scene);return;}
 model=g.scene;scene.add(model);let num=0,lights=0;model.traverse(o=>{if(o.isMesh)num++;if(o.isLight)lights++;});if(lights){key.intensity=.78;hemi.intensity=1.0;rim.intensity=.4;}
 chooseView(w,g);if(avatarTemplate)fitBody();$('count').textContent=num.toLocaleString()+' MESH'+(num===1?'':'ES');info('');
 }catch(e){if(seq===generation){console.error(e);info('Could not display this GLB. The original preview and download are still available.');}}
}
$('avatar').onchange=async e=>{const f=e.target.files[0];if(!f)return;const note=$('avatarNote');note.textContent='Opening the local model…';
 try{if(!f.name.toLowerCase().endsWith('.glb')||f.size>60e6)throw Error('Choose a self-contained GLB smaller than 60 MB.');const manager=new T.LoadingManager();manager.setURLModifier(u=>{if(/^data:|^blob:/.test(u))return u;throw Error('A self-contained file is required.');});
 const g=await new GLTFLoader(manager).parseAsync(await f.arrayBuffer(),'');removeBody();avatarTemplate=g;fitBody();setMode('fly');$('removeAvatar').hidden=false;note.textContent=f.name+' · private to this tab.';
 }catch(err){note.textContent=err.message||'This avatar could not be opened.';}e.target.value='';};
function removeBody(){if(mixer)mixer.stopAllAction();mixer=null;if(body)scene.remove(body);if(avatarTemplate)dispose(avatarTemplate.scene);body=null;avatarTemplate=null;$('removeAvatar').hidden=true;$('avatarNote').textContent='';}
$('removeAvatar').onclick=removeBody;
async function start(){
 try{initGL();}catch(err){console.warn(err);}
 try{const [r,v]=await Promise.all([fetch(asset('catalog.json')),fetch(new URL('views.json',location.href)).then(x=>x.ok?x.json():{}).catch(()=>({}))]);viewData=v;if(!r.ok)throw Error('Missing catalog');const c=await r.json();worlds=(Array.isArray(c)?c:c.worlds).filter(w=>w.file&&w.preview&&w.id);if(!worlds.length)throw Error('No downloadable worlds');$('world').replaceChildren(...worlds.map(w=>new Option(w.title,w.id)));$('world').disabled=false;$('world').onchange=()=>openWorld($('world').value);await openWorld(new URLSearchParams(location.search).get('world'));
 }catch(err){console.error(err);info(location.protocol==='file:'?'Serve the repository over local HTTP to open its scenes.':'The atlas could not be loaded. Reload the page or open the repository catalog.');}
}start();
