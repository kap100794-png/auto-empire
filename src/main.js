import { Engine, Scene, ArcRotateCamera, Vector3, HemisphericLight, DirectionalLight, MeshBuilder, StandardMaterial, Color3, Color4, PBRMaterial, ShadowGenerator } from "@babylonjs/core";
import "@babylonjs/loaders";
import "./style.css";
const canvas=document.getElementById("garage3d");
const engine=new Engine(canvas,true,{preserveDrawingBuffer:true,stencil:true,antialias:true});
const scene=new Scene(engine); scene.clearColor=new Color4(0.025,0.04,0.06,1);
const camera=new ArcRotateCamera("camera",-Math.PI/2.1,1.18,10.8,new Vector3(0,1.05,0),scene); camera.lowerRadiusLimit=8;camera.upperRadiusLimit=13;camera.wheelPrecision=70;camera.attachControl(canvas,true);camera.inputs.removeByType("ArcRotateCameraPointersInput");camera.panningSensibility=0;
const hemi=new HemisphericLight("ambient",new Vector3(0,1,0),scene);hemi.intensity=.7;
const key=new DirectionalLight("key",new Vector3(-.5,-1,.4),scene);key.position=new Vector3(-4,8,-4);key.intensity=2.2;
const fill=new DirectionalLight("rim",new Vector3(1,-.4,-1),scene);fill.intensity=1.1;fill.diffuse=new Color3(.16,.48,.8);
const shadows=new ShadowGenerator(1024,key);shadows.useBlurExponentialShadowMap=true;shadows.blurKernel=24;
function mat(name,color,metal=0,rough=.45){const m=new PBRMaterial(name,scene);m.albedoColor=Color3.FromHexString(color);m.metallic=metal;m.roughness=rough;return m;}
const paint=mat("deep graphite blue","#172c3c",.78,.24),black=mat("rubber","#080b0f",.05,.86),glass=mat("tinted glass","#102633",.5,.16),chrome=mat("brushed steel","#9aa8ad",.85,.22),floorMat=mat("floor","#18232b",.25,.52),gold=mat("warm accent","#c79b52",.72,.25);
function box(name,w,h,d,pos,material){const m=MeshBuilder.CreateBox(name,{width:w,height:h,depth:d},scene);m.position=pos;m.material=material;shadows.addShadowCaster(m);return m;}
function cyl(name,diam,depth,pos,material,rot){const m=MeshBuilder.CreateCylinder(name,{diameter:diam,height:depth,tessellation:48},scene);m.position=pos;if(rot)m.rotation=rot;m.material=material;shadows.addShadowCaster(m);return m;}
// Garage shell and glossy floor
const floor=MeshBuilder.CreateGround("floor",{width:24,height:18},scene);floor.position.y=-.04;floor.material=floorMat;floor.receiveShadows=true;
for(let x of [-7,7]){const pillar=box("pillar",.35,5,.45,new Vector3(x,2.45,-4),black);pillar.receiveShadows=true;box("light strip",.06,3.8,.07,new Vector3(x,2.7,-3.73),gold);}
const wall=box("back wall",16,5,.25,new Vector3(0,2.45,-5),mat("wall","#101a23",.2,.7));wall.receiveShadows=true;
for(let x=-5;x<=5;x+=2.5){const beam=box("wall rib",.035,4.7,.06,new Vector3(x,2.4,-4.82),chrome);}
const glow=box("ceiling light",8,.04,.5,new Vector3(0,4.85,-1),mat("light","#d4e4ee",.1,.2));
const car=new (class{constructor(){this.parts=[];} add(m){this.parts.push(m);return m;}})();
// Stylized classic rear-wheel-drive sedan blockout, built as real 3D meshes (not a scanned production model)
car.add(box("lower body",3.95,.62,1.72,new Vector3(0,.82,0),paint));
car.add(box("hood",1.08,.22,1.69,new Vector3(1.43,1.19,0),paint));
car.add(box("trunk",.78,.22,1.68,new Vector3(-1.55,1.18,0),paint));
car.add(box("roof",1.78,.18,1.48,new Vector3(-.05,1.91,0),paint));
for(const z of [-.72,.72]){const side=box("side window",1.65,.53,.025,new Vector3(-.08,1.58,z),glass);side.rotation.z=-.03;}
for(const x of [-.95,.98]){for(const z of [-.89,.89]){cyl("tire",.78,.27,new Vector3(x,.52,z),black,new Vector3(Math.PI/2,0,0));cyl("alloy rim",.49,.285,new Vector3(x,.52,z*1.005),chrome,new Vector3(Math.PI/2,0,0));cyl("hub",.16,.30,new Vector3(x,.52,z*1.01),gold,new Vector3(Math.PI/2,0,0));}}
for(const z of [-.61,.61]){box("headlamp",.12,.25,.07,new Vector3(2.0,1.08,z),chrome);box("tail lamp",.12,.22,.07,new Vector3(-2.0,1.1,z),mat("red lamp","#9c2020",.2,.25));}
box("front bumper",.12,.14,1.8,new Vector3(2.06,.76,0),chrome);box("rear bumper",.12,.14,1.8,new Vector3(-2.06,.76,0),chrome);
const shadow=MeshBuilder.CreateDisc("car shadow",{radius:2.3,tessellation:64},scene);shadow.rotation.x=Math.PI/2;shadow.position.set(0,.015,0);shadow.scaling.y=.52;const sm=new StandardMaterial("shadowmat",scene);sm.diffuseColor=new Color3(.005,.008,.012);sm.alpha=.42;sm.disableLighting=true;shadow.material=sm;
engine.runRenderLoop(()=>scene.render());window.addEventListener("resize",()=>engine.resize());
const toast=document.getElementById("toast");let toastTimer;function notify(msg){toast.textContent=msg;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2200);}
document.querySelectorAll("[data-action]").forEach(b=>b.addEventListener("click",()=>notify(({inspect:"Осмотр автомобиля — следующий этап разработки",repair:"Сначала нужно провести диагностику",parts:"Каталог запчастей появится в следующем этапе"})[b.dataset.action])));
document.querySelectorAll("[data-tab]").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll("[data-tab]").forEach(x=>x.classList.remove("active"));b.classList.add("active");if(b.dataset.tab!=="garage")notify("Раздел «"+b.innerText.trim()+"» готовится к разработке");}));
