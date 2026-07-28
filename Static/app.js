// ============================================================================
// MainzApp - Primera versión
// La aplicación usa únicamente JavaScript vanilla y localStorage.
// ============================================================================

// Cambiamos la versión para cargar el nuevo horario aunque exista un día
// guardado con la estructura anterior.
const STORAGE_PREFIX = "mainzapp-day-v2";

// Horario base. Puedes añadir o editar bloques conservando esta misma estructura.
const defaultSchedule = [
  {
    id: "block-1",
    title: "Despertar y salir de la cama",
    type: "wake",
    startTime: "08:00",
    endTime: "08:20",
    priority: 5,
    protected: true,
    movable: false,
    reducible: false,
    minDuration: 20,
    status: "pending",
  },
  {
    id: "block-2",
    title: "Activación suave: agua, tender cama, luz",
    type: "routine",
    startTime: "08:20",
    endTime: "09:00",
    priority: 3,
    protected: false,
    movable: true,
    reducible: true,
    minDuration: 20,
    status: "pending",
  },
  {
    id: "block-3",
    title: "Desayuno",
    type: "meal",
    startTime: "09:00",
    endTime: "09:45",
    priority: 5,
    protected: true,
    movable: false,
    reducible: false,
    minDuration: 45,
    status: "pending",
  },
  {
    id: "block-4",
    title: "Clash bloque 1",
    type: "clash",
    startTime: "10:00",
    endTime: "10:45",
    priority: 2,
    protected: false,
    movable: true,
    reducible: true,
    minDuration: 20,
    status: "pending",
  },
  {
    id: "block-5",
    title: "Clash bloque 2",
    type: "clash",
    startTime: "10:45",
    endTime: "12:15",
    priority: 2,
    protected: false,
    movable: true,
    reducible: true,
    minDuration: 30,
    status: "pending",
  },
  {
    id: "block-6",
    title: "Tarea doméstica ligera",
    type: "domestic",
    startTime: "12:15",
    endTime: "12:45",
    priority: 3,
    protected: false,
    movable: true,
    reducible: true,
    minDuration: 15,
    status: "pending",
  },
  {
    id: "block-7",
    title: "Desarrollo de tu app personal",
    type: "productivity",
    startTime: "12:45",
    endTime: "13:15",
    priority: 4,
    protected: false,
    movable: true,
    reducible: true,
    minDuration: 20,
    status: "pending",
  },
  {
    id: "block-8",
    title: "Descanso / preparar almuerzo",
    type: "break",
    startTime: "13:15",
    endTime: "14:00",
    priority: 2,
    protected: false,
    movable: true,
    reducible: true,
    minDuration: 20,
    status: "pending",
  },
  {
    id: "block-9",
    title: "Almuerzo",
    type: "meal",
    startTime: "14:00",
    endTime: "15:00",
    priority: 5,
    protected: true,
    movable: false,
    reducible: false,
    minDuration: 60,
    status: "pending",
  },
  {
    id: "block-10",
    title: "Ejercicio en casa",
    type: "exercise",
    startTime: "15:00",
    endTime: "15:45",
    priority: 4,
    protected: true,
    movable: false,
    reducible: false,
    minDuration: 45,
    status: "pending",
  },
  {
    id: "block-11",
    title: "Aprendizaje productivo",
    type: "learning",
    startTime: "15:45",
    endTime: "17:00",
    priority: 3,
    protected: false,
    movable: true,
    reducible: true,
    minDuration: 45,
    status: "pending",
  },
  {
    id: "block-12",
    title: "Baño",
    type: "routine",
    startTime: "17:00",
    endTime: "17:30",
    priority: 3,
    protected: false,
    movable: true,
    reducible: true,
    minDuration: 15,
    status: "pending",
  },
  {
    id: "block-13",
    title: "Merienda o batido, Clash bloque 3",
    type: "clash",
    startTime: "17:30",
    endTime: "19:00",
    priority: 2,
    protected: false,
    movable: true,
    reducible: true,
    minDuration: 30,
    status: "pending",
  },
  {
    id: "block-14",
    title: "Desarrollo app / práctica técnica",
    type: "productivity",
    startTime: "19:00",
    endTime: "20:15",
    priority: 4,
    protected: false,
    movable: true,
    reducible: true,
    minDuration: 45,
    status: "pending",
  },
  {
    id: "block-15",
    title: "Descanso",
    type: "break",
    startTime: "20:15",
    endTime: "21:00",
    priority: 2,
    protected: false,
    movable: true,
    reducible: true,
    minDuration: 20,
    status: "pending",
  },
  {
    id: "block-16",
    title: "Cena o Clash",
    type: "meal",
    startTime: "21:00",
    endTime: "22:00",
    priority: 5,
    protected: true,
    movable: false,
    reducible: false,
    minDuration: 60,
    status: "pending",
  },
  {
    id: "block-17",
    title: "Cena o Clash",
    type: "meal",
    startTime: "22:00",
    endTime: "22:40",
    priority: 5,
    protected: true,
    movable: false,
    reducible: false,
    minDuration: 40,
    status: "pending",
  },
  {
    id: "block-18",
    title: "Cierre del día",
    type: "routine",
    startTime: "22:40",
    endTime: "23:10",
    priority: 3,
    protected: false,
    movable: true,
    reducible: true,
    minDuration: 20,
    status: "pending",
  },
  {
    id: "block-19",
    title: "Prepararte para dormir",
    type: "sleep",
    startTime: "23:10",
    endTime: "23:40",
    priority: 5,
    protected: true,
    movable: false,
    reducible: false,
    minDuration: 30,
    status: "pending",
  },
  {
    id: "block-20",
    title: "Dormir",
    type: "sleep",
    startTime: "23:40",
    endTime: "00:00",
    priority: 5,
    protected: true,
    movable: false,
    reducible: false,
    minDuration: 20,
    status: "pending",
  },
];

