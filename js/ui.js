import { currentStep, totalSteps, formData, evaluationData, setStep, editCtx } from './state.js';

// Helpers de selección
export const qs = (sel) => document.querySelector(sel);
export const qsa = (sel) => Array.from(document.querySelectorAll(sel));

// Mostrar/ocultar secciones
export function hideAllSteps() {
    ['codeEntry', 'classMenu', 'step1', 'step2', 'step3', 'step4', 'evalStep1', 'evalStep2', 'evalStep3', 'evalStep4', 'successStep']
        .forEach(id => qs('#' + id)?.classList.add('hidden'));
}

export function showCodeEntry() {
    hideAllSteps();
    qs('#codeEntry').classList.remove('hidden');
    qs('#progressSection').classList.add('hidden');
    qs('#mainCard').classList.add('hidden');
}

export function showClassMenu(currentClassData) {
    hideAllSteps();
    qs('#classMenu').classList.remove('hidden');
    qs('#progressSection').classList.add('hidden');
    qs('#mainCard').classList.add('hidden');

    // refrescar datos de clase
    if (currentClassData) {
        qs('#classTitle').textContent = currentClassData.class;
        qs('#classDate').textContent = currentClassData.date;
        qs('#classCourse').textContent = currentClassData.course;
    }
}

export function startAttendanceFlow(totalSteps) {
    hideAllSteps();
    qs('#progressSection').classList.remove('hidden');
    qs('#mainCard').classList.remove('hidden');
    qs('#totalSteps').textContent = totalSteps;
    goToStep('step1');
    updateProgress(1, totalSteps);
}

export function startEvaluationFlow(totalSteps) {
    hideAllSteps();
    qs('#progressSection').classList.remove('hidden');
    qs('#mainCard').classList.remove('hidden');
    qs('#totalSteps').textContent = totalSteps;
    goToStep('evalStep1');
    updateProgress(1, totalSteps);
}

export function goToStep(stepId) {
    hideAllSteps();
    const el = qs('#' + stepId);
    el?.classList.remove('hidden');
    el?.classList.add('step-enter');

    // Actualiza nombre visible en Step 2
    if (stepId === 'step2' && formData.name) {
        qs('#nameDisplay').textContent = formData.name;
    }

    // Cuando entramos a step2 (email), ver si hay que dibujar la flecha →
    if (stepId === 'step2') {
        renderEditAffordances();
    }
}

export function updateProgress(step = currentStep, total = totalSteps) {
    const progressPct = (step / total) * 100;
    qs('#progressBar').style.width = `${progressPct}%`;
    qs('#currentStep').textContent = String(step);
    qs('#progressPercent').textContent = `${Math.round(progressPct)}%`;
}

export function toggleButtonState(button, isValid) {
    if (!button) return;
    button.disabled = !isValid;
    if (isValid) {
        button.classList.remove('opacity-50', 'cursor-not-allowed');
        button.classList.add('hover:scale-105');
    } else {
        button.classList.add('opacity-50', 'cursor-not-allowed');
        button.classList.remove('hover:scale-105');
    }
}

// Placeholder de teléfono (misma lógica)
export function generateRandomPhonePlaceholder() {
    const input = qs('#phone');
    if (!input) return;
    const digits = Array.from({ length: 6 }, () => Math.floor(Math.random() * 10));
    if (digits.every(d => d === digits[0])) {
        digits[Math.floor(Math.random() * 6)] = (digits[0] + 1) % 10;
    }
    const phone = digits.join('');
    input.placeholder = `Ej: +54 3856 ${phone.slice(0, 3)} ${phone.slice(3)} (opcional)`;
}

/* === Ganchos para el comportamiento de edición === */

// Crea / elimina la flecha de avanzar en el Paso 2 (email) según el contexto
export function renderEditAffordances() {
    // Solo cuando: editando -> asistencia -> email -> sin teléfono
    const needsForward =
        editCtx.active &&
        editCtx.flow === 'attendance' &&
        editCtx.field === 'email' &&
        editCtx.skipPhoneShortcut === true;

    const step2 = document.getElementById('step2');
    if (!step2) return;

    step2.classList.add('relative');

    // id fijo para poder agregar/quitar
    let fwdBtn = document.getElementById('forwardFromEditEmail');
    if (fwdBtn) fwdBtn.remove();

    if (!needsForward) return;

    // Crear flecha →
    fwdBtn = document.createElement('button');
    fwdBtn.id = 'forwardFromEditEmail';
    fwdBtn.className = 'absolute top-0 right-0 text-white/60 hover:text-white transition-colors duration-300';
    fwdBtn.innerHTML = `
    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
    </svg>
  `;

    fwdBtn.addEventListener('click', () => {
        setStep(3);
        updateProgress(3, totalSteps);
        goToStep('step3');
        // NO limpiamos editCtx aquí; permitimos que al continuar en paso 3 vuelva normal a confirmación
    });

    step2.appendChild(fwdBtn);
}

// Cuando el usuario navega hacia atrás, cancelamos el modo edición
export function cancelEditIfNavigatingBack() {
    if (!editCtx.active) return;
    // Basta con marcarlo inactivo para que los "Continuar" siguientes sigan el flujo normal
    editCtx.active = false;
    editCtx.flow = null;
    editCtx.field = null;
    editCtx.skipPhoneShortcut = false;
}

/* === (Calendarios originales, se mantienen sin uso por defecto) === */
export function formatDate(date) { return date.toLocaleDateString('es-ES'); }
export function initCustomCalendars() { /* … */ }
export function showCustomCalendar() { /* … */ }
export function hideCustomCalendar() { /* … */ }
export function renderCalendar() { /* … */ }
export function selectDate() { /* … */ }
