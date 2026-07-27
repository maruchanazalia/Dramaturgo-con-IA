# Lección 6 - Optimización del paralelismo, colisiones y grandes suites

## Objetivo
Aprender a mejorar la ejecución de pruebas cuando el proyecto crece y las suites se vuelven más grandes.

## Qué se ajustó
- Se configuró el uso de workers de forma más balanceada para entornos locales y CI.
- Se dejó una base más ordenada para evitar sobrecarga en ejecuciones grandes.

## Conceptos clave
- El paralelismo acelera la ejecución, pero debe usarse con cuidado.
- En suites grandes, conviene equilibrar workers para evitar problemas de rendimiento o colisiones.
- Una configuración adecuada ayuda a mantener pruebas más estables.