const typeDetails = {
  meal: { label: "Comida", color: "#f5b942", icon: "meal", asset: "../Assets/Meals.svg" },
  sleep: { label: "Sueño", color: "#a77bff", icon: "sleep", asset: "../Assets/sleep.svg" },
  exercise: { label: "Ejercicio", color: "#36c78b", icon: "exercise", asset: "../Assets/exercise.svg" },
  productivity: { label: "Productividad", color: "#5599ff", icon: "productivity", asset: "../Assets/App.svg" },
  learning: { label: "Aprendizaje", color: "#5cb8ff", icon: "learning" },
  clash: { label: "Clash", color: "#ef784f", icon: "war", asset: "../Assets/Clash.svg" },
  clash_war: { label: "Guerra de Clash", color: "#ef3038", icon: "war", asset: "../Assets/Clash.svg" },
  domestic: { label: "Tarea doméstica", color: "#73b6a1", icon: "domestic" },
  break: { label: "Descanso", color: "#8a8a95", icon: "break" },
  distraction: { label: "Distracción", color: "#ef6d9d", icon: "distraction", asset: "../Assets/Distraction.svg" },
  wake: { label: "Inicio del día", color: "#ffcf5c", icon: "sleep", asset: "../Assets/sleep.svg" },
  routine: { label: "Rutina", color: "#73b6a1", icon: "domestic" },
};

const statusLabels = {
  pending: "Pendiente",
  "in-progress": "En progreso",
  completed: "Completado",
  partial: "Parcial",
  moved: "Movido",
  shortened: "Recortado",
  cancelled: "Cancelado",
  protected: "Protegido",
  pending_reschedule: "Pendiente de reorganizar",
};

const progressDefinitions = [
  { key: "meal", name: "Comidas", asset: "../Assets/Meals.svg", color: "#f5b942", unit: "completadas" },
  { key: "sleep", name: "Sueño", asset: "../Assets/sleep.svg", color: "#a77bff", unit: "registrado" },
  { key: "exercise", name: "Ejercicio", asset: "../Assets/exercise.svg", color: "#36c78b", unit: "completado" },
  { key: "productivity", name: "App", asset: "../Assets/App.svg", color: "#5599ff", unit: "bloques" },
  { key: "clash", name: "Clash", asset: "../Assets/Clash.svg", color: "#ef784f", unit: "bloques" },
  {
    key: "distraction",
    name: "Distracciones",
    asset: "../Assets/Distraction.svg",
    color: "#ef6d9d",
    unit: "controladas",
  },
];

// Devuelve un icono del sprite incluido en index.html.
// Así las categorías comparten un estilo consistente sin librerías externas.
function renderIcon(iconName) {
  return `
    <svg class="category-icon" aria-hidden="true" viewBox="0 0 24 24">
      <use href="#icon-${iconName}"></use>
    </svg>
  `;
}

