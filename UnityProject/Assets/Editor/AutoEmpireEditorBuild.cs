using UnityEditor;
using UnityEditor.Build.Reporting;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.SceneManagement;
using System.IO;

public static class AutoEmpireEditorBuild {
    public static void BuildAndroid() {
        var scene=EditorSceneManager.NewScene(NewSceneSetup.EmptyScene,NewSceneMode.Single);
        var root=new GameObject("AutoEmpire");
        root.AddComponent<AutoEmpireBootstrap>();
        Directory.CreateDirectory("Assets/Scenes");
        EditorSceneManager.SaveScene(scene,"Assets/Scenes/Garage.unity");
        EditorBuildSettings.scenes=new[]{new EditorBuildSettingsScene("Assets/Scenes/Garage.unity",true)};
        PlayerSettings.productName="Автоимперия";
        PlayerSettings.companyName="Auto Empire Studio";
        PlayerSettings.applicationIdentifier="com.autoempire.game";
        PlayerSettings.defaultInterfaceOrientation=UIOrientation.LandscapeLeft;
        PlayerSettings.SetScriptingBackend(BuildTargetGroup.Android,ScriptingImplementation.IL2CPP);
        PlayerSettings.Android.targetArchitectures=AndroidArchitecture.ARM64;
        PlayerSettings.Android.minSdkVersion=AndroidSdkVersions.AndroidApiLevel26;
        PlayerSettings.Android.targetSdkVersion=AndroidSdkVersions.AndroidApiLevel35;
        PlayerSettings.Android.bundleVersionCode=1;
        PlayerSettings.bundleVersion="0.1.0";
        var options=new BuildPlayerOptions {
            scenes=new[]{"Assets/Scenes/Garage.unity"},
            locationPathName="build/Android/auto-empire.apk",
            target=BuildTarget.Android,
            options=BuildOptions.None
        };
        Directory.CreateDirectory("build/Android");
        var report=BuildPipeline.BuildPlayer(options);
        if(report.summary.result!=BuildResult.Succeeded)
            throw new System.Exception("Android build failed: "+report.summary.totalErrors+" errors.");
        Debug.Log("APK created: "+options.locationPathName);
    }
}