import { Engine, Scene, ArcRotateCamera, Vector3, HemisphericLight, DirectionalLight, MeshBuilder, StandardMaterial, Color3, Color4, PBRMaterial, ShadowGenerator, SceneLoader, TransformNode } from "@babylonjs/core";
import "@babylonjs/loaders";
import "./style.css";

const canvas=document.getElementById("garage3d");
const engine=new Engine(canvas,true,{preserveDrawingBuffer:true,stencil:true,antialias:true, adaptToDeviceRatio:true});
const scene=new Scene(engine);
scene.clearColor=new Color4(0.018,0.03,0.045,1);
const camera=new ArcRotateCamera("camera",-Math.PI/2.1,1.22,9.4,new Vector3(0,0.9,0),scene);
camera.lowerRadiusLimit=6; camera.upperRadiusLimit=14; camera.wheelPrecision=70; camera.panningSensibility=0;
camera.attachControl(canvas,true);
const hemi=new HemisphericLight("ambient",new Vector3(0,1,0),scene); hemi.intensity=1.05;
const key=new DirectionalLight("key",new Vector3(-.5,-1,.4),scene); key.position=new Vector3(-4,8,-4); key.intensity=2.8;
const fill=new DirectionalLight("rim",new Vector3(1,-.4,-1),scene); fill.intensity=1.6; fill.diffuse=new Color3(.22,.48,.72);
const shadows=new ShadowGenerator(2048,key); shadows.useBlurExponentialShadowMap=true; shadows.blurKernel=28;
function mat(name,color,metal=0,rough=.45){const m=new PBRMaterial(name,scene);m.albedoColor=Color3.FromHexString(color);m.metallic=metal;m.roughness=rough;return m;}
const floorMat=mat("polished concrete","#26343d",.18,.38),wallMat=mat("garage wall","#101a23",.12,.78),chrome=mat("brushed steel","#9aa8ad",.82,.22),gold=mat("warm accent","#c79b52",.68,.27),black=mat("dark metal","#080b0f",.2,.7);
const floor=MeshBuilder.CreateGround("floor",{width:24,height:18},scene); floor.position.y=-.04; floor.material=floorMat; floor.receiveShadows=true;
function box(name,w,h,d,pos,material){const m=MeshBuilder.CreateBox(name,{width:w,height:h,depth:d},scene);m.position=pos;m.material=material;return m;}
for(const x of [-7,7]){box("garage pillar",.35,5,.45,new Vector3(x,2.45,-4),black);box("vertical warm light",.055,3.8,.07,new Vector3(x,2.7,-3.73),gold);}
const wall=box("back wall",16,5,.25,new Vector3(0,2.45,-5),wallMat); wall.receiveShadows=true;
for(let x=-5;x<=5;x+=2.5)box("wall rib",.035,4.7,.06,new Vector3(x,2.4,-4.82),chrome);
box("ceiling light",8,.04,.5,new Vector3(0,4.85,-1),mat("ceiling diffuser","#d4e4ee",.1,.2));
const shadowDisc=MeshBuilder.CreateDisc("soft car shadow",{radius:2.35,tessellation:64},scene);
shadowDisc.rotation.x=Math.PI/2; shadowDisc.position.set(0,.006,0); shadowDisc.scaling.y=.52;
const shadowMat=new StandardMaterial("shadow material",scene); shadowMat.diffuseColor=new Color3(.005,.008,.012); shadowMat.alpha=.36; shadowMat.disableLighting=true; shadowDisc.material=shadowMat;

const toast=document.getElementById("toast");
let toastTimer;
function notify(msg){toast.textContent=msg;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),3000);}

function makeFallbackCar(){
  const root=new TransformNode("temporary sedan fallback",scene);
  const bodyMat=mat("fallback body paint","#7e8589",.72,.28);
  const glassMat=mat("smoked glass","#172d3a",.48,.16);
  const tireMat=mat("rubber","#080a0c",.02,.92);
  const trimMat=mat("chrome trim","#aab4b8",.86,.2);
  const body=MeshBuilder.CreateBox("sedan body",{width:4.15,height:.72,depth:1.72},scene); body.position.y=.93; body.material=bodyMat; body.parent=root;
  const hood=MeshBuilder.CreateBox("long hood",{width:1.15,height:.2,depth:1.68},scene); hood.position.set(-1.48,1.35,0); hood.material=bodyMat; hood.parent=root;
  const trunk=MeshBuilder.CreateBox("trunk",{width:.85,height:.22,depth:1.68},scene); trunk.position.set(1.63,1.34,0); trunk.material=bodyMat; trunk.parent=root;
  const cabin=MeshBuilder.CreateBox("cabin",{width:1.95,height:.86,depth:1.48},scene); cabin.position.set(.03,1.72,0); cabin.material=glassMat; cabin.parent=root;
  const roof=MeshBuilder.CreateBox("roof",{width:1.5,height:.12,depth:1.45},scene); roof.position.set(.03,2.18,0); roof.material=bodyMat; roof.parent=root;
  for(const x of [-1.35,1.35]) for(const z of [-.9,.9]){
    const wheel=MeshBuilder.CreateCylinder("wheel",{diameter:.82,height:.28,tessellation:32},scene); wheel.rotation.z=Math.PI/2; wheel.position.set(x,.55,z); wheel.material=tireMat; wheel.parent=root;
    const hub=MeshBuilder.CreateCylinder("wheel hub",{diameter:.4,height:.3,tessellation:32},scene); hub.rotation.z=Math.PI/2; hub.position.set(x,.55,z); hub.material=trimMat; hub.parent=root;
  }
  root.rotation.y=-.35;
  root.getChildMeshes().forEach(m=>{shadows.addShadowCaster(m);m.receiveShadows=true;});
  return root;
}

