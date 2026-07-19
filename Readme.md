# MainzApp

MainzRoutine es una aplicación personal para organizar mi rutina diaria, registrar comidas, sueño, ejercicio, Clash of Clans, aprendizaje y bloques productivos.

## Objetivo

Ayudarme a controlar mi tiempo durante vacaciones y mantener hábitos saludables.

## Módulos iniciales

- Dashboard diario
- Registro de comidas
- Registro de bloques de tiempo
- Registro de Clash of Clans
- Registro de ejercicio
- Registro de sueño
- Resumen semanal

## Versión mínima

La primera versión debe permitir registrar comidas, bloques de tiempo, ejercicio, sueño y mostrar un puntaje diario.

## Dashboard inteligente

El dashboard principal de MainzRoutine mostrará el calendario del día, las tareas pendientes y el progreso actual.

Debe permitir añadir eventos inesperados como guerras de Clash of Clans, torneos, citas médicas u otras actividades no planeadas.

Cuando se agregue un evento inesperado, la app deberá detectar choques de horario y proponer una reorganización automática del día, moviendo o recortando actividades flexibles sin afectar comidas, sueño ni ejercicio mínimo.

## Tipos de actividades

- Actividades protegidas: comidas, sueño, citas médicas y ejercicio mínimo.
- Actividades importantes: desarrollo de la app, aprendizaje y guerras de Clash.
- Actividades flexibles: tareas domésticas, descanso y Clash casual.
- Actividades recortables: redes sociales, YouTube y ocio no planificado.

## Funciones iniciales del dashboard

- Mostrar el plan del día.
- Mostrar progreso actual.
- Registrar comidas, ejercicio, sueño y bloques de tiempo.
- Añadir eventos inesperados.
- Detectar conflictos de horario.
- Proponer cambios en el plan diario.

## Nombre actual del proyecto

El nombre visual de la aplicación será **MainzApp**.

Internamente, el concepto inicial era MainzRoutine, pero el nombre final para el logo, interfaz y branding será MainzApp.

## Descripción extendida

MainzApp es una aplicación web personal tipo PWA para organizar mi rutina diaria, registrar hábitos y adaptar mi horario cuando aparecen eventos inesperados.

La app debe funcionar en laptop y celulares, permitiendo registrar progreso diario y, más adelante, sincronizar los datos entre dispositivos.

## Objetivo principal

Ayudarme a mantener control sobre mi día, especialmente en:

- comidas
- sueño
- ejercicio
- desarrollo personal
- aprendizaje
- Clash of Clans
- distracciones
- eventos inesperados

## Característica principal

El dashboard debe mostrar el plan del día, el progreso actual y un calendario interactivo donde se puedan añadir eventos inesperados como guerras de Clash, torneos, citas médicas u otras actividades.

Cuando se agregue un evento inesperado, la app deberá detectar choques de horario y proponer una reorganización del día.

## Tecnologías iniciales

La primera versión se desarrollará con:

- HTML
- CSS
- JavaScript
- localStorage para guardar datos localmente

Después se podrá agregar:

- PWA
- Firebase Authentication
- Firebase Firestore
- sincronización entre dispositivos
- gráficos de progreso

## Alcance de la primera versión

La primera versión no necesita login ni sincronización.

Debe permitir:

- mostrar el dashboard principal
- mostrar tarjetas de progreso
- mostrar el calendario/lista del día
- registrar comidas
- registrar bloques de tiempo
- añadir guerras o eventos inesperados
- detectar conflictos básicos de horario
- guardar datos en localStorage
- mostrar puntaje diario

## Reglas de prioridad

Actividades protegidas:

- comidas
- sueño
- citas médicas
- ejercicio mínimo

Actividades importantes:

- desarrollo de MainzApp
- aprendizaje productivo
- guerras de Clash
- torneos

Actividades flexibles:

- tareas domésticas
- descanso
- Clash casual

Actividades recortables:

- YouTube
- Facebook
- ocio no planificado

## Estados de actividades

Cada bloque del día puede tener uno de estos estados:

- pendiente
- en progreso
- completado
- parcial
- movido
- recortado
- cancelado
- protegido

## Comandos sugeridos

Abrir el proyecto localmente:

```bash
start index.html