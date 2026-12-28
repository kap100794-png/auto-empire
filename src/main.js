import { Engine, Scene, ArcRotateCamera, Vector3, HemisphericLight, DirectionalLight, MeshBuilder, StandardMaterial, Color3, Color4, PBRMaterial, ShadowGenerator, SceneLoader, TransformNode } from "@babylonjs/core";
import "@babylonjs/loaders";
import "./style.css";
const canvas=document.getElementById("garage3d");
const engine=new Engine(canvas,true,{preserveDrawingBuffer:true,stencil:true,antialias:true});
const scene=new Scene(engine); scene.clearColor=new Color4(0.025,0.04,0.06,1);
const camera=new ArcRotateCamera("camera",-Math.PI/2.1,1.18,8.9,new Vector3(0,.95,0),scene); camera.lowerRadiusLimit=7;camera.upperRadiusLimit=13;camera.wheelPrecision=70;camera.attachControl(canvas,true);camera.inputs.removeByType("ArcRotateCameraPointersInput");camera.panningSensibility=0;
const hemi=new HemisphericLight("ambient",new Vector3(0,1,0),scene);hemi.intensity=.82;
const key=new DirectionalLight("key",new Vector3(-.5,-1,.4),scene);key.position=new Vector3(-4,8,-4);key.intensity=2.4;
const fill=new DirectionalLight("rim",new Vector3(1,-.4,-1),scene);fill.intensity=1.35;fill.diffuse=new Color3(.16,.48,.8);
const shadows=new ShadowGenerator(2048,key);shadows.useBlurExponentialShadowMap=true;shadows.blurKernel=28;
function mat(name,color,metal=0,rough=.45){const m=new PBRMaterial(name,scene);m.albedoColor=Color3.FromHexString(color);m.metallic=metal;m.roughness=rough;return m;}
const floorMat=mat("polished concrete","#18232b",.25,.36),wallMat=mat("garage wall","#101a23",.2,.7),chrome=mat("brushed steel","#9aa8ad",.85,.22),gold=mat("warm accent","#c79b52",.72,.25),black=mat("dark metal","#080b0f",.2,.7);
const floor=MeshBuilder.CreateGround("floor",{width:24,height:18},scene);floor.position.y=-.035;floor.material=floorMat;floor.receiveShadows=true;
function box(name,w,h,d,pos,material){const m=MeshBuilder.CreateBox(name,{width:w,height:h,depth:d},scene);m.position=pos;m.material=material;return m;}
for(const x of [-7,7]){box("garage pillar",.35,5,.45,new Vector3(x,2.45,-4),black);box("vertical warm light",.055,3.8,.07,new Vector3(x,2.7,-3.73),gold);}
const wall=box("back wall",16,5,.25,new Vector3(0,2.45,-5),wallMat);wall.receiveShadows=true;
for(let x=-5;x<=5;x+=2.5)box("wall rib",.035,4.7,.06,new Vector3(x,2.4,-4.82),chrome);
box("ceiling light",8,.04,.5,new Vector3(0,4.85,-1),mat("ceiling diffuser","#d4e4ee",.1,.2));
const shadowDisc=MeshBuilder.CreateDisc("soft car shadow",{radius:2.35,tessellation:64},scene);shadowDisc.rotation.x=Math.PI/2;shadowDisc.position.set(0,.008,0);shadowDisc.scaling.y=.52;const shadowMat=new StandardMaterial("shadow material",scene);shadowMat.diffuseColor=new Color3(.005,.008,.012);shadowMat.alpha=.36;shadowMat.disableLighting=true;shadowDisc.material=shadowMat;
const toast=document.getElementById("toast");let toastTimer;function notify(msg){toast.textContent=msg;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2400);}
async function loadCarModel(){
  try {
    const imported=await SceneLoader.ImportMeshAsync("", "/models/", "1980s-boxy-sedan.glb", scene);
    const carRoot=new TransformNode("car display root",scene);
    imported.meshes.filter(m=>!m.parent).forEach(m=>m.parent=carRoot);
    carRoot.scaling.setAll(2.18);
    carRoot.rotation.y=Math.PI/2;
    carRoot.position.y=.08;
    imported.meshes.forEach(m=>{if(m.getTotalVertices&&m.getTotalVertices()>0){shadows.addShadowCaster(m);m.receiveShadows=true;}});
  } catch(error) {
    console.error("Car model failed to load",error);
    notify("Не удалось загрузить 3D-модель автомобиля");
  }
}
loadCarModel();
engine.runRenderLoop(()=>scene.render());window.addEventListener("resize",()=>engine.resize());
document.querySelectorAll("[data-action]").forEach(b=>b.addEventListener("click",()=>notify(({inspect:"Осмотр автомобиля — следующий этап разработки",repair:"Сначала нужно провести диагностику",parts:"Каталог запчастей появится в следующем этапе"})[b.dataset.action])));
document.querySelectorAll("[data-tab]").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll("[data-tab]").forEach(x=>x.classList.remove("active"));b.classList.add("active");if(b.dataset.tab!=="garage")notify("Раздел «"+b.innerText.trim()+"» готовится к разработке");}));
