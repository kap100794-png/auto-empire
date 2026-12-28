import { Engine, Scene, ArcRotateCamera, Vector3, HemisphericLight, DirectionalLight, MeshBuilder, StandardMaterial, Color3, Color4, PBRMaterial, ShadowGenerator, SceneLoader, TransformNode } from "@babylonjs/core";
import "@babylonjs/loaders";
import "./style.css";

const canvas=document.getElementById("garage3d");
const engine=new Engine(canvas,true,{preserveDrawingBuffer:true,stencil:true,antialias:true, adaptToDeviceRatio:true});
const scene=new Scene(engine);
scene.clearColor=new Color4(0.018,0.03,0.045,1);
const camera=new ArcRotateCamera("camera",Math.PI/2.1,1.22,9.4,new Vector3(0,0.9,0),scene);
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

function makeVaz2107(){
  const root=new TransformNode("VAZ-2107 worn restoration car",scene);
  const paint=mat("faded silver VAZ paint","#777e80",.62,.42);
  const paintDark=mat("old body shadow","#4d5559",.48,.55);
  const glass=mat("old smoked glass","#142631",.38,.2);
  const rubber=mat("aged tire rubber","#080a0c",.02,.92);
  const chromeMat=mat("aged chrome","#aab2b4",.88,.24);
  const grilleMat=mat("black grille","#111719",.28,.6);
  const lamp=mat("headlight glass","#e6e2d4",.12,.18);
  const dimLamp=mat("cloudy headlight","#8b887c",.08,.42);
  const red=mat("rear lamp red","#8e1713",.16,.28);
  const amber=mat("rear indicator amber","#b56b1c",.12,.3);
  const rust=mat("surface rust","#70402a",.08,.88);
  const black=mat("rubber trim","#101416",.02,.82);
  const hub=mat("steel wheel centers","#899194",.78,.32);
  const seatMat=mat("old interior","#252a2b",.04,.8);

  function part(name,w,h,d,x,y,z,material,rotZ=0){
    const m=MeshBuilder.CreateBox(name,{width:w,height:h,depth:d},scene);
    m.position.set(x,y,z);m.rotation.z=rotZ;m.material=material;m.parent=root;return m;
  }
  function cyl(name,diam,depth,x,y,z,material,axis="x",tess=32){
    const m=MeshBuilder.CreateCylinder(name,{diameter:diam,height:depth,tessellation:tess},scene);
    if(axis==="x")m.rotation.z=Math.PI/2;
    if(axis==="z")m.rotation.x=Math.PI/2;
    m.position.set(x,y,z);m.material=material;m.parent=root;return m;
  }
  function torus(name,diam,thick,x,y,z,material){
    const m=MeshBuilder.CreateTorus(name,{diameter:diam,thickness:thick,tessellation:40},scene);
    m.position.set(x,y,z);m.material=material;m.parent=root;return m;
  }

  // Classic squared-off 2107 body, front of car points toward negative X.
  part("main lower shell",4.22,.62,1.72,0,.91,0,paint);
  part("front hood",1.24,.17,1.68,-1.47,1.31,0,paint);
  part("rear trunk lid",.86,.17,1.68,1.62,1.31,0,paint);
  part("front apron",.12,.47,1.65,-2.08,.91,0,paintDark);
  part("rear apron",.12,.44,1.65,2.08,.9,0,paintDark);
  part("roof",1.55,.14,1.42,.12,2.22,0,paint);
  part("left roof rail",1.52,.045,.045,.12,2.3,-.72,chromeMat);
  part("right roof rail",1.52,.045,.045,.12,2.3,.72,chromeMat);

  // Cabin pillars and window openings/glazing.
  part("left front pillar",.12,.82,.075,-.63,1.82,-.75,paint, -.25);
  part("right front pillar",.12,.82,.075,-.63,1.82,.75,paint, -.25);
  part("left rear pillar",.13,.82,.075,.87,1.82,-.75,paint,.22);
  part("right rear pillar",.13,.82,.075,.87,1.82,.75,paint,.22);
  part("center left pillar",.075,.78,.07,.17,1.82,-.755,paint);
  part("center right pillar",.075,.78,.07,.17,1.82,.755,paint);
  part("windshield",.055,.66,1.34,-.61,1.84,0,glass,-.25);
  part("rear windshield",.055,.62,1.34,.86,1.84,0,glass,.22);
  for(const z of [-.765,.765]){
    part("front side window",.66,.57,.025,-.28,1.87,z,glass);
    part("rear side window",.62,.57,.025,.53,1.87,z,glass);
    part("front door skin",1.04,.42,.045,-.36,1.02,z,paint);
    part("rear door skin",.96,.42,.045,.65,1.02,z,paint);
    part("side waist chrome",3.42,.035,.035,0,1.16,z,chromeMat);
    part("rocker trim",2.95,.07,.04,.05,.62,z,chromeMat);
    part("front door handle",.22,.045,.055,-.48,1.36,z,chromeMat);
    part("rear door handle",.22,.045,.055,.59,1.36,z,chromeMat);
    part("front mirror stem",.12,.12,.04,-.78,1.48,z,chromeMat);
    part("side mirror",.2,.13,.11,-.83,1.55,z,chromeMat);
  }
  // Seats and dashboard can be seen through the glass.
  part("dashboard",.28,.16,1.34,-.45,1.54,0,seatMat);
  for(const z of [-.39,.39]){
    part("front seat back",.24,.58,.48,-.02,1.55,z,seatMat);
    part("rear bench",.38,.32,1.18,.92,1.48,0,seatMat);
  }

  // Four round headlights and the characteristic chrome grille.
  part("front grille surround",.055,.49,.79,-2.15,1.19,0,chromeMat);
  part("black grille insert",.06,.39,.69,-2.19,1.19,0,grilleMat);
  for(let z=-.27;z<=.28;z+=.11)part("vertical grille slat",.025,.36,.025,-2.225,1.19,z,chromeMat);
  for(const z of [-.57,-.19,.19,.57]){
    cyl("headlamp chrome bezel",.34,.09,-2.19,1.34,z,chromeMat);
    cyl("round headlamp lens",.275,.095,-2.245,1.34,z,z===-.57?dimLamp:lamp);
  }
  part("front bumper chrome",.14,.16,1.95,-2.25,.67,0,chromeMat);
  for(const z of [-.62,.62])part("front bumper rubber guard",.17,.23,.12,-2.32,.68,z,black);
  part("rear bumper chrome",.14,.16,1.95,2.25,.67,0,chromeMat);
  for(const z of [-.62,.62])part("rear bumper rubber guard",.17,.23,.12,2.32,.68,z,black);

  // Rear rectangular lights, divided into red and amber sections.
  for(const z of [-.59,.59]){
    part("rear lamp housing",.07,.42,.28,2.15,1.14,z,black);
    part("rear red lens",.035,.25,.25,2.195,1.21,z,red);
    part("rear amber lens",.038,.11,.25,2.2,1.02,z,amber);
  }
  part("rear trunk chrome strip",.035,.055,1.2,2.07,1.37,0,chromeMat);
  part("front license plate",.025,.16,.48,-2.24,.88,0,black);
  part("rear license plate",.025,.16,.48,2.18,.88,0,black);

  // Wheels: black tires, steel rims, lug nuts and simple tread blocks.
  for(const x of [-1.34,1.34])for(const z of [-.91,.91]){
    cyl("tire",.78,.27,x,.58,z,rubber,"z",48);
    torus("tire sidewall ring",.68,.025,x,.58,z+(z>0?.145:-.145),black);
    cyl("steel rim",.49,.285,x,.58,z,hub,"z",40);
    cyl("dark rim dish",.35,.292,x,.58,z+(z>0?.01:-.01),black,"z",32);
    cyl("center hub",.18,.31,x,.58,z,chromeMat,"z",24);
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4;
      cyl("rim vent",.045,.012,x+Math.cos(a)*.17,.58+Math.sin(a)*.17,z+(z>0?.153:-.153),hub,"z",12);
    }
    for(let i=0;i<5;i++){
      const a=i*Math.PI*2/5;
      cyl("wheel lug",.035,.018,x+Math.cos(a)*.105,.58+Math.sin(a)*.105,z+(z>0?.165:-.165),chromeMat,"z",12);
    }
  }

  // Distinctive squared wheel arches, door gaps and worn bodywork.
  for(const z of [-.88,.88]){
    for(const x of [-1.34,1.34]){
      const points=[];
      for(let i=0;i<=18;i++){
        const a=Math.PI*(.08+i*.84/18);
        points.push(new Vector3(x+Math.cos(a)*.48,.58+Math.sin(a)*.48,z));
      }
      const arch=MeshBuilder.CreateTube("wheel arch chrome lip",{path:points,radius:.022,tessellation:8},scene);
      arch.material=chromeMat;arch.parent=root;
    }
    part("front fender side",.72,.24,.055,-1.37,1.12,z,paint);
    part("rear fender side",.72,.24,.055,1.37,1.12,z,paint);
    // Small rust patches make the starter car visibly old, not showroom-new.
    part("rust patch sill",.52,.075,.018,-.25,.7,z>0?.93:-.93,rust,.04);
    part("rust patch rear arch",.22,.09,.02,1.55,.82,z>0?.94:-.94,rust,-.16);
    part("rust patch front arch",.16,.065,.02,-1.55,.82,z>0?.94:-.94,rust,.2);
  }
  part("hood center ridge",1.02,.025,.025,-1.45,1.405,0,chromeMat);
  part("left wiper",.46,.025,.025,-.68,1.51,-.42,black,-.12);
  part("right wiper",.46,.025,.025,-.68,1.51,.42,black,.12);
  part("left tailpipe",.28,.07,.07,2.12,.48,-.48,chromeMat);
  part("front left indicator",.12,.08,.08,-2.08,1.02,-.77,amber);
  part("front right indicator",.12,.08,.08,-2.08,1.02,.77,amber);

  root.rotation.y=-.12;
  root.getChildMeshes().forEach(m=>{shadows.addShadowCaster(m);m.receiveShadows=true;});
  return root;
}

// The starter vehicle is a detailed, hand-built 3D VAZ-2107 rather than a generic sedan.
const fallbackCar=makeVaz2107();
camera.setTarget(new Vector3(0,1.12,0));
camera.alpha=2.12;
camera.beta=1.22;
camera.radius=8.6;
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
