import java.util.Properties

plugins {
    id("com.android.application")
    id("kotlin-android")
    // The Flutter Gradle Plugin must be applied after the Android and Kotlin Gradle plugins.
    id("dev.flutter.flutter-gradle-plugin")
}

// 发布包只打 arm64（去掉 x86_64 / armeabi-v7a 的插件 so，这些 so 来自 AAR 的
// jniLibs，光靠 --target-platform 与 ndk.abiFilters 过滤不掉）：
//   ONLY_ARM64=true fvm flutter build apk --release \
//     --target-platform android-arm64 --no-tree-shake-icons
// 不设该变量时保持原样，x86_64 模拟器调试不受影响。
val onlyArm64: Boolean = System.getenv("ONLY_ARM64") == "true"

// 固定 release 签名：keystore 与 key.properties 随仓库提交，保证本地、CI、
// 不同机器打出的 APK 使用同一张证书，可互相覆盖安装。
// 缺失时直接失败，避免悄悄退回 debug 签名（那正是签名一直变的根因）。
val keystoreProperties = Properties()
val keystorePropertiesFile = rootProject.file("key.properties")
check(keystorePropertiesFile.exists()) {
    "缺少 android/key.properties，release 包需要固定签名（见 meituan/README.md）"
}
keystorePropertiesFile.inputStream().use { keystoreProperties.load(it) }

android {
    namespace = "com.example.meituan_app"
    compileSdk = flutter.compileSdkVersion
    ndkVersion = flutter.ndkVersion

    signingConfigs {
        create("release") {
            keyAlias = keystoreProperties.getProperty("keyAlias")
            keyPassword = keystoreProperties.getProperty("keyPassword")
            storeFile = file(keystoreProperties.getProperty("storeFile"))
            storePassword = keystoreProperties.getProperty("storePassword")
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = JavaVersion.VERSION_17.toString()
    }

    defaultConfig {
        // TODO: Specify your own unique Application ID (https://developer.android.com/studio/build/application-id.html).
        applicationId = "com.example.meituan_app"
        // You can update the following values to match your application needs.
        // For more information, see: https://flutter.dev/to/review-gradle-config.
        minSdk = flutter.minSdkVersion
        targetSdk = flutter.targetSdkVersion
        versionCode = flutter.versionCode
        versionName = flutter.versionName

        println("[meituan_app] onlyArm64 = $onlyArm64")
        if (onlyArm64) {
            ndk {
                abiFilters.clear()
                abiFilters.add("arm64-v8a")
            }
        }
    }

    if (onlyArm64) {
        packaging {
            jniLibs.excludes += listOf("lib/x86_64/**", "lib/armeabi-v7a/**")
        }
    }

    buildTypes {
        release {
            // 固定 release 证书（android/keystore/meituan-release.jks），
            // 不再用每台机器自动生成的 debug keystore。
            signingConfig = signingConfigs.getByName("release")
        }
    }
}

flutter {
    source = "../.."
}
