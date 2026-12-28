#if UNITY_EDITOR
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.SceneManagement;
public static class BootstrapScene {
 [InitializeOnLoadMethod] static void Queue(){EditorApplication.delayCall+=Ensure;}
 static void Ensure(){
  if(!System.IO.Directory.Exists("Assets/Scenes"))System.IO.Directory.CreateDirectory("Assets/Scenes");
  var scene=EditorSceneManager.NewScene(NewSceneSetup.EmptyScene,NewSceneMode.Single);
  var go=new GameObject("Auto Empire Bootstrap");go.AddComponent<AutoEmpireBootstrap>();
  EditorSceneManager.SaveScene(scene,"Assets/Scenes/Main.unity");
  EditorBuildSettings.scenes=new[]{new EditorBuildSettingsScene("Assets/Scenes/Main.unity",true)};
  PlayerSettings.productName="Автоимперия";
  PlayerSettings.companyName="Auto Empire Studio";
  PlayerSettings.defaultInterfaceOrientation=UIOrientation.LandscapeLeft;
  PlayerSettings.SetApplicationIdentifier(BuildTargetGroup.Android,"com.autoempire.game");
  PlayerSettings.Android.minSdkVersion=AndroidSdkVersions.AndroidApiLevel23;
  PlayerSettings.Android.targetArchitectures=AndroidArchitecture.ARM64;
 }
}
#endif
