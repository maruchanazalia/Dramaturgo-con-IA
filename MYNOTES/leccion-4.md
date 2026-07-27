# Lección 4 - Escalabilidad de proyectos con Page Objects y fixtures

## Objetivo
Aprender a escalar un proyecto de pruebas usando Page Objects y fixtures para mantener el código más limpio y reusable.

## Qué se implementó
- Se creó un Page Object para la pantalla de login.
- Se separó la lógica de interacción de los tests.
- Se implementó un fixture compartido para reutilizar el objeto de login en distintas pruebas.

## Beneficios
- Reducen la duplicación de código.
- Hacen más fácil mantener los tests.
- Permiten escalar el proyecto cuando crecen las pruebas.

## Archivos añadidos
- tests/page-objects/loginPage.ts
- tests/page-object.spec.ts
- tests/fixtures.ts
- tests/fixtures-example.spec.ts
