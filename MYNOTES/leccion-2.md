# Lección 2 - Tests atómicos y grand tours

## Objetivo
Aprender a separar las pruebas en dos enfoques distintos:
- tests atómicos: verifican una sola funcionalidad o vista de forma aislada.
- grand tours: recorren varias pantallas para validar un flujo más amplio.

## Qué se hizo

### 1. Crear un test atómico para la pantalla principal
Se creó un test que abre la ruta principal de la aplicación y valida que:
- el logo de Trello sea visible,
- la vista principal del tablero se muestre correctamente.

### 2. Crear tests atómicos para formularios de login y signup
Se añadieron pruebas individuales para verificar que:
- la pantalla de login muestre el formulario completo,
- la pantalla de signup muestre el formulario completo.

### 3. Crear un grand tour para recorrer el flujo principal
Se implementó un test de recorrido que:
- entra a la página inicial,
- navega hacia la pantalla de login,
- pasa a la pantalla de signup,
- entra a la página de pricing,
- valida que cada vista cargue correctamente.

## Archivos creados
- tests/atomic.spec.ts
- tests/grand-tour.spec.ts

## Diferencia entre ambos enfoques

### Tests atómicos
Son más simples y enfocados. Sirven para verificar una parte concreta de la app, por ejemplo:
- carga de la home,
- formulario de acceso,
- formulario de registro.

### Grand tours
Son pruebas más amplias que simulan un recorrido de usuario a través de varias páginas o funcionalidades.

## Resultado
Los tests se ejecutaron por separado y el enfoque atómico funcionó correctamente, mientras que el grand tour necesitó ajustar el selector de navegación para que fuera más estable.

## Aprendizaje clave
- Los tests atómicos son ideales para validar comportamientos específicos.
- Los grand tours ayudan a comprobar flujos completos de usuario.
- Es recomendable mantener ambos tipos de pruebas para tener cobertura amplia y clara.