// Показываем автомобиль сразу: экран не останется пустым при задержке загрузки GLB.
const fallbackCar=makeFallbackCar();

async function loadCarModel(){
  try{
    const imported=await Promise.race([
      SceneLoader.ImportMeshAsync("", "./models/", "1980s-boxy-sedan.glb", scene),
      new Promise((_,reject)=>setTimeout(()=>reject(new Error("Model loading timeout")),12000))
    ]);
    const visibleMeshes=imported.meshes.filter(m=>m.getTotalVertices&&m.getTotalVertices()>0);
    if(!visibleMeshes.length) throw new Error("GLB contains no visible geometry");
    const root=new TransformNode("car display root",scene);
    imported.meshes.filter(m=>!m.parent).forEach(m=>m.parent=root);
    let min=new Vector3(Infinity,Infinity,Infinity), max=new Vector3(-Infinity,-Infinity,-Infinity);
    visibleMeshes.forEach(m=>{
      m.computeWorldMatrix(true);
      const b=m.getBoundingInfo().boundingBox;
      min=Vector3.Minimize(min,b.minimumWorld);
      max=Vector3.Maximize(max,b.maximumWorld);
    });
    const size=max.subtract(min);
    const largest=Math.max(size.x,size.y,size.z);
    if(!Number.isFinite(largest)||largest<0.05) throw new Error("Invalid car model bounds");
    const scale=4.6/largest;
    const center=min.add(max).scale(.5);
    root.scaling.setAll(scale);
    root.rotation.y=Math.PI/2;
    root.position.x=-center.z*scale;
    root.position.z=center.x*scale;
    root.position.y=-min.y*scale+.04;
    root.computeWorldMatrix(true);
    visibleMeshes.forEach(m=>{
      m.setEnabled(true);
      m.isVisible=true;
      m.visibility=1;
      shadows.addShadowCaster(m);
      m.receiveShadows=true;
    });
    fallbackCar.setEnabled(false);
    camera.setTarget(new Vector3(0,1.05,0));
    camera.radius=9.4;
  }catch(error){
    console.error("Car model failed to load; keeping visible fallback",error);
    fallbackCar.setEnabled(true);
  }
}
loadCarModel();

// Принудительно запускаем первый кадр: на некоторых Android WebView WebGL
// может не обновить canvas до первого касания экрана.
let firstFrameDrawn=false;
function wakeGarage(){
  try{
    engine.resize();
    scene.render();
    firstFrameDrawn=true;
  }catch(error){console.warn("Garage first frame retry",error);}
}
engine.runRenderLoop(()=>{
  if(!engine.isDisposed) scene.render();
});
wakeGarage();
requestAnimationFrame(()=>{wakeGarage();requestAnimationFrame(wakeGarage);});
[120,350,800,1600,3000].forEach(ms=>setTimeout(wakeGarage,ms));
scene.executeWhenReady(()=>{wakeGarage();setTimeout(wakeGarage,250);});
const resizeGarage=()=>{engine.resize();wakeGarage();};
window.addEventListener("resize",resizeGarage);
window.addEventListener("orientationchange",()=>setTimeout(resizeGarage,180));
window.addEventListener("pageshow",wakeGarage);
window.addEventListener("focus",wakeGarage);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)wakeGarage();});
canvas.addEventListener("pointerdown",wakeGarage,{passive:true});
window.addEventListener("load",resizeGarage,{once:true});


document.querySelectorAll("[data-action]").forEach(b=>b.addEventListener("click",()=>notify(({inspect:"Осмотр автомобиля — следующий этап разработки",repair:"Сначала нужно провести диагностику",parts:"Каталог запчастей появится в следующем этапе"})[b.dataset.action])));
document.querySelectorAll("[data-tab]").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll("[data-tab]").forEach(x=>x.classList.remove("active"));b.classList.add("active");if(b.dataset.tab!=="garage")notify("Раздел «"+b.innerText.trim()+"» готовится к разработке");}));
