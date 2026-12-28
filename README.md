# Автоимперия — Babylon.js prototype

Отдельная экспериментальная ветка `babylon-prototype`. Старые ветки проекта не затрагиваются.

## Стек
- Babylon.js — realtime 3D garage scene.
- Vite — web build.
- Capacitor 7 — Android wrapper.
- GitHub Actions — cloud APK build, без Unity license и локального компьютера.

## Сборка
Push в `babylon-prototype` запускает workflow `Build Auto Empire Babylon APK`. Также доступен ручной запуск через Actions → Build Auto Empire Babylon APK → Run workflow.

Артефакт: `auto-empire-babylon-debug`.

## Статус прототипа
- адаптивный гаражный интерфейс;
- realtime 3D-сцена Babylon.js;
- процедурный 3D-блок-аут классического седана (пока не готовая авторская high-detail модель);
- базовая навигация и отклик кнопок.

Это ранний технический и визуальный прототип, не готовая игра.

## Android display fixes

The garage shows a visible fallback vehicle while the GLB model loads, validates model geometry before replacing it, and recalculates the canvas size after orientation changes. Portrait controls reserve space for Android system bars.