// Usa el SVG de Assets cuando existe y conserva el icono interno como respaldo.
function renderTypeIcon(type) {
  if (type.asset) {
    return `<img class="category-asset" src="${type.asset}" alt="" loading="lazy" />`;
  }

  return renderIcon(type.icon);
}

let schedule = [];
let alerts = [];
let toastTimer;
let pendingReorganization = null;

const elements = {
  currentDay: document.querySelector("#currentDay"),
  currentDate: document.querySelector("#currentDate"),
  dailyScore: document.querySelector("#dailyScore"),
  progressMessage: document.querySelector("#progressMessage"),
  overallProgressText: document.querySelector("#overallProgressText"),
  overallProgressBar: document.querySelector("#overallProgressBar"),
  overallProgressFill: document.querySelector("#overallProgressFill"),
  completedCounter: document.querySelector("#completedCounter"),
  progressCards: document.querySelector("#progressCards"),
  nextBlockStatus: document.querySelector("#nextBlockStatus"),
  nextBlockContent: document.querySelector("#nextBlockContent"),
  scheduleList: document.querySelector("#scheduleList"),
  alertsList: document.querySelector("#alertsList"),
  alertCount: document.querySelector("#alertCount"),
  resetDayButton: document.querySelector("#resetDayButton"),
  warDialog: document.querySelector("#warDialog"),
  warForm: document.querySelector("#warForm"),
  warTitle: document.querySelector("#warTitle"),
  warStartTime: document.querySelector("#warStartTime"),
  warEndTime: document.querySelector("#warEndTime"),
  warPriority: document.querySelector("#warPriority"),
  closeWarDialog: document.querySelector("#closeWarDialog"),
  cancelWarButton: document.querySelector("#cancelWarButton"),
  reorganizationDialog: document.querySelector("#reorganizationDialog"),
  reorganizationSuggestions: document.querySelector("#reorganizationSuggestions"),
  closeReorganizationDialog: document.querySelector("#closeReorganizationDialog"),
  cancelReorganizationButton: document.querySelector("#cancelReorganizationButton"),
  applyReorganizationButton: document.querySelector("#applyReorganizationButton"),
  toast: document.querySelector("#toast"),
};

// Crea una copia independiente para evitar modificar el horario base.
function cloneDefaultSchedule() {
  return defaultSchedule.map((block) => ({ ...block }));
}

function getTodayKey() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getStorageKey() {
  return `${STORAGE_PREFIX}-${getTodayKey()}`;
}

function saveData() {
  const dayData = { schedule, alerts };
  localStorage.setItem(getStorageKey(), JSON.stringify(dayData));
}

function loadData() {
  const savedData = localStorage.getItem(getStorageKey());

  if (!savedData) {
    schedule = cloneDefaultSchedule();
    alerts = [];
    return;
  }

  try {
    const parsedData = JSON.parse(savedData);
    schedule = Array.isArray(parsedData.schedule)
      ? parsedData.schedule
      : cloneDefaultSchedule();
    alerts = Array.isArray(parsedData.alerts) ? parsedData.alerts : [];
  } catch (error) {
    console.warn("No se pudieron cargar los datos guardados:", error);
    schedule = cloneDefaultSchedule();
    alerts = [];
  }
}

