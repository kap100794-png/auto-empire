using UnityEngine;
using UnityEngine.UI;
using UnityEngine.EventSystems;

public class AutoEmpireBootstrap : MonoBehaviour {
    Font font; Canvas canvas; Text status;
    void Start() {
        Screen.orientation=ScreenOrientation.LandscapeLeft;
        font=Resources.GetBuiltinResource<Font>("LegacyRuntime.ttf");
        var c=new GameObject("Main Camera"); c.tag="MainCamera"; var cam=c.AddComponent<Camera>();
        cam.clearFlags=CameraClearFlags.SolidColor; cam.backgroundColor=new Color(.025f,.035f,.055f);
        c.transform.position=new Vector3(4,3.0f,5.8f); c.transform.LookAt(new Vector3(0,.7f,0)); cam.fieldOfView=38;
        var light=new GameObject("Garage Light").AddComponent<Light>(); light.type=LightType.Directional; light.intensity=1.5f; light.transform.rotation=Quaternion.Euler(48,-25,0);
        BuildCar();
        var e=new GameObject("EventSystem",typeof(EventSystem),typeof(StandaloneInputModule));
        var cg=new GameObject("Canvas",typeof(Canvas),typeof(CanvasScaler),typeof(GraphicRaycaster));
        canvas=cg.GetComponent<Canvas>(); canvas.renderMode=RenderMode.ScreenSpaceOverlay;
        var sc=cg.GetComponent<CanvasScaler>(); sc.uiScaleMode=CanvasScaler.ScaleMode.ScaleWithScreenSize; sc.referenceResolution=new Vector2(1672,941); sc.matchWidthOrHeight=.5f;
        Panel("Header",0,0,1,.105f,new Color(.015f,.025f,.045f,.97f));\n        Panel("Left objective card",.008f,.68f,.255f,.81f,new Color(.02f,.045f,.075f,.93f));\n        Panel("Left mechanic card",.008f,.49f,.255f,.66f,new Color(.02f,.045f,.075f,.93f));\n        Panel("Left stats card",.008f,.29f,.255f,.47f,new Color(.02f,.045f,.075f,.93f));\n        Panel("Left events card",.008f,.14f,.255f,.28f,new Color(.02f,.045f,.075f,.93f));
        Label("👑  КОНСТАНТИН     УРОВЕНЬ 15       VIP",22,new Color(.95f,.8f,.3f),.015f,.05f,.31f,.10f);
        Label("💵 1 248 750 ₽     🪙 8 420     ⛽ 78 л       🏆 5    🎁 2    ✉ 3    ⚙",21,Color.white,.32f,.05f,.99f,.10f);
        Panel("Left column",.008f,.14f,.255f,.82f,new Color(.015f,.025f,.045f,.84f));
        Label("🎯  ТЕКУЩАЯ ЦЕЛЬ\nРазвить автосалон\nПродать 10 автомобилей     3/10",18,Color.white,.018f,.67f,.25f,.80f);
        Label("🧑‍🔧  МЕХАНИК\n«Отличная работа, босс!\nДавай двигаться дальше —\nбольшие цели впереди!»",17,new Color(.95f,.85f,.55f),.018f,.49f,.25f,.65f);
        Label("📊  СТАТИСТИКА ИГРОКА\nДоход в день: 245 000 ₽\nБизнес: 4 предприятия\nАвтопарк: 12 машин\nРепутация: 92%",16,Color.white,.018f,.29f,.25f,.47f);
        Label("📅  СОБЫТИЯ\nСкидка на запчасти  −25%\nГонка в Москве • Приз 100 000 ₽\nБонус за вход  +50 000 ₽",15,Color.white,.018f,.15f,.25f,.28f);
        Panel("Right music panel",.765f,.14f,.992f,.82f,new Color(.015f,.025f,.045f,.94f));
        Label("♫  АВТОИМПЕРИЯ RADIO\n\nПуть к мечте\nАвторский трек\n01:42 / 03:56\n\n◀       ⏸       ▶\n\nHIP-HOP / TRAP\nROCK\nELECTRONIC\nEPIC MUSIC\nLO-FI / CHILL",19,Color.white,.78f,.18f,.98f,.80f);
        Label("АВТОИМПЕРИЯ\nПуть к мечте",31,new Color(1f,.75f,.2f),.30f,.77f,.72f,.91f);
        Label("ВАЗ-2107  •  ПРОЕКТ ВОССТАНОВЛЕНИЯ",17,Color.white,.32f,.70f,.73f,.76f);
        Label("ОСМОТР АВТОМОБИЛЯ       РЕМОНТ       УЧАСТВОВАТЬ В ГОНКАХ",20,Color.white,.28f,.12f,.75f,.20f);\n        Panel("Bottom navigation backing",0,0,1,.115f,new Color(.008f,.016f,.03f,.98f));
        string[] nav={"ГАРАЖ","БИЗНЕС","ПЕРСОНАЛ","ПОДРАБОТКА","КОЛЛЕКЦИЯ","КАРТА","ИМПЕРИЯ"};
        for(int i=0;i<nav.Length;i++) MakeButton(nav[i],i,.008f+i*.141f,.008f+(i+1)*.141f);
    }
    void BuildCar() {
        var floor=GameObject.CreatePrimitive(PrimitiveType.Plane); floor.transform.localScale=new Vector3(5,1,3.5f); floor.GetComponent<Renderer>().material=Mat(new Color(.07f,.09f,.12f),.7f);
        Cube("Sedan body",new Vector3(0,.68f,0),new Vector3(3.2f,.62f,1.42f),new Color(.025f,.07f,.13f),.85f);
        Cube("Cabin",new Vector3(-.12f,1.22f,0),new Vector3(1.75f,.55f,1.22f),new Color(.025f,.07f,.11f),.8f);
        foreach(float x in new[]{-1.05f,1.05f}) foreach(float z in new[]{-.74f,.74f}) {
            var w=GameObject.CreatePrimitive(PrimitiveType.Cylinder); w.transform.position=new Vector3(x,.4f,z); w.transform.rotation=Quaternion.Euler(0,0,90); w.transform.localScale=new Vector3(.68f,.2f,.68f); w.GetComponent<Renderer>().material=Mat(new Color(.012f,.015f,.02f),.1f);
        }
    }
    void Cube(string n,Vector3 p,Vector3 s,Color c,float m){var o=GameObject.CreatePrimitive(PrimitiveType.Cube);o.name=n;o.transform.position=p;o.transform.localScale=s;o.GetComponent<Renderer>().material=Mat(c,m);}
    Material Mat(Color c,float m){var shader=Shader.Find("Universal Render Pipeline/Lit"); if(shader==null) shader=Shader.Find("Standard"); var x=new Material(shader);x.color=c; if(x.HasProperty("_Metallic"))x.SetFloat("_Metallic",m); if(x.HasProperty("_Smoothness"))x.SetFloat("_Smoothness",.65f); if(x.HasProperty("_Glossiness"))x.SetFloat("_Glossiness",.65f);return x;}
    void Panel(string n,float x,float y,float w,float h,Color color){var g=new GameObject(n,typeof(RectTransform),typeof(Image));g.transform.SetParent(canvas.transform,false);var r=g.GetComponent<RectTransform>();r.anchorMin=new Vector2(x,y);r.anchorMax=new Vector2(w,h);r.offsetMin=r.offsetMax=Vector2.zero;g.GetComponent<Image>().color=color;}
    void Label(string value,int size,Color color,float x,float y,float w,float h){var g=new GameObject("Text",typeof(RectTransform),typeof(Text));g.transform.SetParent(canvas.transform,false);var r=g.GetComponent<RectTransform>();r.anchorMin=new Vector2(x,y);r.anchorMax=new Vector2(w,h);r.offsetMin=new Vector2(8,4);r.offsetMax=new Vector2(-8,-4);var t=g.GetComponent<Text>();t.font=font;t.text=value;t.fontSize=size;t.color=color;t.alignment=TextAnchor.MiddleLeft;t.horizontalOverflow=HorizontalWrapMode.Wrap;t.verticalOverflow=VerticalWrapMode.Overflow;}
    void MakeButton(string s,int i,float x,float w){var g=new GameObject(s,typeof(RectTransform),typeof(Image),typeof(Button));g.transform.SetParent(canvas.transform,false);var r=g.GetComponent<RectTransform>();r.anchorMin=new Vector2(x,.012f);r.anchorMax=new Vector2(w,.105f);r.offsetMin=r.offsetMax=Vector2.zero;g.GetComponent<Image>().color=i==0?new Color(.65f,.32f,.04f):new Color(.04f,.07f,.11f);var t=new GameObject("Label",typeof(RectTransform),typeof(Text));t.transform.SetParent(g.transform,false);var tr=t.GetComponent<RectTransform>();tr.anchorMin=Vector2.zero;tr.anchorMax=Vector2.one;tr.offsetMin=tr.offsetMax=Vector2.zero;var tx=t.GetComponent<Text>();tx.font=font;tx.text=s;tx.fontSize=16;tx.color=Color.white;tx.alignment=TextAnchor.MiddleCenter;g.GetComponent<Button>().onClick.AddListener(()=>{if(status)status.text="Открыт раздел: "+s;});}
}