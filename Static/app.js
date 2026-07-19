// ============================================================================
// MainzApp - Primera versión
// La aplicación usa únicamente JavaScript vanilla y localStorage.
// ============================================================================

const STORAGE_PREFIX = "mainzapp-day";

// Horario base. Puedes añadir o editar bloques conservando esta misma estructura.
const defaultSchedule = [
  {
    id: "block-1",
    title: "Desayuno",
    type: "meal",
    startTime: "08:00",
    endTime: "08:45",
    priority: 5,
    protected: true,
    movable: false,
    reducible: false,
    minDuration: 45,
    status: "pending",
  },
  {
    id: "block-2",
    title: "Desarrollo de MainzApp",
    type: "productivity",
    startTime: "09:00",
    endTime: "11:00",
    priority: 4,
    protected: false,
    movable: true,
    reducible: true,
    minDuration: 60,
    status: "pending",
  },
  {
    id: "block-3",
    title: "Pausa y movimiento",
    type: "break",
    startTime: "11:00",
    endTime: "11:30",
    priority: 2,
    protected: false,
    movable: true,
    reducible: true,
    minDuration: 15,
    status: "pending",
  },
  {
    id: "block-4",
    title: "Aprendizaje",
    type: "learning",
    startTime: "11:30",
    endTime: "13:00",
    priority: 3,
    protected: false,
    movable: true,
    reducible: true,
    minDuration: 45,
    status: "pending",
  },
  {
    id: "block-5",
    title: "Almuerzo",
    type: "meal",
    startTime: "13:00",
    endTime: "14:00",
    priority: 5,
    protected: true,
    movable: false,
    reducible: false,
    minDuration: 60,
    status: "pending",
  },
  {
    id: "block-6",
    title: "Ejercicio",
    type: "exercise",
    startTime: "16:00",
    endTime: "17:00",
    priority: 4,
    protected: true,
    movable: true,
    reducible: false,
    minDuration: 45,
    status: "pending",
  },
  {
    id: "block-7",
    title: "Clash casual",
    type: "clash",
    startTime: "17:30",
    endTime: "18:15",
    priority: 2,
    protected: false,
    movable: true,
    reducible: true,
    minDuration: 20,
    status: "pending",
  },
  {
    id: "block-8",
    title: "Cena",
    type: "meal",
    startTime: "19:30",
    endTime: "20:15",
    priority: 5,
    protected: true,
    movable: false,
    reducible: false,
    minDuration: 45,
    status: "pending",
  },
  {
    id: "block-9",
    title: "Tiempo libre",
    type: "distraction",
    startTime: "20:30",
    endTime: "21:15",
    priority: 1,
    protected: false,
    movable: true,
    reducible: true,
    minDuration: 15,
    status: "pending",
  },
  {
    id: "block-10",
    title: "Dormir",
    type: "sleep",
    startTime: "23:00",
    endTime: "23:59",
    priority: 5,
    protected: true,
    movable: false,
    reducible: false,
    minDuration: 59,
    status: "pending",
  },
];

const typeDetails = {
  meal: { label: "Comida", color: "#f5b942" },
  sleep: { label: "Sueño", color: "#a77bff" },
  exercise: { label: "Ejercicio", color: "#36c78b" },
  productivity: { label: "Productividad", color: "#5599ff" },
  learning: { label: "Aprendizaje", color: "#5cb8ff" },
  clash: { label: "Clash", color: "#ef784f" },
  clash_war: { label: "Guerra de Clash", color: "#ef3038" },
  domestic: { label: "Tarea doméstica", color: "#73b6a1" },
  break: { label: "Descanso", color: "#8a8a95" },
  distraction: { label: "Distracción", color: "#ef6d9d" },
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
};

const progressDefinitions = [
  { key: "meal", name: "Comidas", icon: "🍽", color: "#f5b942", unit: "completadas" },
  { key: "sleep", name: "Sueño", icon: "☾", color: "#a77bff", unit: "registrado" },
  { key: "exercise", name: "Ejercicio", icon: "◆", color: "#36c78b", unit: "completado" },
  { key: "productivity", name: "App", icon: "⌘", color: "#5599ff", unit: "bloques" },
  { key: "clash", name: "Clash", icon: "⚔", color: "#ef784f", unit: "bloques" },
  {
    key: "distraction",
    name: "Distracciones",
    icon: "!",
    color: "#ef6d9d",
    unit: "controladas",
  },
];

