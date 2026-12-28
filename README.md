# Автоимперия — Android APK

Сборка APK выполняется через GitHub Actions на Java 17 и Gradle 8.9.

## Что нужно сделать один раз

1. Откройте вкладку **Code** этого репозитория.
2. Нажмите **Add file → Upload files**.
3. Загрузите архив `auto_empire_android_project_v33.zip` в корень репозитория. Архив — версия игры 1.21.0.
4. Нажмите **Commit changes**.

После загрузки архива GitHub Actions автоматически соберёт APK.

## Где забрать APK

1. Откройте вкладку **Actions**.
2. Выберите запуск **Build Auto Empire APK**.
3. Дождитесь зелёной галочки у задания `build`.
4. Внизу страницы запуска скачайте артефакт **auto-empire-v1.21.0-debug**.
5. Распакуйте скачанный ZIP и установите APK на Android.

Если автоматический запуск не начался, откройте Actions → Build Auto Empire APK → Run workflow.

Сборка предназначена для тестирования. Это debug APK, не подписанный релиз для публикации в RuStore или Google Play.
