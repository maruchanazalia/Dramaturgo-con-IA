# Trello App para practicar Playwright

Esta aplicación es una copia simple de una app tipo Trello hecha con Vue, Vite y TypeScript. Sirve como proyecto de práctica para aprender automatización de pruebas con Playwright.

## ¿Qué es esta app?
Es una aplicación web donde puedes ver tableros, navegar entre pantallas y probar flujos básicos de usuario como login, signup y navegación.

## ¿Para qué sirve?
Este proyecto está pensado para practicar:
- pruebas end-to-end con Playwright,
- test de UI,
- page objects,
- fixtures,
- y flujos de CI/CD.

## Requisitos
- Node.js
- npm

## Cómo correr la app
Desde la carpeta del proyecto:

```bash
npm install
npm start
```

La app se abrirá en:

```text
http://localhost:3000
```

## Cómo correr los tests de Playwright
Abre otra terminal y ejecuta:

```bash
npx playwright test
```

Para correr un test específico:

```bash
npx playwright test tests/atomic.spec.ts
```

## Ejemplo de prueba simple
Un ejemplo básico de prueba está en:

```text
tests/atomic.spec.ts
```

## Nota
Este proyecto fue preparado para practicar Playwright de forma sencilla y visual, ideal para aprender desde cero.