let schedule = [];
let alerts = [];
let toastTimer;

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
  closeWarDialog: document.querySelector("#closeWarDialog"),
  cancelWarButton: document.querySelector("#cancelWarButton"),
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
  const safeMinutes = Math.max(0, Math.min(totalMinutes, 23 * 60 + 59));
  const hours = Math.floor(safeMinutes / 60);
  const minutes = safeMinutes % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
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
  const availableStatuses = ["pending", "moved", "shortened", "partial"];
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
        <article class="progress-card" style="--accent: ${definition.color}">
          <div class="progress-card__top">
            <span class="progress-card__icon" aria-hidden="true">${definition.icon}</span>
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
      const type = typeDetails[block.type] || { label: "Actividad", color: "#8a8a95" };
      const completed = block.status === "completed";

      return `
        <article
          class="schedule-item"
          data-status="${block.status}"
          style="--type-color: ${type.color}"
        >
          <time class="schedule-item__time">${block.startTime} – ${block.endTime}</time>
          <span class="schedule-item__line" aria-hidden="true"></span>
          <div>
            <div class="schedule-item__title">${block.title}</div>
            <p class="schedule-item__meta">
              ${type.label}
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
            >▶</button>
            <button
              class="schedule-item__action"
              type="button"
              data-block-action="complete"
              data-block-id="${block.id}"
              aria-label="${completed ? "Reabrir" : "Completar"} ${block.title}"
            >${completed ? "↶" : "✓"}</button>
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
  const firstEnd = timeToMinutes(firstBlock.endTime);
  const secondStart = timeToMinutes(secondBlock.startTime);
  const secondEnd = timeToMinutes(secondBlock.endTime);
  return firstStart < secondEnd && firstEnd > secondStart;
}

function detectConflicts(newBlock) {
  return schedule.filter(
    (block) => block.status !== "cancelled" && blocksOverlap(block, newBlock),
  );
}

function addUnexpectedEvent(event) {
  event.preventDefault();

  const startTime = elements.warStartTime.value;
  const endTime = elements.warEndTime.value;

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
    priority: 4,
    protected: false,
    movable: false,
    reducible: false,
    minDuration: timeToMinutes(endTime) - timeToMinutes(startTime),
    status: "pending",
  };

  const conflicts = detectConflicts(warBlock);
  schedule.push(warBlock);

  if (conflicts.length > 0) {
    alerts.push({
      id: `conflict-${warBlock.id}`,
      title: "Choque de horario",
      message: `${warBlock.title} se cruza con ${conflicts.map((block) => block.title).join(", ")}.`,
      eventId: warBlock.id,
    });
  }

  closeWarDialog();
  elements.warForm.reset();
  updateAndSave(
    conflicts.length
      ? `Evento añadido. Detectamos ${conflicts.length} choque${conflicts.length > 1 ? "s" : ""}.`
      : "Guerra añadida sin conflictos.",
  );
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

function findAvailableSlot(block, startAfter, duration) {
  const dayEnd = 23 * 60 + 59;
  let candidateStart = startAfter;

  while (candidateStart + duration <= dayEnd) {
    const candidate = {
      startTime: minutesToTime(candidateStart),
      endTime: minutesToTime(candidateStart + duration),
    };
    const conflict = schedule
      .filter((item) => item.id !== block.id && item.status !== "cancelled")
      .sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime))
      .find((item) => blocksOverlap(item, candidate));

    if (!conflict) {
      return {
        startTime: candidate.startTime,
        endTime: candidate.endTime,
        wasShortened:
          duration <
          timeToMinutes(block.endTime) - timeToMinutes(block.startTime),
      };
    }

    candidateStart = timeToMinutes(conflict.endTime) + 15;
  }

  return null;
}

function rebuildConflictAlerts() {
  alerts = findConflictPairs().map(([firstBlock, secondBlock], index) => ({
    id: `conflict-${index}-${firstBlock.id}-${secondBlock.id}`,
    title: "Choque de horario",
    message: `${firstBlock.title} se cruza con ${secondBlock.title}.`,
  }));
}

// Reorganización básica: mueve actividades flexibles al primer espacio libre.
// Si es necesario, puede recortarlas hasta su duración mínima.
function reorganizeDay() {
  const conflictPairs = findConflictPairs();
  const alreadyMoved = new Set();
  let movedBlocks = 0;

  conflictPairs.forEach(([firstBlock, secondBlock]) => {
    const movableBlock = [firstBlock, secondBlock].find(
      (block) =>
        block.movable && !block.protected && !alreadyMoved.has(block.id),
    );
    const fixedBlock = movableBlock === firstBlock ? secondBlock : firstBlock;

    if (!movableBlock || !fixedBlock) return;

    const originalDuration =
      timeToMinutes(movableBlock.endTime) - timeToMinutes(movableBlock.startTime);
    const startAfter = timeToMinutes(fixedBlock.endTime) + 15;
    let availableSlot = findAvailableSlot(
      movableBlock,
      startAfter,
      originalDuration,
    );

    if (!availableSlot && movableBlock.reducible) {
      availableSlot = findAvailableSlot(
        movableBlock,
        startAfter,
        movableBlock.minDuration,
      );
    }

    if (!availableSlot) return;

    movableBlock.startTime = availableSlot.startTime;
    movableBlock.endTime = availableSlot.endTime;
    movableBlock.status = availableSlot.wasShortened ? "shortened" : "moved";
    alreadyMoved.add(movableBlock.id);
    movedBlocks += 1;
  });

  if (movedBlocks === 0) {
    showToast(
      conflictPairs.length
        ? "Los choques actuales involucran bloques protegidos o fijos."
        : "No hay choques de horario. Tu día ya está organizado.",
    );
    return;
  }

  rebuildConflictAlerts();
  updateAndSave(
    `${movedBlocks} bloque${movedBlocks > 1 ? "s fueron ajustados" : " fue ajustado"} automáticamente.`,
  );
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
  elements.resetDayButton.addEventListener("click", resetDay);

  elements.warDialog.addEventListener("click", (event) => {
    if (event.target === elements.warDialog) closeWarDialog();
  });
}

function initializeApp() {
  loadData();
  addEventListeners();
  renderDashboard();
}

initializeApp();
