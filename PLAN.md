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