function timeToMinutes(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function minutesToTime(totalMinutes) {
  if (totalMinutes === 24 * 60) return "00:00";

  const safeMinutes = Math.max(0, Math.min(totalMinutes, 23 * 60 + 59));
  const hours = Math.floor(safeMinutes / 60);
  const minutes = safeMinutes % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

// Un final a las 00:00 pertenece al cierre de este mismo día (24:00),
// no al inicio. Estas funciones evitan duraciones negativas.
function getBlockEndMinutes(block) {
  const start = timeToMinutes(block.startTime);
  const end = timeToMinutes(block.endTime);
  return end === 0 && start > 0 ? 24 * 60 : end;
}

function getBlockDuration(block) {
  return getBlockEndMinutes(block) - timeToMinutes(block.startTime);
}

function sortSchedule() {
  schedule.sort((firstBlock, secondBlock) => {
    return timeToMinutes(firstBlock.startTime) - timeToMinutes(secondBlock.startTime);
  });
}

function getCompletedBlocks() {
  return schedule.filter((block) => block.status === "completed");
}

function calculateDailyScore() {
  return getCompletedBlocks().reduce((score, block) => score + block.priority * 5, 0);
}

function calculateOverallProgress() {
  if (schedule.length === 0) return 0;
  return Math.round((getCompletedBlocks().length / schedule.length) * 100);
}

function getNextBlock() {
  const activeBlock = schedule.find((block) => block.status === "in-progress");
  const availableStatuses = [
    "pending",
    "moved",
    "shortened",
    "partial",
    "pending_reschedule",
  ];
  return (
    activeBlock ||
    schedule.find((block) => availableStatuses.includes(block.status))
  );
}

function updateDate() {
  const now = new Date();
  elements.currentDay.textContent = now
    .toLocaleDateString("es-CO", { weekday: "long" })
    .replace(/^\w/, (letter) => letter.toUpperCase());
  elements.currentDate.textContent = now.toLocaleDateString("es-CO", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function getProgressForType(key) {
  let matchingBlocks;

  if (key === "clash") {
    matchingBlocks = schedule.filter((block) => ["clash", "clash_war"].includes(block.type));
  } else {
    matchingBlocks = schedule.filter((block) => block.type === key);
  }

  const completed = matchingBlocks.filter((block) => block.status === "completed").length;
  const total = matchingBlocks.length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  return { completed, total, percent };
}

function renderProgressCards() {
  elements.progressCards.innerHTML = progressDefinitions
    .map((definition) => {
      const progress = getProgressForType(definition.key);
      const value =
        definition.key === "sleep" || definition.key === "exercise"
          ? `${progress.completed ? "Sí" : "No"}`
          : `${progress.completed}/${progress.total}`;

      return `
        <article
          class="progress-card"
          style="--accent: ${definition.color}"
          data-progress="${progress.percent}"
        >
          <div class="progress-card__top">
            <span class="progress-card__icon progress-card__icon--asset">
              <img src="${definition.asset}" alt="" loading="lazy" />
            </span>
            <span class="progress-card__name">${definition.name}</span>
          </div>
          <div class="progress-card__value">
            <strong>${value}</strong>
            <span>${definition.unit}</span>
          </div>
          <div
            class="progress-bar"
            role="progressbar"
            aria-label="${definition.name}"
            aria-valuemin="0"
            aria-valuemax="100"
            aria-valuenow="${progress.percent}"
          >
            <span style="width: ${progress.percent}%"></span>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderSummary() {
  const completed = getCompletedBlocks().length;
  const progress = calculateOverallProgress();

  elements.dailyScore.textContent = calculateDailyScore();
  elements.overallProgressText.textContent = `${progress}%`;
  elements.overallProgressBar.setAttribute("aria-valuenow", progress);
  elements.overallProgressFill.style.width = `${progress}%`;
  elements.completedCounter.textContent = `${completed} de ${schedule.length} bloques`;

  if (progress === 100) {
    elements.progressMessage.textContent = "¡Día completado! Gran trabajo manteniendo el ritmo.";
  } else if (progress >= 60) {
    elements.progressMessage.textContent = "Vas muy bien. Mantén el enfoque en el siguiente paso.";
  } else if (progress > 0) {
    elements.progressMessage.textContent = "Buen comienzo. Cada bloque completado cuenta.";
  } else {
    elements.progressMessage.textContent = "Completa tu primer bloque para empezar a sumar.";
  }
}

function renderNextBlock() {
  const nextBlock = getNextBlock();

  if (!nextBlock) {
    elements.nextBlockStatus.textContent = "Terminado";
    elements.nextBlockStatus.dataset.status = "completed";
    elements.nextBlockContent.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1">
        Has completado todos los bloques del día.
      </div>
    `;
    return;
  }

  const isActive = nextBlock.status === "in-progress";
  elements.nextBlockStatus.textContent = statusLabels[nextBlock.status];
  elements.nextBlockStatus.dataset.status = nextBlock.status;
  elements.nextBlockContent.innerHTML = `
    <div class="next-block__time">
      <strong>${nextBlock.startTime}</strong>
      hasta ${nextBlock.endTime}
    </div>
    <div>
      <div class="next-block__title">${nextBlock.title}</div>
      <p class="next-block__meta">
        ${typeDetails[nextBlock.type]?.label || "Actividad"} · Prioridad ${nextBlock.priority}
      </p>
    </div>
    <div class="next-block__actions">
      <button
        class="button button--ghost"
        type="button"
        data-next-action="start"
        data-block-id="${nextBlock.id}"
        ${isActive ? "disabled" : ""}
      >
        ${isActive ? "En curso" : "Iniciar"}
      </button>
      <button
        class="button button--primary"
        type="button"
        data-next-action="complete"
        data-block-id="${nextBlock.id}"
      >
        Completar
      </button>
    </div>
  `;
}

function renderSchedule() {
  if (schedule.length === 0) {
    elements.scheduleList.innerHTML =
      '<div class="empty-state">Todavía no hay bloques para hoy.</div>';
    return;
  }

  elements.scheduleList.innerHTML = schedule
    .map((block) => {
      const type = typeDetails[block.type] || {
        label: "Actividad",
        color: "#8a8a95",
        icon: "productivity",
      };
      const completed = block.status === "completed";

      return `
        <article
          class="schedule-item"
          data-status="${block.status}"
          style="--type-color: ${type.color}"
        >
          <time class="schedule-item__time">${block.startTime} – ${block.endTime}</time>
          <span class="schedule-item__category" aria-hidden="true">
            ${renderTypeIcon(type)}
          </span>
          <div>
            <div class="schedule-item__title">${block.title}</div>
            <p class="schedule-item__meta">
              ${type.label}
              · Prioridad ${block.priority}
              ${block.protected ? " · Protegido" : ""}
              <span class="schedule-item__state">· ${statusLabels[block.status]}</span>
            </p>
          </div>
          <div class="schedule-item__actions">
            <button
              class="schedule-item__action"
              type="button"
              data-block-action="start"
              data-block-id="${block.id}"
              aria-label="Iniciar ${block.title}"
              ${completed || block.status === "in-progress" ? "disabled" : ""}
            >${renderIcon("play")}</button>
            <button
              class="schedule-item__action"
              type="button"
              data-block-action="complete"
              data-block-id="${block.id}"
              aria-label="${completed ? "Reabrir" : "Completar"} ${block.title}"
            >${renderIcon(completed ? "undo" : "check")}</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderAlerts() {
  const visibleAlerts = [...alerts];
  const pendingMeal = schedule.find(
    (block) => block.type === "meal" && block.status === "pending",
  );

  if (pendingMeal) {
    visibleAlerts.unshift({
      id: "pending-meal",
      title: "Comida pendiente",
      message: `${pendingMeal.title} está programado a las ${pendingMeal.startTime}.`,
    });
  }

  elements.alertCount.textContent = visibleAlerts.length;
  elements.alertsList.innerHTML =
    visibleAlerts.length === 0
      ? '<div class="empty-state">Todo está en orden por ahora.</div>'
      : visibleAlerts
          .map(
            (alert) => `
              <article class="alert-item">
                <span class="alert-item__icon" aria-hidden="true">●</span>
                <div>
                  <div class="alert-item__title">${alert.title}</div>
                  <p class="alert-item__text">${alert.message}</p>
                </div>
              </article>
            `,
          )
          .join("");
}

function renderDashboard() {
  sortSchedule();
  updateDate();
  renderSummary();
  renderProgressCards();
  renderNextBlock();
  renderSchedule();
  renderAlerts();
}

function updateAndSave(message) {
  saveData();
  renderDashboard();
  if (message) showToast(message);
}

function startBlock(blockId) {
  const block = schedule.find((item) => item.id === blockId);
  if (!block || block.status === "completed") return;

  schedule.forEach((item) => {
    if (item.status === "in-progress") item.status = "pending";
  });
  block.status = "in-progress";
  updateAndSave(`"${block.title}" está en progreso.`);
}

function completeBlock(blockId) {
  const block = schedule.find((item) => item.id === blockId);
  if (!block) return;

  const wasCompleted = block.status === "completed";
  block.status = wasCompleted ? "pending" : "completed";
  updateAndSave(
    wasCompleted ? `"${block.title}" volvió a pendiente.` : `¡"${block.title}" completado!`,
  );
}

function completeNextByType(type) {
  const block = schedule.find(
    (item) => item.type === type && item.status !== "completed",
  );

  if (!block) {
    showToast(`No hay más bloques de ${typeDetails[type]?.label.toLowerCase() || "este tipo"}.`);
    return;
  }

  completeBlock(block.id);
}

function openWarDialog() {
  const nextHour = Math.min(new Date().getHours() + 1, 22);
  elements.warStartTime.value = `${String(nextHour).padStart(2, "0")}:00`;
  elements.warEndTime.value = `${String(nextHour + 1).padStart(2, "0")}:00`;
  elements.warDialog.showModal();
}

function closeWarDialog() {
  elements.warDialog.close();
}

function blocksOverlap(firstBlock, secondBlock) {
  const firstStart = timeToMinutes(firstBlock.startTime);
  const firstEnd = getBlockEndMinutes(firstBlock);
  const secondStart = timeToMinutes(secondBlock.startTime);
  const secondEnd = getBlockEndMinutes(secondBlock);
  return firstStart < secondEnd && firstEnd > secondStart;
}

function detectConflicts(newBlock, sourceSchedule = schedule) {
  return sourceSchedule.filter(
    (block) =>
      block.id !== newBlock.id &&
      block.status !== "cancelled" &&
      blocksOverlap(block, newBlock),
  );
}

function addUnexpectedEvent(event) {
  event.preventDefault();

  const startTime = elements.warStartTime.value;
  const endTime = elements.warEndTime.value;
  const priority = Number(elements.warPriority.value);

  if (timeToMinutes(endTime) <= timeToMinutes(startTime)) {
    showToast("La hora de fin debe ser posterior a la hora de inicio.");
    return;
  }

  const warBlock = {
    id: `war-${Date.now()}`,
    title: elements.warTitle.value.trim() || "Guerra de Clash",
    type: "clash_war",
    startTime,
    endTime,
    priority,
    protected: false,
    movable: false,
    reducible: false,
    minDuration: getBlockDuration({ startTime, endTime }),
    status: "pending",
  };

  const conflicts = detectConflicts(warBlock);
  schedule.push(warBlock);
  rebuildConflictAlerts();

  closeWarDialog();
  elements.warForm.reset();
  saveData();
  renderDashboard();

  if (conflicts.length === 0) {
    showToast("Guerra añadida sin conflictos.");
    return;
  }

  showToast(
    `Evento añadido. Detectamos ${conflicts.length} choque${conflicts.length > 1 ? "s" : ""}.`,
  );
  prepareReorganization(warBlock.id);
}

function findConflictPairs() {
  const conflicts = [];
  const orderedSchedule = [...schedule].sort(
    (a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime),
  );

  for (let index = 0; index < orderedSchedule.length; index += 1) {
    for (let nextIndex = index + 1; nextIndex < orderedSchedule.length; nextIndex += 1) {
      if (blocksOverlap(orderedSchedule[index], orderedSchedule[nextIndex])) {
        conflicts.push([orderedSchedule[index], orderedSchedule[nextIndex]]);
      }
    }
  }

  return conflicts;
}

function findAvailableSlot(block, startAfter, duration, workingSchedule) {
  const dayEnd = 24 * 60;
  let candidateStart = startAfter;

  while (candidateStart + duration <= dayEnd) {
    const candidate = {
      startTime: minutesToTime(candidateStart),
      endTime: minutesToTime(candidateStart + duration),
    };
    const conflict = workingSchedule
      .filter((item) => item.id !== block.id && item.status !== "cancelled")
      .sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime))
      .find((item) => blocksOverlap(item, candidate));

    if (!conflict) {
      return {
        startTime: candidate.startTime,
        endTime: candidate.endTime,
        wasShortened:
          duration <
          getBlockDuration(block),
      };
    }

    candidateStart = getBlockEndMinutes(conflict);
  }

  return null;
}

function rebuildConflictAlerts() {
  alerts = findConflictPairs().map(([firstBlock, secondBlock], index) => {
    const protectedBlock = [firstBlock, secondBlock].find((block) => block.protected);

    if (protectedBlock) {
      return {
        id: `protected-${index}-${firstBlock.id}-${secondBlock.id}`,
        title: "Bloque protegido",
        message: `${protectedBlock.title} no debe moverse. El choque debe resolverse ajustando el otro evento.`,
      };
    }

    return {
      id: `conflict-${index}-${firstBlock.id}-${secondBlock.id}`,
      title: "Choque pendiente",
      message: `${firstBlock.title} se cruza con ${secondBlock.title}.`,
    };
  });
}

function createBlockSuggestion(block, fixedBlock, workingSchedule) {
  const originalDuration = getBlockDuration(block);
  const startAfter = getBlockEndMinutes(fixedBlock);
  let availableSlot = findAvailableSlot(
    block,
    startAfter,
    originalDuration,
    workingSchedule,
  );

  if (!availableSlot && block.reducible && block.minDuration < originalDuration) {
    availableSlot = findAvailableSlot(
      block,
      startAfter,
      block.minDuration,
      workingSchedule,
    );
  }

  if (!availableSlot) {
    block.status = "pending_reschedule";
    return {
      action: "pending_reschedule",
      blockId: block.id,
      title: block.title,
      message: `No se encontró espacio para ${block.title}. Quedará pendiente de reorganizar.`,
    };
  }

  const originalStart = block.startTime;
  const originalEnd = block.endTime;
  block.startTime = availableSlot.startTime;
  block.endTime = availableSlot.endTime;
  block.status = availableSlot.wasShortened ? "shortened" : "moved";

  return {
    action: availableSlot.wasShortened ? "shorten" : "move",
    blockId: block.id,
    title: block.title,
    originalStart,
    originalEnd,
    newStart: availableSlot.startTime,
    newEnd: availableSlot.endTime,
    message: availableSlot.wasShortened
      ? `Recortar y mover ${block.title}: ${originalStart}–${originalEnd} → ${availableSlot.startTime}–${availableSlot.endTime}.`
      : `Mover ${block.title}: ${originalStart}–${originalEnd} → ${availableSlot.startTime}–${availableSlot.endTime}.`,
  };
}

// Calcula propuestas sobre una copia. El calendario real no cambia hasta que
// la persona pulse "Aplicar reorganización".
function buildReorganizationPlan(conflictPairs) {
  const workingSchedule = schedule.map((block) => ({ ...block }));
  const changes = [];
  const handledBlocks = new Set();
  const handledWarnings = new Set();

  conflictPairs.forEach(([originalFirst, originalSecond]) => {
    const firstBlock = workingSchedule.find((block) => block.id === originalFirst.id);
    const secondBlock = workingSchedule.find((block) => block.id === originalSecond.id);
    if (!firstBlock || !secondBlock) return;

    const pair = [firstBlock, secondBlock];
    const protectedBlock = pair.find((block) => block.protected);

    if (protectedBlock) {
      const warningKey = `${firstBlock.id}-${secondBlock.id}`;
      if (!handledWarnings.has(warningKey)) {
        changes.push({
          action: "protected",
          blockId: protectedBlock.id,
          title: protectedBlock.title,
          message: `${protectedBlock.title} está protegido y no debe moverse.`,
        });
        handledWarnings.add(warningKey);
      }
    }

    const movableBlock = pair
      .filter(
        (block) =>
          block.movable &&
          !block.protected &&
          block.type !== "clash_war" &&
          !handledBlocks.has(block.id),
      )
      .sort((a, b) => a.priority - b.priority)[0];

    if (!movableBlock) return;

    const fixedBlock = movableBlock.id === firstBlock.id ? secondBlock : firstBlock;
    changes.push(createBlockSuggestion(movableBlock, fixedBlock, workingSchedule));
    handledBlocks.add(movableBlock.id);
  });

  return changes;
}

function renderReorganizationSuggestions(changes) {
  const labels = {
    move: "Mover",
    shorten: "Recortar",
    pending_reschedule: "Pendiente",
    protected: "Protegido",
  };

  elements.reorganizationSuggestions.innerHTML = changes
    .map(
      (change) => `
        <article class="suggestion-item" data-action="${change.action}">
          <span class="suggestion-item__badge">${labels[change.action]}</span>
          <div>
            <strong>${change.title}</strong>
            <p>${change.message}</p>
          </div>
        </article>
      `,
    )
    .join("");

  const hasApplicableChange = changes.some((change) =>
    ["move", "shorten", "pending_reschedule"].includes(change.action),
  );
  elements.applyReorganizationButton.disabled = !hasApplicableChange;
}

function prepareReorganization(focusEventId = null) {
  let conflictPairs = findConflictPairs();

  if (focusEventId) {
    conflictPairs = conflictPairs.filter(([firstBlock, secondBlock]) =>
      [firstBlock.id, secondBlock.id].includes(focusEventId),
    );
  }

  if (conflictPairs.length === 0) {
    showToast("No hay choques que necesiten reorganización.");
    return;
  }

  const changes = buildReorganizationPlan(conflictPairs);
  pendingReorganization = { changes, focusEventId };
  renderReorganizationSuggestions(changes);
  elements.reorganizationDialog.showModal();
}

function closeReorganizationDialog() {
  elements.reorganizationDialog.close();
  pendingReorganization = null;
}

function applyReorganization() {
  if (!pendingReorganization) return;

  const applicableChanges = pendingReorganization.changes.filter((change) =>
    ["move", "shorten", "pending_reschedule"].includes(change.action),
  );

  applicableChanges.forEach((change) => {
    const block = schedule.find((item) => item.id === change.blockId);
    if (!block) return;

    if (["move", "shorten"].includes(change.action)) {
      block.startTime = change.newStart;
      block.endTime = change.newEnd;
      block.status = change.action === "shorten" ? "shortened" : "moved";
    } else {
      block.status = "pending_reschedule";
    }
  });

  elements.reorganizationDialog.close();
  pendingReorganization = null;
  rebuildConflictAlerts();
  updateAndSave(
    `${applicableChanges.length} cambio${applicableChanges.length === 1 ? " aplicado" : "s aplicados"}.`,
  );
}

function reorganizeDay() {
  prepareReorganization();
}

function resetDay() {
  const shouldReset = window.confirm(
    "¿Quieres restablecer el horario y borrar el progreso de hoy?",
  );
  if (!shouldReset) return;

  schedule = cloneDefaultSchedule();
  alerts = [];
  updateAndSave("El día fue restablecido.");
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  elements.toast.textContent = message;
  elements.toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => {
    elements.toast.classList.remove("is-visible");
  }, 3200);
}

function handleQuickAction(event) {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const action = button.dataset.action;

  if (action === "meal") completeNextByType("meal");
  if (action === "exercise") completeNextByType("exercise");
  if (action === "sleep") completeNextByType("sleep");
  if (action === "war") openWarDialog();
  if (action === "reorganize") reorganizeDay();
  if (action === "start") {
    const nextBlock = getNextBlock();
    if (nextBlock) startBlock(nextBlock.id);
    else showToast("Todos los bloques ya están completados.");
  }
}

function handleScheduleAction(event) {
  const button = event.target.closest("[data-block-action]");
  if (!button) return;

  if (button.dataset.blockAction === "start") startBlock(button.dataset.blockId);
  if (button.dataset.blockAction === "complete") completeBlock(button.dataset.blockId);
}

function handleNextBlockAction(event) {
  const button = event.target.closest("[data-next-action]");
  if (!button) return;

  if (button.dataset.nextAction === "start") startBlock(button.dataset.blockId);
  if (button.dataset.nextAction === "complete") completeBlock(button.dataset.blockId);
}

function addEventListeners() {
  document.querySelector(".actions-grid").addEventListener("click", handleQuickAction);
  elements.scheduleList.addEventListener("click", handleScheduleAction);
  elements.nextBlockContent.addEventListener("click", handleNextBlockAction);
  elements.warForm.addEventListener("submit", addUnexpectedEvent);
  elements.closeWarDialog.addEventListener("click", closeWarDialog);
  elements.cancelWarButton.addEventListener("click", closeWarDialog);
  elements.closeReorganizationDialog.addEventListener(
    "click",
    closeReorganizationDialog,
  );
  elements.cancelReorganizationButton.addEventListener(
    "click",
    closeReorganizationDialog,
  );
  elements.applyReorganizationButton.addEventListener(
    "click",
    applyReorganization,
  );
  elements.resetDayButton.addEventListener("click", resetDay);

  elements.warDialog.addEventListener("click", (event) => {
    if (event.target === elements.warDialog) closeWarDialog();
  });

  elements.reorganizationDialog.addEventListener("click", (event) => {
    if (event.target === elements.reorganizationDialog) {
      closeReorganizationDialog();
    }
  });
}

function initializeApp() {
  loadData();
  addEventListeners();
  renderDashboard();
}

initializeApp();
