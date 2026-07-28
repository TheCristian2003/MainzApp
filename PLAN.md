# PLAN.md - MainzApp

## Fase actual

Fase 1: construir una versión visual y funcional básica del dashboard.

La app debe empezar como una aplicación web simple usando HTML, CSS y JavaScript.

No usar frameworks en la primera versión.

## Diseño visual inicial

Estilo general:

- fondo oscuro
- tarjetas oscuras
- color principal rojo
- texto blanco
- acentos en azul oscuro, gris y rojo
- diseño responsive para celular y laptop

## Pantalla principal: Dashboard

El dashboard debe contener:

1. Header
- logo
- nombre MainzApp
- fecha actual
- puntaje del día

2. Tarjetas de progreso
- comidas
- sueño
- ejercicio
- app
- Clash
- distracciones

3. Próximo bloque
- nombre del bloque
- hora de inicio y fin
- botones iniciar y completar

4. Calendario del día
- lista ordenada de bloques por hora
- estado visual de cada bloque
- colores según tipo o estado

5. Acciones rápidas
- registrar comida
- iniciar bloque
- añadir guerra
- registrar ejercicio
- registrar sueño
- reorganizar día

6. Alertas
- choque de horario
- comida pendiente
- exceso de Clash
- hora de cierre del día

## Datos iniciales

Crear un arreglo JavaScript llamado `defaultSchedule` con los bloques base del día.

Cada bloque debe tener:

```js
{
  id: "block-1",
  title: "Desayuno",
  type: "meal",
  startTime: "09:00",
  endTime: "09:45",
  priority: 5,
  protected: true,
  movable: false,
  reducible: false,
  minDuration: 45,
  status: "pending"
}


Tipos de bloques
meal
sleep
exercise
productivity
learning
clash
clash_war
domestic
break
distraction


Prioridades

Prioridad 5:
comidas
sueño
citas médicas

Prioridad 4:
ejercicio mínimo
desarrollo MainzApp
guerras de Clash
torneos

Prioridad 3:
aprendizaje
tareas domésticas

Prioridad 2:
Clash casual
descanso

Prioridad 1:
redes sociales
YouTube
ocio no planificado
Funciones JavaScript necesarias

Crear funciones para:

renderizar el dashboard
renderizar tarjetas de progreso
renderizar calendario del día
marcar bloque como completado
iniciar bloque
añadir evento inesperado
detectar choque de horario
proponer reorganización básica
guardar datos en localStorage
cargar datos desde localStorage
calcular puntaje diario
Primera meta funcional

La primera versión funcional debe permitir:

Ver el dashboard.
Ver el calendario del día.
Marcar bloques como completados.
Añadir una guerra inesperada.
Detectar si la guerra choca con otro bloque.
Mostrar una alerta si hay choque.
Guardar el estado en localStorage.
Fuera de alcance por ahora

No implementar todavía:

login
Firebase
PWA completa
notificaciones
gráficos avanzados
calendario mensual
drag and drop
IA automática


## Horario base actual

Este será el horario inicial usado por MainzApp para generar el calendario diario.

| Hora | Actividad |
|---|---|
| 8:00 – 8:20 | Despertar y salir de la cama |
| 8:20 – 9:00 | Activación suave: agua, tender cama, luz |
| 9:00 – 9:45 | Desayuno |
| 10:00 – 10:45 | Clash bloque 1 |
| 10:45 – 12:15 | Clash bloque 2 |
| 12:15 – 12:45 | Tarea doméstica ligera |
| 12:45 – 13:15 | Desarrollo de tu app personal |
| 13:15 – 14:00 | Descanso / preparar almuerzo |
| 14:00 – 15:00 | Almuerzo |
| 15:00 – 15:45 | Ejercicio en casa |
| 15:45 – 17:00 | Aprendizaje productivo |
| 17:00 – 17:30 | Baño |
| 17:30 – 19:00 | Merienda o batido, Clash bloque 3 |
| 19:00 – 20:15 | Desarrollo app / práctica técnica |
| 20:15 – 21:00 | Descanso |
| 21:00 – 22:00 | Bloque flexible noche |
| 22:00 – 22:40 | Cena / Clash según el día |
| 22:40 – 23:10 | Cierre del día |
| 23:10 – 23:40 | Prepararte para dormir |
| 23:40 – 00:00 | Dormir |

## Reglas de reorganización

Cuando se agregue un evento inesperado como guerra o torneo de Clash, MainzApp debe detectar choques de horario y proponer cambios.

La app no debe eliminar comidas, sueño, despertarse, prepararse para dormir ni ejercicio mínimo.

La app puede mover o recortar actividades flexibles como descanso, Clash casual, aprendizaje, tareas domésticas o bloques secundarios de desarrollo.

Si un bloque no puede moverse, debe marcarse como pendiente de reprogramación.